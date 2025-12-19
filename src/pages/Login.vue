<template>
  <div
    class="
      flex flex-col
      items-center
      justify-center
      h-full
      bg-gray-50
      dark:bg-gray-900
    "
  >
    <div
      class="w-full max-w-md p-8 bg-white rounded shadow-md dark:bg-gray-800"
    >
      <h2
        class="
          mb-6
          text-2xl
          font-bold
          text-center text-gray-900
          dark:text-white
        "
      >
        {{ t`Login` }}
      </h2>
      <form @submit.prevent="login">
        <div class="mb-4">
          <label
            class="
              block
              mb-2
              text-sm
              font-bold
              text-gray-700
              dark:text-gray-300
            "
            for="username"
          >
            {{ t`Username` }}
          </label>
          <input
            id="username"
            v-model="username"
            type="text"
            class="
              w-full
              px-3
              py-2
              leading-tight
              text-gray-700
              border
              rounded
              shadow
              appearance-none
              focus:outline-none focus:shadow-outline
              dark:bg-gray-700 dark:text-white dark:border-gray-600
            "
            required
            autofocus
          />
        </div>
        <div class="mb-6">
          <label
            class="
              block
              mb-2
              text-sm
              font-bold
              text-gray-700
              dark:text-gray-300
            "
            for="password"
          >
            {{ t`Password` }}
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="
              w-full
              px-3
              py-2
              leading-tight
              text-gray-700
              border
              rounded
              shadow
              appearance-none
              focus:outline-none focus:shadow-outline
              dark:bg-gray-700 dark:text-white dark:border-gray-600
            "
            required
          />
        </div>
        <div class="flex items-center justify-between">
          <button
            type="submit"
            class="
              w-full
              px-4
              py-2
              font-bold
              text-white
              bg-blue-500
              rounded
              hover:bg-blue-700
              focus:outline-none focus:shadow-outline
            "
            :disabled="loading"
          >
            {{ loading ? t`Logging in...` : t`Login` }}
          </button>
        </div>
        <div v-if="error" class="mt-4 text-sm text-center text-red-500">
          {{ error }}
        </div>
      </form>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { fyo } from 'src/initFyo';
import { t } from 'fyo';

export default defineComponent({
  name: 'Login',
  emits: ['login-success'],
  setup() {
    return { t };
  },
  data() {
    return {
      username: '',
      password: '',
      error: '',
      loading: false,
    };
  },
  methods: {
    async login() {
      this.loading = true;
      this.error = '';

      try {
        // Efficiently fetch user by username (authname) using filters
        // Explicitly request all fields to get authpass
        const users = await fyo.db.getAll('User', {
          filters: {
            authname: this.username,
          },
          fields: ['*'],
        });

        if (users && users.length > 0) {
          const user = users[0];
          // Check password (plaintext comparison as per current implementation)
          if (user.authpass === this.password) {
            fyo.auth.user = user.name as string;
            this.$emit('login-success', user);
            return;
          }
        }

        this.error = this.t`Invalid username or password`;
      } catch (e) {
        this.error = this.t`An error occurred during login`;
      } finally {
        this.loading = false;
      }
    },
  },
});
</script>
