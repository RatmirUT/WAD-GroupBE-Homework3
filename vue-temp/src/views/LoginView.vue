<template>
    <div class="signup-page">
        <main>
            <h2>Login</h2>

            <form @submit.prevent="handleSubmit">
                <div class="login-fields">

                    <div class="field-row">
                        <label for="email">Email</label>
                        <input type="email" id="email"
                               v-model="email"
                               placeholder="Email" required>
                    </div>

                    <div class="field-row">
                        <label for="password">Password</label>
                        <input type="password" id="password"
                               v-model="password"
                               placeholder="Password" required>
                    </div>

                    <div class="button-container">
                        <button class="submit-button" type="submit">
                            Login
                        </button>
                    </div>

                    <p v-if="error" class="error-title">
                        {{ error }}
                    </p>

                    <p>
                        Don't have an account?
                        <RouterLink to="/signup">Sign up</RouterLink>
                    </p>

                </div>
            </form>
        </main>
    </div>
</template>

<script>
export default {
    name: 'LoginView',

    data() {
        return {
            email: '',
            password: '',
            error: ''
        }
    },

    methods: {
        async handleSubmit() {
            this.error = ''

            try {
                const response = await fetch('http://localhost:3000/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        email: this.email,
                        password: this.password
                    })
                })

                const data = await response.json()

                if (!response.ok) {
                    this.error = data.message
                    return
                }

                this.$router.push('/')

            } catch (error) {
                this.error = 'Connection to server failed'
            }
        }
    }
}
</script>

<style scoped>

.signup-page {
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
}

form {
  width: 100%;
  display: flex;
  justify-content: center;
}

.login-fields {
  background-color: rgb(230, 238, 203); 
  padding: 30px;
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

.field-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.form-group {
  margin-bottom: 200px;
  display: flex;
  flex-direction: column;
}

label {
  font-weight: bold;
  color: #373636;
  width: 100px;
}

input {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 20px;
  font-size: 14px;
  background-color: #fff;
}

.button-container {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}

.submit-button {
  width: 130px;
  padding: 10px;
  background-color: rgb(70, 122, 218);
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
}

.submit-button:hover {
  background-color: #8aa2be;
}

.error-title {
  font-weight: bold;
  margin-bottom: 5px;
}

ul {
  margin: 0;
  padding-left: 30px;
}
</style>