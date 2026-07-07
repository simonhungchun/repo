<script lang="ts" setup>
import { computed, ref, watch } from 'vue';

import { Page } from '@vben/common-ui';
import { useUserStore } from '@vben/stores';

import {
  Button,
  Card,
  Form,
  FormItem,
  Input,
  message,
  Select,
  SelectOption,
  Upload,
} from 'ant-design-vue';

import { $t } from '#/locales';

defineOptions({ name: 'AccountInfo' });

const userStore = useUserStore();
const userInfo = computed(() => userStore.userInfo);

const activeTab = ref<'profile' | 'settings'>('profile');

const formState = ref({
  username: '',
  phone: '',
  email: '',
  organization: '',
  companyName: '',
  companyRegion: '',
});

watch(
  userInfo,
  (val) => {
    formState.value.username = val?.realName || '';
    formState.value.email = val?.email || '';
  },
  { immediate: true },
);

const avatarUrl = computed(() => userInfo.value?.avatar || '');

const regionOptions = ref([
  { label: '广东深圳', value: 'shenzhen' },
  { label: '广东广州', value: 'guangzhou' },
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
]);

function beforeAvatarUpload(_file: File) {
  const isImage = _file.type === 'image/jpeg' || _file.type === 'image/png';
  if (!isImage) {
    message.error($t('page.account.imageFormatError'));
    return false;
  }
  const isLt5M = _file.size / 1024 / 1024 < 5;
  if (!isLt5M) {
    message.error($t('page.account.imageSizeError'));
    return false;
  }
  return true;
}

function handleAvatarChange(info: any) {
  if (info.file.status === 'done') {
    message.success($t('page.account.uploadSuccess'));
  } else if (info.file.status === 'error') {
    message.error($t('page.account.uploadFailed'));
  }
}
</script>

