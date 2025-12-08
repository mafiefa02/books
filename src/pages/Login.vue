<template>
  <div
    class="flex items-center justify-center h-full bg-gray-100 dark:bg-gray-900"
  >
    <div
      class="w-full max-w-md p-8 bg-white rounded-lg shadow-md dark:bg-gray-800"
    >
      <h1
        class="
          mb-6
          text-2xl
          font-bold
          text-center text-gray-900
          dark:text-white
        "
      >
        Login
      </h1>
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
            for="companyId"
          >
            Company ID
          </label>
          <input
            id="companyId"
            v-model="companyId"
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
            type="text"
            placeholder="Company ID (Leave empty for System Admin)"
          />
        </div>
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
            Username
          </label>
          <input
            id="username"
            v-model="username"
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
            type="text"
            placeholder="Username"
            required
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
            Password
          </label>
          <input
            id="password"
            v-model="password"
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
            type="password"
            placeholder="Password"
            required
          />
        </div>
        <div class="flex items-center justify-between">
          <button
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
            type="submit"
            :disabled="loading"
          >
            {{ loading ? 'Logging in...' : 'Sign In' }}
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
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'Login',
  props: {
    initialCompanyId: { type: String, default: '' },
  },
  emits: ['login'],
  setup(props, { emit }) {
    const companyId = ref(props.initialCompanyId);
    const username = ref('');
    const password = ref('');
    const error = ref('');
    const loading = ref(false);

    const login = () => {
      loading.value = true;
      error.value = '';
      emit('login', {
        companyId: companyId.value,
        username: username.value,
        password: password.value,
        setError: (msg: string) => {
          error.value = msg;
          loading.value = false;
        },
      });
    };

    return {
      companyId,
      username,
      password,
      error,
      loading,
      login,
    };
  },
});
</script>
