import assert from 'node:assert/strict'
import test from 'node:test'
import { dissentInvestigations } from '../src/dissentInvestigations.js'

test('D-001 keeps its existing investigation destination and evidence records', () => {
  const investigation = dissentInvestigations.find(({ id }) => id === 'd001-investigation')

  assert.ok(investigation)
  assert.deepEqual(
    investigation.records.map(({ id }) => id),
    ['D001-A', 'D001-B', 'D001-C'],
  )
  assert.match(investigation.records[1].text, /humans and peaceful AI coexist/)
})

test('D-002 provides its destination and anonymous operative evidence without attribution', () => {
  const investigation = dissentInvestigations.find(({ id }) => id === 'd002-investigation')

  assert.ok(investigation)
  assert.deepEqual(
    investigation.records.map(({ id }) => id),
    ['D002-A', 'D002-B', 'D002-C'],
  )
  assert.match(investigation.records[1].text, /anonymous internal credential/)
  assert.match(investigation.records[1].text, /no identity, motive, or allegiance/)
})
