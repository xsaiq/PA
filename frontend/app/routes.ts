import { layout, route } from "@react-router/dev/routes";

export default [
  route("/", "index.tsx"),
  layout("modules/shared/layouts/theme-provider-layout.tsx", [
    layout("modules/global-auth/layouts/require-non-auth-layout.tsx", [
      route("/login", "modules/global-auth/pages/login-page.tsx"),
    ]),
    layout("modules/tenant-auth/layouts/require-non-auth-layout.tsx", [
      route("/tenant/login", "modules/tenant-auth/pages/login-page.tsx"),
    ]),
    layout("modules/tenant-auth/layouts/require-auth-layout.tsx", [
      layout("./modules/tenant-auth/layouts/dashboard-layout.tsx", [
        route(
          "/tenant/:tenantId/overview",
          "modules/tenant-overview/pages/overview-page.tsx"
        ),
        route(
          "/tenant/:tenantId/threat-intelligence/temporal-analysis",
          "modules/tenant-temporal-analytics/pages/temporal-analytics-page.tsx"
        ),
        route(
          "/tenant/:tenantId/threat-intelligence/geographic-intelligence",
          "modules/tenant-geographic-intelligence/pages/geographic-page.tsx"
        ),
        route(
          "/tenant/:tenantId/resources/countries",
          "modules/tenant-country/pages/country-page.tsx"
        ),
        route(
          "/tenant/:tenantId/threat-intelligence/network-security",
          "modules/tenant-network/pages/tenant-network-page.tsx"
        ),
        route(
          "/tenant/:tenantId/threat-intelligence/compliance-&-reporting",
          "modules/tenant-compliance-reporting/pages/compliance-reporting-page.tsx"
        ),
        route(
          "/tenant/:tenantId/threat-intelligence/threat-actors-&-attribution",
          "modules/tenant-actor-attribute/pages/actor-attribute-page.tsx"
        ),
        route(
          "/tenant/:tenantId/threat-intelligence/incident-response",
          "modules/tenant-incident-response/pages/incident-response-page.tsx"
        ),
        route(
          "/tenant/:tenantId/threat-intelligence/malware-intelligence",
          "modules/tenant-malware-intelligence/pages/malware-intelligence-page.tsx"
        ),
        route(
          "/tenant/:tenantId/users-&-access/users",
          "modules/tenant-user/pages/user-page.tsx"
        ),
        route(
          "/tenant/:tenantId/resources/protocols",
          "modules/tenant-protocol/pages/protocol-page.tsx"
        ),
        route(
          "/tenant/:tenantId/resources/asn-registries",
          "modules/tenant-asn-registry/pages/asn-registry-page.tsx"
        ),
        route(
          "/tenant/:tenantId/resources/malware-families",
          "modules/tenant-malwere-families/pages/malware-family-page.tsx"
        ),
        route(
          "/tenant/:tenantId/users-&-access/permissions",
          "modules/tenant-permission/pages/permission-page.tsx"
        ),
        route(
          "/tenant/:tenantId/users-&-access/roles",
          "modules/tenant-role/pages/role-page.tsx"
        ),
      ]),
    ]),
    layout("modules/global-auth/layouts/require-auth-layout.tsx", [
      layout("./modules/global-auth/layouts/dashboard-layout.tsx", [
        route("/overview", "modules/global-overview/pages/overview-page.tsx"),
        route(
          "/threat-intelligence/temporal-analysis",
          "modules/global-temporal-analytics/pages/temporal-analytics-page.tsx"
        ),
        route(
          "/threat-intelligence/threat-actors-&-attribution",
          "modules/global-actor-attribute/pages/actor-attribute-page.tsx"
        ),
        route(
          "/threat-intelligence/incident-response",
          "modules/global-incident-response/pages/incident-response-page.tsx"
        ),
        route(
          "/threat-intelligence/malware-intelligence",
          "modules/global-malware-intelligence/pages/malware-intelligence-page.tsx"
        ),
        route(
          "/threat-intelligence/geographic-intelligence",
          "modules/global-geographic-intelligence/pages/geographic-page.tsx"
        ),
        route(
          "/threat-intelligence/compliance-&-reporting",
          "modules/global-compliance-reporting/pages/compliance-reporting-page.tsx"
        ),
        route(
          "threat-intelligence/network-security",
          "modules/global-network/pages/global-network-page.tsx"
        ),
        route(
          "/users-&-access/users",
          "modules/global-user/pages/user-page.tsx"
        ),
        route(
          "/users-&-access/roles",
          "modules/global-role/pages/role-page.tsx"
        ),
        route(
          "/users-&-access/permissions",
          "modules/global-permission/pages/permission-page.tsx"
        ),
        route(
          "/resources/countries",
          "modules/global-country/pages/country-page.tsx"
        ),
        route(
          "/resources/protocols",
          "modules/global-protocol/pages/protocol-page.tsx"
        ),
        route(
          "resources/asn-registries",
          "modules/global-asn-registry/pages/asn-registry-page.tsx"
        ),
        route(
          "resources/malware-families",
          "modules/global-malwere-families/pages/malware-family-page.tsx"
        ),
        route(
          "/tenants/tenant-directory",
          "modules/global-tenant/pages/tenant-page.tsx"
        ),
      ]),
    ]),
  ]),
];
