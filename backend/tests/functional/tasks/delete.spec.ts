import Task from '#models/task'
import User from '#models/user'
import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'

/**
 * `DELETE /api/v1/tasks/:id`. La spec viva todavía no tiene un requisito de
 * borrado: la fuente es la historia
 * `docs/backlog/E2-gestion-tareas/us-borrar-tarea.md` (CA-1, CA-3, CA-10 y
 * CA-11, las que se pueden comprobar desde la API).
 */
test.group('Tasks | borrado', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  async function cuenta(email: string) {
    return User.create({ fullName: null, email, password: 'secreto123' })
  }

  async function tokenDe(user: User) {
    const token = await User.accessTokens.create(user)
    return token.value!.release()
  }

  async function tareaDe(user: User) {
    return Task.create({ title: 'Revisar el informe', status: 'pending', assigneeId: user.id })
  }

  test('borra la tarea y responde 204 sin cuerpo', async ({ client, assert }) => {
    const ada = await cuenta('ada@example.com')
    const tarea = await tareaDe(ada)
    const otra = await tareaDe(ada)

    const respuesta = await client
      .delete(`/api/v1/tasks/${tarea.id}`)
      .header('Authorization', `Bearer ${await tokenDe(ada)}`)

    respuesta.assertStatus(204)
    assert.equal(respuesta.text(), '')
    assert.isNull(await Task.find(tarea.id))
    assert.isNotNull(await Task.find(otra.id))
  })

  test('se puede borrar una tarea ajena', async ({ client, assert }) => {
    const tarea = await tareaDe(await cuenta('ada@example.com'))
    const grace = await cuenta('grace@example.com')

    const respuesta = await client
      .delete(`/api/v1/tasks/${tarea.id}`)
      .header('Authorization', `Bearer ${await tokenDe(grace)}`)

    respuesta.assertStatus(204)
    assert.isNull(await Task.find(tarea.id))
  })

  test('sin sesión responde 401 y no borra nada', async ({ client, assert }) => {
    const tarea = await tareaDe(await cuenta('ada@example.com'))

    const respuesta = await client.delete(`/api/v1/tasks/${tarea.id}`)

    respuesta.assertStatus(401)
    assert.isNotNull(await Task.find(tarea.id))
  })

  test('borrar una tarea que ya no existe responde 404', async ({ client }) => {
    const ada = await cuenta('ada@example.com')
    const tarea = await tareaDe(ada)
    const token = await tokenDe(ada)
    const ruta = `/api/v1/tasks/${tarea.id}`

    const primera = await client.delete(ruta).header('Authorization', `Bearer ${token}`)
    primera.assertStatus(204)

    const segunda = await client.delete(ruta).header('Authorization', `Bearer ${token}`)
    segunda.assertStatus(404)
  })
})
