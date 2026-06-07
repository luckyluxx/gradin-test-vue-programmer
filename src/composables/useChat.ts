import { useChatStore } from '@/stores/useChatStore'
import { RenderedMessage, Sender } from '@/types/types'
// import { hasValue } from '@/utility/util'
import { smartDateLabel } from '@/utility/utils'

export const useChat = () => {
  const store = useChatStore()

  const state = computed(() => store.state)

  /**
    * Could be new data from pusher, sse or something that can be adjusted based on specific use case
    * @param data as Sender
    */
  const handleNewConvo = (data: Sender) => {
    const { id: senderId, lastMessage } = data

    const foundIdx = state.value.senderList.findIndex(s => s.id === senderId)

    // update last message or add new sender
    if (foundIdx >= 0)
      state.value.senderList[foundIdx].lastMessage = lastMessage
    else
      state.value.senderList.unshift(data)

    // TODO: move conversation to top
    // TODO: show notif
  }

  const listChat = computed((): RenderedMessage => {
    const { conversation = [] } = state.value.activeChat || {}

    let lastTimegroup: string

    return conversation.reduce<RenderedMessage>((acc, msg) => {
      const timegroup = smartDateLabel(msg.time || new Date())

      if (timegroup !== lastTimegroup) {
        acc.push({ timegroup })
        lastTimegroup = timegroup
      }

      acc.push(msg)

      return acc
    }, []).reverse()
  })

  return {
    handleNewConvo,
    listChat,
  }
}
