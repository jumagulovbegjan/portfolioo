<template>
  <div class="contact-form">
    <h2>Contact Me</h2>
    <form @submit.prevent="submitForm">
      <div>
        <label for="name">Name:</label>
        <input type="text" id="name" v-model="name" required />
      </div>

      <div>
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required />
      </div>

      <div>
        <label for="message">Message:</label>
        <textarea id="message" v-model="message" required></textarea>
      </div>

      <button type="submit">Send</button>
    </form>
  </div>
</template>

<script>
import emailjs from 'emailjs-com';

export default {
  data() {
    return {
      name: "",
      email: "",
      message: ""
    }
  },

  methods: {
    submitForm() {
      if (!this.name || !this.email || !this.message) {
        alert("Iltimos, barcha maydonlarni to‘ldiring!");
        return;
      }

      // EmailJS yuborish
      emailjs.send(
        'YOUR_SERVICE_ID',      // EmailJS dashboarddagi service ID
        'YOUR_TEMPLATE_ID',     // EmailJS dashboarddagi template ID
        {
          name: this.name,
          email: this.email,
          message: this.message
        },
        'YOUR_PUBLIC_KEY'       // EmailJS dashboarddagi User ID / Public Key
      )
      .then((response) => {
        console.log("SUCCESS!", response.status, response.text);
        alert("Xabar yuborildi!");
        // form maydonlarini tozalash
        this.name = "";
        this.email = "";
        this.message = "";
      })
      .catch((err) => {
        console.error("FAILED...", err);
        alert("Xatolik yuz berdi. Iltimos, keyinroq urinib ko‘ring.");
      });
    }
  }
}
</script>

<style>
.contact-form {
  max-width: 500px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}
.contact-form div {
  margin-bottom: 15px;
}
.contact-form label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}
.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}
.contact-form button {
  padding: 10px 20px;
  cursor: pointer;
}
</style>