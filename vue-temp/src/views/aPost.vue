<template>
  <div class="page">
    <h2>A Post</h2>

    <form class="box" @submit.prevent="updatePost">
      <div class="row">
        <label for="body">Body</label>
        <input id="body" v-model="body" type="text" placeholder="body" required>
      </div>

      <div class="buttons">
        <button type="submit" class="btn">Update</button>
        <button type="button" class="btn" @click="deletePost">Delete</button>
      </div>

      <p v-if="error" class="error-title">{{ error }}</p>
    </form>
  </div>
</template>

<script>
export default {
  name: 'aPost',
  data() {
    return {
      body: '',
      error: ''
    }
  },
  async mounted() {
  this.error = ''
  const id = this.$route.params.id

  try {
    const response = await fetch(`http://localhost:3000/posts/${id}`, {
      credentials: 'include'
    })
    const data = await response.json()

    if (!response.ok) {
      this.error = data.message || 'Failed to load post'
      return
    }

    this.body = data.text
  } catch (error) {
    this.error = 'Connection to server failed'
  }
},
  methods: {
    async updatePost() {
  this.error = ''
  const id = this.$route.params.id

  try {
    const response = await fetch(`http://localhost:3000/posts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ body: this.body })
    })

    const data = await response.json()

    if (!response.ok) {
      this.error = data.message || 'Failed to update post'
      return
    }

    this.$router.push('/')
  } catch (error) {
    this.error = 'Connection to server failed'
  }
},
async deletePost() {
  this.error = ''
  const id = this.$route.params.id

  try {
    const response = await fetch(`http://localhost:3000/posts/${id}`, {
      method: 'DELETE',
      credentials: 'include'
    })

    const data = await response.json()

    if (!response.ok) {
      this.error = data.message || 'Failed to delete post'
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

.buttons {
  display: flex;
  gap: 15px;
}

.btn {
  width: 110px;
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