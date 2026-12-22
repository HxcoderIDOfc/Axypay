package id.axynera.axypayconnector

import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.TimeZone
import java.util.concurrent.Executors

class GoPayNotificationListener : NotificationListenerService() {
    private val executor = Executors.newSingleThreadExecutor()

    override fun onNotificationPosted(sbn: StatusBarNotification) {
        val prefs = getSharedPreferences("connector", MODE_PRIVATE)
        val allowedPackage = prefs.getString("packageId", "").orEmpty()
        val endpoint = prefs.getString("endpoint", "").orEmpty()
        val token = prefs.getString("token", "").orEmpty()

        if (allowedPackage.isBlank() || sbn.packageName != allowedPackage) return
        if (endpoint.isBlank() || token.isBlank() || !endpoint.startsWith("https://")) return

        val extras = sbn.notification.extras
        val title = extras.getCharSequence("android.title")?.toString().orEmpty()
        val text = listOf(
            extras.getCharSequence("android.text")?.toString().orEmpty(),
            extras.getCharSequence("android.bigText")?.toString().orEmpty()
        ).filter { it.isNotBlank() }.distinct().joinToString(" ")

        val combined = "$title $text"
        if (!Regex("(?i)(diterima|menerima|uang\\s+masuk|payment\\s+received|received|masuk)").containsMatchIn(combined)) return

        val amountText = Regex("(?i)(?:Rp\\s*|IDR\\s*)([0-9][0-9.\\s,]*)").find(combined)?.groupValues?.get(1) ?: return
        val amount = amountText.replace(".", "").replace(",", "").replace(" ", "").toLongOrNull() ?: return
        if (amount <= 0 || amount > 2_000_000_000L) return

        val eventSeed = "${sbn.packageName}|${sbn.postTime}|$title|$text"
        val eventId = sha256(eventSeed)
        val detectedAt = SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Locale.US).apply {
            timeZone = TimeZone.getTimeZone("UTC")
        }.format(Date(sbn.postTime))

        executor.execute {
            var connection: HttpURLConnection? = null
            try {
                connection = (URL(endpoint).openConnection() as HttpURLConnection).apply {
                    requestMethod = "POST"
                    connectTimeout = 8000
                    readTimeout = 8000
                    doOutput = true
                    setRequestProperty("Content-Type", "application/json")
                    setRequestProperty("Authorization", "Bearer $token")
                }
                val payload = JSONObject()
                    .put("eventId", eventId)
                    .put("amount", amount)
                    .put("currency", "IDR")
                    .put("sourcePackage", sbn.packageName)
                    .put("detectedAt", detectedAt)
                    .toString()

                connection.outputStream.use { it.write(payload.toByteArray(Charsets.UTF_8)) }
                if (connection.responseCode in 200..299) {
                    connection.inputStream?.close()
                } else {
                    connection.errorStream?.close()
                }
            } catch (_: Exception) {
                // Best-effort delivery. The notification is not treated as verified payment.
            } finally {
                connection?.disconnect()
            }
        }
    }

    private fun sha256(value: String): String {
        val digest = MessageDigest.getInstance("SHA-256").digest(value.toByteArray(Charsets.UTF_8))
        return digest.joinToString("") { "%02x".format(it) }
    }

    override fun onDestroy() {
        executor.shutdown()
        super.onDestroy()
    }
}
