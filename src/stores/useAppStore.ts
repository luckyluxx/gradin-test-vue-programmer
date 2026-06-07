import { hasValue } from '@/utility/utils'
import { defineStore } from 'pinia'
import { ref } from 'vue'

interface ME {
  username: string
}

interface IState {
  identity: null | ME
}

const defaultState = (): IState => ({
  identity: null,

})

export const useAppStore = defineStore('appStore', () => {
  const state = ref(defaultState())

  const isLoggedIn = computed(() => hasValue(state.value.identity))

  const resetState = () => {
    state.value = defaultState()
  }
  return {
    state,
    isLoggedIn,
    resetState,
  }
})