<template>
  <Page :title="$t('page.account.info')" content-class="h-full">
    <div class="flex h-full gap-4">
      <!-- 左侧菜单 -->
      <Card :body-style="{ padding: '8px' }" class="w-[220px] flex-shrink-0">
        <div class="flex flex-col gap-1">
          <div
            :class="
              activeTab === 'profile'
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-600 hover:bg-gray-50'
            "
            class="flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 transition-colors"
            @click="activeTab = 'profile'"
          >
            <svg
              fill="none"
              height="20"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              viewBox="0 0 24 24"
              width="20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect height="18" rx="2" width="18" x="3" y="3" />
              <path d="M7 7h10" />
              <path d="M7 12h10" />
              <path d="M7 17h10" />
            </svg>
            <span class="text-sm font-medium">{{
              $t('page.account.profile')
            }}</span>
          </div>
          <div
            :class="
              activeTab === 'settings'
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-600 hover:bg-gray-50'
            "
            class="flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 transition-colors"
            @click="activeTab = 'settings'"
          >
            <svg
              fill="none"
              height="20"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              viewBox="0 0 24 24"
              width="20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span class="text-sm font-medium">{{
              $t('page.account.settings')
            }}</span>
          </div>
        </div>
      </Card>

      <!-- 右侧内容 -->
      <Card :body-style="{ padding: '24px' }" class="flex-1">
        <!-- 个人资料 -->
        <div v-if="activeTab === 'profile'">
          <div class="mb-6 border-b pb-4 text-base font-medium">
            {{ $t('page.account.profile') }}
          </div>

          <div class="flex gap-8">
            <!-- 表单 60% -->
            <Form
              :label-col="{ style: { width: '80px' } }"
              :wrapper-col="{ flex: 1 }"
              class="w-[60%]"
              layout="horizontal"
            >
              <FormItem :label="$t('page.account.username')">
                <Input
                  v-model:value="formState.username"
                  :placeholder="$t('page.account.usernamePlaceholder')"
                  disabled
                />
              </FormItem>

              <FormItem :label="$t('page.account.phone')">
                <Input
                  v-model:value="formState.phone"
                  :placeholder="$t('page.account.phonePlaceholder')"
                  disabled
                />
              </FormItem>

              <FormItem :label="$t('page.account.email')">
                <Input
                  v-model:value="formState.email"
                  :placeholder="$t('page.account.emailPlaceholder')"
                  disabled
                />
              </FormItem>

              <FormItem :label="$t('page.account.organization')">
                <Input
                  v-model:value="formState.organization"
                  :placeholder="$t('page.account.organizationPlaceholder')"
                  disabled
                />
              </FormItem>

              <FormItem :label="$t('page.account.companyName')">
                <Input
                  v-model:value="formState.companyName"
                  :placeholder="$t('page.account.companyNamePlaceholder')"
                  disabled
                />
              </FormItem>

              <FormItem :label="$t('page.account.companyRegion')">
                <Select
                  v-model:value="formState.companyRegion"
                  :placeholder="$t('page.account.companyRegionPlaceholder')"
                  disabled
                >
                  <SelectOption
                    v-for="item in regionOptions"
                    :key="item.value"
                    :value="item.value"
                  >
                    {{ item.label }}
                  </SelectOption>
                </Select>
              </FormItem>
            </Form>

            <!-- 头像上传 40% -->
            <div class="flex w-[40%] flex-col items-center">
              <div class="relative inline-block">
                <img
                  v-if="avatarUrl"
                  :src="avatarUrl"
                  alt="avatar"
                  class="h-[120px] w-[120px] rounded-full object-cover"
                />
                <div
                  v-else
                  class="flex h-[120px] w-[120px] items-center justify-center rounded-full bg-gray-100"
                >
                  <svg
                    class="text-gray-400"
                    fill="none"
                    height="40"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    width="40"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
                    />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                </div>
                <Upload
                  :before-upload="beforeAvatarUpload"
                  :show-upload-list="false"
                  class="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4"
                  @change="handleAvatarChange"
                >
                  <Button
                    class="!flex !h-7 !w-7 !items-center !justify-center !rounded-full !p-0"
                    type="primary"
                  >
                    <svg
                      class="text-white"
                      fill="none"
                      height="14"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewBox="0 0 24 24"
                      width="14"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
                      />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                  </Button>
                </Upload>
              </div>

              <Button class="mt-2" size="small" type="link">
                {{ $t('page.account.uploadAvatar') }}
              </Button>

              <div class="mt-2 text-center text-xs text-gray-400">
                <div>{{ $t('page.account.format') }}：JPG、PNG</div>
                <div>{{ $t('page.account.sizeLimit') }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 账号设置 -->
        <div v-if="activeTab === 'settings'">
          <div class="mb-6 border-b pb-4 text-base font-medium">
            {{ $t('page.account.settings') }}
          </div>

          <div>
            <!-- 手机号 -->
            <div
              class="flex min-h-[72px] items-center justify-between border-b"
            >
              <div>
                <div class="font-medium">{{ $t('page.account.phone') }}</div>
                <div class="mt-1 text-sm text-gray-500">
                  {{ userInfo?.phone || $t('page.account.unbound') }}
                </div>
              </div>
              <Button type="link">
                {{
                  userInfo?.phone
                    ? $t('page.account.change')
                    : $t('page.account.bind')
                }}
              </Button>
            </div>

            <!-- 邮箱 -->
            <div
              class="flex min-h-[72px] items-center justify-between border-b"
            >
              <div>
                <div class="font-medium">{{ $t('page.account.email') }}</div>
                <div class="mt-1 text-sm text-gray-500">
                  {{ userInfo?.email || $t('page.account.unbound') }}
                </div>
              </div>
              <div class="flex gap-2">
                <Button type="link">{{ $t('page.account.changeBind') }}</Button>
                <Button danger type="link">
                  {{ $t('page.account.unbind') }}
                </Button>
              </div>
            </div>

            <!-- 微信号 -->
            <div
              class="flex min-h-[72px] items-center justify-between border-b"
            >
              <div class="flex items-center gap-3">
                <div
                  v-if="userInfo?.avatar"
                  class="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-gray-100"
                >
                  <img
                    :src="userInfo.avatar"
                    alt="wechat"
                    class="h-full w-full object-cover"
                  />
                </div>
                <div
                  v-else
                  class="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100"
                >
                  <svg
                    class="text-gray-400"
                    fill="none"
                    height="20"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                    />
                  </svg>
                </div>
                <div>
                  <div class="font-medium">{{ $t('page.account.wechat') }}</div>
                  <div class="mt-1 text-sm text-gray-500">
                    {{ userInfo?.realName || $t('page.account.unbound') }}
                    <span v-if="userInfo?.realName">
                      · {{ $t('page.account.boundAt') }}
                      {{ userInfo?.createdAt }}
                    </span>
                  </div>
                </div>
              </div>
              <Button danger type="link">
                {{ $t('page.account.unbind') }}
              </Button>
            </div>

            <!-- 密码 -->
            <div
              class="flex min-h-[72px] items-center justify-between border-b"
            >
              <div>
                <div class="font-medium">{{ $t('page.account.password') }}</div>
              </div>
              <Button type="link">
                {{ $t('page.account.changePassword') }}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  </Page>
</template>
