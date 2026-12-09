<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'

import { useRouter } from 'vue-router'

const router = useRouter()
const isAuthenticated = ref(false)

const isMenuOpen = ref(false)

function toggleMenu() {
    isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
    isMenuOpen.value = false
}

async function checkAuth() {
    try {
        const response = await fetch('http://localhost:3000/auth/check', {
            credentials: 'include'
        })

        isAuthenticated.value = response.ok

    } catch (error) {
        isAuthenticated.value = false
    }
}

async function logout() {
    try {
        const response = await fetch('http://localhost:3000/logout', {
            method: 'POST',
            credentials: 'include'
        })

        if (response.ok) {
            router.push('/login')
        } else {
            alert('Logout failed')
        }

    } catch (error) {
        alert('Connection to server failed')
    }
}

watch(
    () => router.currentRoute.value.fullPath,
    checkAuth,
    { immediate: true }
)

onMounted(() => {
    document.addEventListener('click', closeMenu)
})

onUnmounted(() => {
    document.removeEventListener('click', closeMenu)
})
</script>

<template>
    <header class="site-header">
        <nav>
            <div class="nav-links">
    <template v-if="isAuthenticated">
        <RouterLink to="/">Home</RouterLink>
        <span class="divider">|</span>
        <a href="#" @click.prevent="logout">Logout</a>
    </template>

    <template v-else>
        <RouterLink to="/signup">Signup</RouterLink>
        <span class="divider">|</span>
        <RouterLink to="/login">Login</RouterLink>
    </template>
</div>

            <!--
            <div class="profile-container" @click.stop>
                <img src="/images/profile.jpg" alt="Profile" class="profile-pic" @click="toggleMenu">

                <div v-if="isMenuOpen" class="dropdown-menu">
                    <p class="user-name">John Doe</p>
                    <p class="user-email">john.doe@ut.ee</p>
                <a href="#" class="logout-link">logout</a>
                </div>
            </div>
            -->

        </nav>
    </header>
</template>

<style scoped>
.site-header {
    background-color: #a6a6a6;
    padding: 10px 20px;
    box-sizing: border-box;
    border-radius: 0 0 10px 10px;
    margin-bottom: 8px;
}

nav {
    display: flex;
    justify-content: center;
    align-items: center;
}

nav a {
    text-decoration: none;
    color: black;
    padding: 10px 5px;
}

nav a:hover {
    background-color: lightgray;
}

/*
.profile-pic {
    width: 40px;
    height: 40px;
    cursor: pointer;
    border-radius: 50%;
}

.profile-container {
    position: relative;
    display: inline-block;
}
*/

.divider {
    margin: 0 5px;
    font-weight: bold;
}

.dropdown-menu {
    position: absolute;
    right: 0;
    top: 50px;
    background-color: white;
    border: 1px solid #ccc;
    border-radius: 6px;
    padding: 10px 15px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    min-width: 140px;
    z-index: 10;
}

.dropdown-menu p,
.dropdown-menu .logout-link {
    margin: 1px 0;
    font-size: 14px;
    color: black;
    display: block;
    text-decoration: none;
}

.dropdown-menu .user-email {
    font-size: 13px;
}

.dropdown-menu .logout-link:hover {
    text-decoration: underline;
}

</style>

