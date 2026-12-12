
<template>
  <main class="container">
    <section class="buttons">
      <button class="logout-button" @click="Logout">
        Logout
      </button>
    </section>

    <section class="content">
      <aside class="sidebar"></aside>

      <section class="posts">
        <Post
          v-for="post in this.posts"
          :key="post.id"
          :post="post"
        />
      </section>

      <aside class="sidebar"></aside>
    </section>

    <section class="buttons">
      <button class="add-post-button" @click="toAddPost">
        Add post
      </button>

      <button class="delete-all-button" @click="deleteAllPosts">
        Delete all
      </button>
    </section>
  </main>
</template>

<script>
import Post from "../components/Post.vue"

export default {
  name: "HomeView",
  components: {
    Post
  },
  data: function() {
    return {
      posts: [],
    }
  },
  methods: {
    Logout() {
      fetch("http://localhost:3000/logout", {
        method: 'POST',
        credentials: 'include'
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Logout failed")
        }
        return response.json()
      })
      .then((data) => {
        console.log(data)
        this.$router.push("/login")
      })
      .catch((e) => {
        console.log(e)
      })
    },

    toAddPost() {
      this.$router.push("/addPost")
    },

    async deleteAllPosts() {
      try {
        const response = await fetch("http://localhost:3000/posts", {
          method: "DELETE",
          credentials: 'include'
        })

        if (response.status === 401) {
          this.$router.push("/login")
          return
        }

        if (!response.ok) {
          throw new Error("Failed to delete posts")
        }

        const data = await response.json()

        console.log("Successfully deleted all posts")
        console.log(data)

        this.posts = []

      } catch (e) {
        console.log(e)
      }
    }
  },

  async mounted() {
    try {
      const postsData = await fetch("http://localhost:3000/posts", {
        credentials: 'include'
      })

      if (postsData.status === 401) {
        this.$router.push("/login")
        return
      }

      if (!postsData.ok) {
        throw new Error("Failed to load posts")
      }

      const data = await postsData.json()

      this.posts = data
      console.log(this.posts)

    } catch (e) {
      console.log(e)
    }
  }
}
</script>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
}

.content {
  display: flex;
  justify-content: space-between;
}

.sidebar {
    background-color: lightgray;
    width: 18%;
    border-radius: 10px;
    min-height: 200px;
}

.posts {
    display: flex;
    flex-direction: column;
    width: 55%;
    gap: 10px;
}

.buttons {
  width: 55%;
  display: flex;
  justify-content: space-around;
  gap: 40px;
}

.buttons > button {
  width: 90%;
  max-width: 100px;
  padding: 6px;
  background-color: rgb(70, 122, 218);
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
}
</style>
