<script lang="ts" setup>
interface IForm {
  username: string
  password: string
}
const formModel = ref<IForm>({
  password: '',
  username: '',
})
onMounted(() => {

})
</script>

<template>
  hello there
  <div>
    <label for="username">Username</label>
    <input
      name="username"
      :value="formModel.username"
    />
  </div>
</template>
