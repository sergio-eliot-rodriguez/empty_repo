export default defineComponent({
  async run({ steps, $ }) {
    console.log(steps.trigger.event.body.content[5].paragraph.elements[0].textRun.content)
  },
})