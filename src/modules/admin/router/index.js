import dasboardRoutes from '@/modules/admin/dashboard/router/index'

const routes = [
    {
        path: '',
        redirect: {
            name: 'admin.dashboard'
        }
    },
    ...dasboardRoutes
]

export default routes;