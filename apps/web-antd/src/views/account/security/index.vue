<script lang="ts" setup>
import { ref } from 'vue';

import { Page } from '@vben/common-ui';

import { Button, Card, List, Switch, Tag } from 'ant-design-vue';

import { $t } from '#/locales';

defineOptions({ name: 'AccountSecurity' });

interface SecuritySetting {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
  actionText: string;
}

const securitySettings = ref<SecuritySetting[]>([
  {
    id: 'password',
    title: $t('page.account.securityDetail.password'),
    description: $t('page.account.securityDetail.passwordDesc'),
    enabled: true,
    actionText: $t('page.account.securityDetail.modify'),
  },
  {
    id: 'sms',
    title: $t('page.account.securityDetail.sms'),
    description: $t('page.account.securityDetail.smsDesc'),
    enabled: false,
    actionText: $t('page.account.securityDetail.enable'),
  },
  {
    id: 'email',
    title: $t('page.account.securityDetail.emailVerify'),
    description: $t('page.account.securityDetail.emailDesc'),
    enabled: false,
    actionText: $t('page.account.securityDetail.enable'),
  },
  {
    id: 'wechat',
    title: $t('page.account.securityDetail.wechatLogin'),
    description: $t('page.account.securityDetail.wechatDesc'),
    enabled: true,
    actionText: $t('page.account.securityDetail.manage'),
  },
]);

interface LoginLog {
  id: string;
  time: string;
  ip: string;
  device: string;
  location: string;
  status: 'failed' | 'success';
}

const loginLogs = ref<LoginLog[]>([
  {
    id: '1',
    time: '2026-07-07 10:30:15',
    ip: '192.168.1.100',
    device: 'Chrome 120.0',
    location: '广东深圳',
    status: 'success',
  },
  {
    id: '2',
    time: '2026-07-06 14:22:08',
    ip: '10.0.0.55',
    device: 'Safari 17.0',
    location: '广东广州',
    status: 'success',
  },
  {
    id: '3',
    time: '2026-07-05 09:15:33',
    ip: '172.16.0.1',
    device: 'Firefox 121.0',
    location: '北京',
    status: 'failed',
  },
]);

function handleToggleChange(item: SecuritySetting) {
  item.enabled = !item.enabled;
}

function handleAction(_item: SecuritySetting) {
  // TODO: Implement action handling
}
</script>

<template>
  <Page :title="$t('page.account.security')">
    <Card :title="$t('page.account.securitySettings')" class="mb-4">
      <List :data-source="securitySettings" item-layout="horizontal">
        <template #renderItem="{ item }">
          <List.Item>
            <List.Item.Meta
              :description="item.description"
              :title="item.title"
            />
            <template #extra>
              <div class="flex items-center gap-4">
                <Switch
                  :checked="item.enabled"
                  @change="handleToggleChange(item)"
                />
                <Button size="small" type="link" @click="handleAction(item)">
                  {{
                    item.enabled
                      ? $t('page.account.securityDetail.manage')
                      : $t('page.account.securityDetail.enable')
                  }}
                </Button>
              </div>
            </template>
          </List.Item>
        </template>
      </List>
    </Card>

    <Card :title="$t('page.account.loginHistory')">
      <List :data-source="loginLogs" item-layout="horizontal">
        <template #renderItem="{ item }">
          <List.Item>
            <List.Item.Meta>
              <template #title>
                <div class="flex items-center gap-2">
                  <span>{{ item.time }}</span>
                  <Tag :color="item.status === 'success' ? 'green' : 'red'">
                    {{
                      item.status === 'success'
                        ? $t('page.account.securityDetail.success')
                        : $t('page.account.securityDetail.failed')
                    }}
                  </Tag>
                </div>
              </template>
              <template #description>
                <div class="text-xs text-gray-500">
                  {{ item.ip }} · {{ item.device }} · {{ item.location }}
                </div>
              </template>
            </List.Item.Meta>
          </List.Item>
        </template>
      </List>
    </Card>
  </Page>
</template>
