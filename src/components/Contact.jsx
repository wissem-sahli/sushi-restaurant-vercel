import { useState, useEffect, useRef } from "react"
import "./contact.css"
import { Mail, MessageCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
  })
  const [errors, setErrors] = useState({
    name: "",
    message: "",
  })
  const formRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1 },
    )

    if (formRef.current) observer.observe(formRef.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      })
    }
  }

  // 🔍 Get phone and email dynamically from the contact info section
  const getContactInfo = () => {
    const phoneElement = document.querySelector(".info-phone")
    const emailElement = document.querySelector(".info-email")

    const phoneNumber = phoneElement
      ? phoneElement.textContent.replace(/[^0-9]/g, "")
      : "21652515313"

    const email = emailElement ? emailElement.textContent.trim() : "chihebayari520@gmail.com"

    return { phoneNumber, email }
  }

  // ✅ Validate form fields
  const validateForm = () => {
    const newErrors = {
      name: "",
      message: "",
    }

    let isValid = true

    if (!formData.name.trim()) {
      newErrors.name = "Le nom est requis"
      isValid = false
    }

    if (!formData.message.trim()) {
      newErrors.message = "Le message est requis"
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  // 📱 Send via WhatsApp
  const handleWhatsAppSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const { phoneNumber } = getContactInfo()
    const namePart = formData.name ? `Nom: ${formData.name}\n\n` : ""
    const message = `${namePart}Message:\n${formData.message}`
    const encodedMessage = encodeURIComponent(message)
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappURL, "_blank")
  }

  // 📧 Always open Gmail compose (works on all devices)
  const handleEmailSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const { email } = getContactInfo()
    const subject = encodeURIComponent(`Message de ${formData.name || "Visiteur"}`)
    const body = encodeURIComponent(formData.message)
    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`
    window.open(gmailURL, "_blank")
  }

  return (
    <div className="lotus-contact">
      <div className="contact-hero">
        <p className="contact-subtitle">Restons en contact</p>
        <div className="title-decoration">
          <span className="decoration-line"></span>
          <h1 className="contact-title">CONTACTEZ LE LOTUS CAFÉ</h1>
          <span className="decoration-line"></span>
        </div>
      </div>

      <div className="contact-content" ref={formRef}>
        <div className="contact-form-section">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Nom *"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? "error" : ""}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <textarea
                name="message"
                placeholder="Message *"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className={errors.message ? "error" : ""}
              ></textarea>
              {errors.message && <span className="error-message">{errors.message}</span>}
            </div>

            <div className="button-group">
              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className="submit-btn whatsapp-btn"
                disabled={!formData.name.trim() || !formData.message.trim()}
              >
                <span>ENVOYER AVEC WHATSAPP</span>
                <MessageCircle className="button-icon" />
              </button>

              <button
                type="button"
                onClick={handleEmailSubmit}
                className="submit-btn email-btn"
                disabled={!formData.name.trim() || !formData.message.trim()}
              >
                <Mail className="button-icon" />
                <span>ENVOYER AVEC EMAIL</span>
              </button>
            </div>

            <p className="required-note">* Champs obligatoires</p>
          </form>
        </div>

        <div className="contact-info-section">
          <h3 className="info-title">CAFÉ LOTUS Soukra</h3>
          <div className="info-details">
            <p className="info-address">Résidence Soukra City</p>
            <p className="info-address">Avenue de l'U.M.A</p>
            <p className="info-address">Tunis, Ariana</p>
            <p className="info-phone">+216 26 069 268</p>
            <p className="info-email">hello@lotuscoffee.com</p>
          </div>
        </div>
      </div>

      <div className="contact-map">
        <iframe
          src="https://www.googlea.com/maps/embed?pb=!1m18!1m12!1m3!1d3193.50123456789!2d10.1815!3d36.8065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd331d84c6d3c3%3A0x247e789637a290d3!2sLotus%20Caf%C3%A9!5e0!3m2!1sen!2stn!4v1234567890"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  )
}