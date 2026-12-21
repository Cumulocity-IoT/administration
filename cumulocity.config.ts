import type { ConfigurationOptions } from '@c8y/devkit';
import { author, description, version, name, license } from './package.json';
import { gettext } from '@c8y/ngx-components/gettext';

const defaultDescription = gettext(
  'The Administration application enables account administrators to manage their users, roles, tenants, applications and business rules and lets them configure a number of settings for their account.',
);
const majorWebSDKVersion = version.split('.')[0];
const stableTagBasedOnWebSDKVersion = `${majorWebSDKVersion}-stable`;

export default {
  runTime: {
    author,
    description: description || defaultDescription,
    version,
    name,
    globalTitle: 'Cumulocity',
    rightDrawer: true,
    tabsHorizontal: true,
    dynamicOptionsUrl: true,
    contextHelp: true,
    license,
    contentSecurityPolicy:
      "base-uri 'none'; default-src 'self' 'unsafe-inline' http: https: ws: wss:; connect-src 'self' http: https: ws: wss:;  script-src 'self' *.bugherd.com *.twitter.com *.twimg.com *.aptrinsic.com  'unsafe-inline' 'unsafe-eval' data:; style-src * 'unsafe-inline' blob:; media-src 'self' blob:; img-src * data: blob:; font-src * data:; frame-src *; worker-src 'self' blob:;",
    upgrade: true,
    exports: [
      {
        module: 'applicationSettingsProviders',
        name: gettext('Application settings'),
        path: '@c8y/ngx-components/administration-application-settings',
        description: gettext('Allows to manage application settings.'),
        scope: 'self',
      },
      {
        module: 'BaseBrandingModule',
        name: gettext('Branding base editor'),
        path: '@c8y/ngx-components/branding/base-branding',
        description: gettext('Allows to make basic changes to the tenants branding.'),
        scope: 'self',
      },
      {
        module: 'DarkThemeModule',
        name: gettext('Branding dark theme editor'),
        path: '@c8y/ngx-components/branding/dark-theme',
        description: gettext('Allows editing the dark theme variables.'),
        scope: 'self',
      },
      {
        module: 'ExtraCssBrandingEditorModule',
        name: gettext('Branding custom CSS editor'),
        path: '@c8y/ngx-components/branding/extra-css-branding-editor',
        description: gettext('Allows to add and edit a custom style sheet to the branding.'),
        scope: 'self',
      },
      {
        module: 'PlainBrandingEditorModule',
        name: gettext('Branding JSON editor'),
        path: '@c8y/ngx-components/branding/plain-branding-editor',
        description: gettext('Allows to edit the plain JSON of the branding.'),
        scope: 'self',
      },
      {
        module: 'tranlationEditorProviders',
        name: gettext('Translation editor'),
        path: '@c8y/ngx-components/translation-editor',
        description: gettext('Allows to edit translations.'),
        scope: 'self',
      },
      {
        name: gettext('Messaging service - monitoring & management'),
        module: 'MessagingManagementModule',
        path: '@c8y/ngx-components/messaging-management',
        description: gettext('Allows to monitor and manage the usage of messaging service.'),
        scope: 'self',
      },
      {
        name: gettext('Data Preparation'),
        module: 'DataPrepPreviewModule',
        path: '@c8y/ngx-components/data-preparation',
        description: gettext('Allows access to the Data Preparation application.'),
        scope: 'self',
      },
      {
        name: gettext('Feature toggles'),
        module: 'featureToggleProviders',
        path: '@c8y/ngx-components/feature-toggles',
        description: gettext('Allows to manage feature toggles for the tenant.'),
        scope: 'self',
      },
      {
        name: gettext('User application access management'),
        module: 'userApplicationAccessProviders',
        path: '@c8y/ngx-components/application-access/user',
        description: gettext('Allows to manage user application access.'),
        scope: 'self',
      },
      {
        name: gettext('Application configuration'),
        module: 'applicationConfigurationProviders',
        path: '@c8y/ngx-components/application-configuration',
        description: gettext('Allows to manage application configurations.'),
        scope: 'self',
      },
      {
        name: gettext('Tenant contacts'),
        module: 'tenantContactsProviders',
        path: '@c8y/ngx-components/tenant-contacts',
        description: gettext(
          'Allows to manage whom to contact about billing, operations, security and data protection.',
        ),
        scope: 'self',
      },
      {
        name: gettext('Microservice restricted roles'),
        module: 'restrictedRolesProviders',
        path: '@c8y/ngx-components/restricted-roles',
        description: gettext('Allows to restrict the roles that microservices may require.'),
        scope: 'self',
      },
    ],
    remotes: {
      [`c8y-timeseries-migration-plugin@${stableTagBasedOnWebSDKVersion}`]: ['TimeseriesModule'],
      [`ai-plugins@${stableTagBasedOnWebSDKVersion}`]: [
        'AiManagerModule',
        'assistantAgentProviders',
      ],
      [`offloading-settings-plugin@${stableTagBasedOnWebSDKVersion}`]: [
        'pluginProvidersForSettings',
      ],
      [`dtm-plugins@${stableTagBasedOnWebSDKVersion}`]: [
        'AdministrationTenantPropertyLibraryModule',
      ],
    },
  },
  buildTime: {
    federation: [
      '@angular/animations',
      '@angular/cdk',
      '@angular/common',
      '@angular/compiler',
      '@angular/core',
      '@angular/forms',
      '@angular/platform-browser',
      '@angular/platform-browser-dynamic',
      '@angular/router',
      '@angular/upgrade',
      '@c8y/client',
      '@c8y/ngx-components',
      'angular',
      'ngx-bootstrap',
      '@ngx-translate/core',
      '@ngx-formly/core',
    ],
  },
} as const satisfies ConfigurationOptions;
