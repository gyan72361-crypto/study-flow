export function summaryToMarkdown(studySet) {
  if (!studySet) return ''
  const lines = [`# ${studySet.title}`, '', `_${studySet.subject}_`, '']
  if (studySet.summary?.overview) {
    lines.push(studySet.summary.overview, '')
  }
  if (studySet.summary?.bullets?.length) {
    lines.push('## Core points')
    for (const bullet of studySet.summary.bullets) lines.push(`- ${bullet.text}`)
    lines.push('')
  }
  if (studySet.summary?.takeaways?.length) {
    lines.push('## Key takeaways')
    for (const item of studySet.summary.takeaways) lines.push(`- **${item.label}:** ${item.text}`)
    lines.push('')
  }
  if (studySet.summary?.vocabulary?.length) {
    lines.push('## Vocabulary')
    for (const item of studySet.summary.vocabulary) lines.push(`- **${item.term}:** ${item.definition}`)
    lines.push('')
  }
  if (studySet.flashcards?.length) {
    lines.push('## Flashcards')
    studySet.flashcards.forEach((card, index) => {
      lines.push(`${index + 1}. **Q:** ${card.front}`, `   **A:** ${card.back}`)
    })
    lines.push('')
  }
  return lines.join('\n').trim() + '\n'
}
