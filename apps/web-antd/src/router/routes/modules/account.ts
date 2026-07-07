import type { RouteRecordRaw } from 'vue-router';

import { BasicLayout } from '#/layouts';
import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    component: BasicLayout,
    meta: {
      icon: 'lucide:user-round-cog',
      order: 9000,
      title: $t('page.account.title'),
    },
    name: 'Account',
    path: '/account',
    children: [
      {
        name: 'AccountInfo',
        path: '/account/info',
        component: () => import('#/views/account/info/index.vue'),
        meta: {
          icon: 'lucide:user-round-cog',
          title: $t('page.account.info'),
          hideInMenu: true,
        },
      },
      {
        name: 'AccountSecurity',
        path: '/account/security',
        component: () => import('#/views/account/security/index.vue'),
        meta: {
          icon: 'lucide:shield-check',
          title: $t('page.account.security'),
          hideInMenu: true,
        },
      },
    ],
  },
];

export default routes;
