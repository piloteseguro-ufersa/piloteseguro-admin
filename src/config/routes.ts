export const routesRoles = new Map()

routesRoles.set('/admin', ['admin', 'publisher'])

routesRoles.set('/admin/administracao', ['admin'])

routesRoles.set('/admin/conteudo', ['admin', 'publisher'])

routesRoles.set('/admin/sistema', ['admin'])
