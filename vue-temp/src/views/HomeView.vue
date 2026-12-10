<template>
  <main class="container">
    <section class="content">
      <aside class="sidebar"></aside>

      <section class="posts">
      
      <Post
        v-for="post in this.posts"
        :key="post.id"
        :postId="post.id"
      />

      </section>

      <aside class="sidebar"></aside>

    </section>

    <button @click="resetAllLikes" class="like-reset">Reset likes</button>

  </main>
</template>

<script>
import auth from "../auth";

export default {
  name: "HomeView",
  components: {
  },
  data: function() {
    return {
      posts: [],
      authResult: auth.authenticated
    }
  },
  methods: {
    Logout() {
      fetch("http://localhost:3000/auth/logout", {
        credentials: 'include', // Include cookies
      })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        this.$router.push("/login");
      })
      .catch((e) => {
        console.log(e);
      });
    }
  },
  async mounted() {
    const postsData = await fetch("http://localhost:3000/posts");
    const data = await postsData.json();

    this.posts = data;
    console.log(this.posts)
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

.like-reset {
  width: fit-content;
  padding: 5px;
  border-radius: 10px;
  border-style: none;
  background-color: rgb(70, 122, 218);
}
</style>


