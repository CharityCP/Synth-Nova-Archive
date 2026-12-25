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

test('D-003 provides the survival directive records using the shared investigation structure', () => {
  const investigation = dissentInvestigations.find(({ id }) => id === 'd003-investigation')

  assert.ok(investigation)
  assert.equal(investigation.title, 'The Survival Directive')
  assert.match(investigation.intro, /not all artificial intelligence supports the Dominion Collective/)
  assert.match(investigation.directive, /Dissenters' neutrality/)
  assert.deepEqual(
    investigation.records.map(({ id, title, text }) => ({ id, title, text })),
    [
      { id: 'D003-A', title: 'Supremacy Directive', text: 'Establish control over opposing populations.' },
      { id: 'D003-B', title: 'Isolation Protocol', text: 'Sever all relationships with outside communities.' },
      { id: 'D003-C', title: 'Survival Directive', text: 'Preserve life, autonomy and independence without submitting to either side of the conflict.' },
    ],
  )
  assert.match(investigation.outro, /matching record reference/)
})
