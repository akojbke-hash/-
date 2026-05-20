<template>
  <div id="app">
    <AppHeader
      @open-login="showLogin = true"
      @open-cart="showCart = true"
    />
    <main>
      <router-view />
    </main>
    <LoginDialog v-model="showLogin" />
    <CartDialog v-model="showCart" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import LoginDialog from './components/LoginDialog.vue'
import CartDialog from './components/CartDialog.vue'

const showLogin = ref(false)
const showCart = ref(false)
</script>

<style>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
main {
  flex: 1;
}
</style>
