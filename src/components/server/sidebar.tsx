import LightningBolt from '@/components/icons/sidebar/lightning-bolt'
import IconSchedule from '../icons/schedule'
import IconViewModuleOutline from '../icons/sidebar/modules'
import IconBxSitemap from '../icons/sidebar/topics'
import IconUsers from '../icons/sidebar/users'
import { MenuItem } from './menu'

export const contentMenu = [
  {
    title: 'Módulos',
    icon: <IconViewModuleOutline />,
    href: '/admin/conteudo/modulos'
  },
  {
    title: 'Tópicos',
    icon: <IconBxSitemap />,
    href: '/admin/conteudo/topicos'
  }
]

export const systemMenu = [
  {
    title: 'Usuários',
    icon: <IconUsers />,
    href: '/admin/sistema/usuarios'
  }
]

export const adminMenu = [
  {
    title: 'Cursos',
    icon: <IconUsers />,
    href: '/admin/administracao/cursos'
  },
  {
    title: 'Temporadas',
    icon: <IconSchedule />,
    href: '/admin/administracao/temporadas'
  },
  {
    title: 'Desafios Semanais',
    icon: <LightningBolt />,
    href: '/admin/administracao/desafios-semanais'
  }
]

export const menuItems: MenuItem[] = [
  {
    title: 'Administração',
    items: adminMenu,
    href: '/admin/administracao',
    isOpen: true
  },
  {
    title: 'Conteúdo',
    items: contentMenu,
    href: '/admin/conteudo',
    isOpen: true
  },
  {
    title: 'Sistema',
    items: systemMenu,
    href: '/admin/sistema',
    isOpen: true
  }
]
