<template>
  <div class="page">
    <h2>Add Post</h2>

    <form class="box" @submit.prevent="addPost">
      <div class="row">
        <label for="body">Body</label>
        <input id="body" v-model="body" type="text" placeholder="body" required>
      </div>

      <button type="submit" class="btn">Add</button>

      <p v-if="error" class="error-title">{{ error }}</p>
    </form>
  </div>
</template>

<script>
export default {
  name: 'addPost',
  data() {
    return {
      body: '',
      error: ''
    }
  },
  methods: {
    async addPost() {
  this.error = ''

  try {
    const response = await fetch('http://localhost:3000/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ body: this.body })
    })

    const data = await response.json()

    if (!response.ok) {
      this.error = data.message || 'Failed to add post'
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
.page {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.box {
  background-color: rgb(230, 238, 203);
  padding: 25px;
  border-radius: 12px;
  width: 350px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.row {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}

input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 20px;
  background-color: #fff;
}

.btn {
  width: 120px;
  padding: 10px;
  background-color: rgb(70, 122, 218);
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}

.error-title {
  font-weight: bold;
  color: #b00020;
  margin: 0;
}
</style>