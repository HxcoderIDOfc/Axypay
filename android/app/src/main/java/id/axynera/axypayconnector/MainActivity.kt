package id.axynera.axypayconnector

import android.app.Activity
import android.content.Intent
import android.os.Bundle
import android.provider.Settings
import android.view.ViewGroup
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView

class MainActivity : Activity() {
    private val prefs by lazy { getSharedPreferences("connector", MODE_PRIVATE) }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(36, 36, 36, 36)
        }

        fun label(text: String) {
            root.addView(TextView(this).apply {
                this.text = text
                textSize = 14f
                setPadding(0, 16, 0, 6)
            })
        }

        fun field(hint: String, key: String, secret: Boolean = false): EditText {
            val input = EditText(this).apply {
                this.hint = hint
                setSingleLine(true)
                setText(prefs.getString(key, ""))
                if (secret) inputType = android.text.InputType.TYPE_CLASS_TEXT or android.text.InputType.TYPE_TEXT_VARIATION_PASSWORD
            }
            root.addView(input, ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT))
            return input
        }

        root.addView(TextView(this).apply {
            text = "Axypay GoPay Connector"
            textSize = 23f
            setPadding(0, 0, 0, 8)
        })
        root.addView(TextView(this).apply {
            text = "Login GoPay tetap dilakukan di aplikasi GoPay resmi. Aplikasi ini hanya meneruskan notifikasi yang kamu izinkan."
            textSize = 14f
        })

        label("Axypay API endpoint")
        val endpoint = field("https://axypayid.vercel.app/api/connectors/gopay/notifications", "endpoint")
        if (endpoint.text.isNullOrBlank()) endpoint.setText("https://axypayid.vercel.app/api/connectors/gopay/notifications")

        label("Connector token")
        val token = field("Bearer token dari pengaturan server Vercel", "token", true)

        label("Package ID GoPay Merchant")
        val packageId = field("Isi package ID aplikasi merchant yang terpasang", "packageId")

        val status = TextView(this).apply {
            text = "Pastikan token dan package ID sudah benar. Jangan bagikan token kepada siapa pun."
            textSize = 13f
            setPadding(0, 18, 0, 0)
        }

        root.addView(Button(this).apply {
            text = "Simpan konfigurasi"
            setOnClickListener {
                val endpointValue = endpoint.text.toString().trim()
                if (!endpointValue.startsWith("https://")) {
                    status.text = "Endpoint wajib menggunakan HTTPS."
                    return@setOnClickListener
                }
                prefs.edit()
                    .putString("endpoint", endpointValue)
                    .putString("token", token.text.toString().trim())
                    .putString("packageId", packageId.text.toString().trim())
                    .apply()
                status.text = "Konfigurasi tersimpan di penyimpanan privat aplikasi."
            }
        })

        root.addView(Button(this).apply {
            text = "Aktifkan akses notifikasi"
            setOnClickListener { startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS)) }
        })
        root.addView(status)
        setContentView(root)
    }
}
