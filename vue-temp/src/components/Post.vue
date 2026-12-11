<template>
    <div class="postClickArea" @click="onPostClick(post.id)"> <!-- when clicking on this div, redirect user to post page -->
        <article class="post">
            <header class="post-header">
                <img src="/images/profile.jpg" alt="Profile" class="author-icon">
                <span class="post-date">{{ formatDate(post.date) }}</span>
            </header>
            
            <div v-if="post.image" class="post-media">
                <img :src="'/' + post.image" alt="Post image">
            </div>
            <p class="post-text">{{ post.text }}</p>
        </article>
    </div>
</template>

<script>

export default {
    name: "Post",
    components: {},
    props: {
        post: Object,
        required: true,
    },
    methods: {
        formatDate(date) {
            const parts1 = date.split('T')
            const parts = parts1[0].split('-')
            const year = parts[0]
            const month = Number(parts[1]) - 1
            const day = Number(parts[2])

            const months = [
                'January', 'February', 'March', 'April',
                'May', 'June', 'July', 'August',
                'September', 'October', 'November', 'December'
            ]

            return months[month] + ' ' + day + ', ' + year
        },
        
        onPostClick(postId) {
            this.$router.push('/aPost/' + postId)
        }
    }
}

</script>

<style scoped>
.postClickArea {
    cursor: pointer
}
.post {
    background-color: lightgray;
    color: black;
    padding: 15px;
    border-radius: 10px;
    border: 1px solid black;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.post-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-radius: 10px;
}

.post-header > img {
    width: 30px;
    height: 30px;
    border-radius: 50%;
}

.author-icon + .post-date {
    font-size: 12px;
    color: #000000;
}

.post-media img {
    width: 100%;
    border-radius: 5px;
}

.post-text {
    margin: 0;
    white-space: pre-line;
}

.post p {
    margin-top: 0;
    margin-bottom: 0;
}

.post-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

</style>

