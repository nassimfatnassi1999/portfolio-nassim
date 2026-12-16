import type { ComponentType, SVGProps } from 'react';
import type { SimpleIcon } from 'simple-icons';
import {
  siAngular,
  siAnsible,
  siArgo,
  siCeph,
  siContainerd,
  siDocker,
  siElasticsearch,
  siFastapi,
  siFluentd,
  siGit,
  siGithub,
  siGitlab,
  siGnubash,
  siGrafana,
  siHarbor,
  siHelm,
  siJavascript,
  siJenkins,
  siJsonwebtokens,
  siKeycloak,
  siKibana,
  siKubernetes,
  siLaravel,
  siLinux,
  siLonghorn,
  siManjaro,
  siMysql,
  siNestjs,
  siNginx,
  siOpenid,
  siOpenstack,
  siOpentofu,
  siOvh,
  siPhp,
  siPodman,
  siPopos,
  siPostgresql,
  siPrometheus,
  siProxmox,
  siPython,
  siReact,
  siRedhat,
  siSonarqubecloud,
  siSonarqubeserver,
  siSpringboot,
  siTerraform,
  siTrivy,
  siTypescript,
  siUbuntu,
  siVault,
  siVirtualbox,
  siVmware,
} from 'simple-icons';
import AmazonWebServicesIcon from 'react-devicons/amazonwebservices/original-wordmark';
import AzureIcon from 'react-devicons/azure/original';
import GoogleCloudIcon from 'react-devicons/googlecloud/original';
import JavaIcon from 'react-devicons/java/original';
import WindowsIcon from 'react-devicons/windows11/original';

type DeviconComponent = ComponentType<SVGProps<SVGElement> & { size?: number | string }>;

export type TechnologyVisual =
  | { kind: 'brand'; source: 'simple-icons'; icon: SimpleIcon }
  | { kind: 'brand'; source: 'devicon'; title: string; Icon: DeviconComponent }
  | { kind: 'fallback'; label: string };

// Keys are the exact skill names used in src/data/portfolio.ts.
const simpleIconVisuals: Record<string, SimpleIcon> = {
  'VMware vSphere': siVmware,
  Proxmox: siProxmox,
  'Oracle VirtualBox': siVirtualbox,
  Docker: siDocker,
  Podman: siPodman,
  Kubernetes: siKubernetes,
  Helm: siHelm,
  Containerd: siContainerd,
  'NGINX Ingress': siNginx,
  Longhorn: siLonghorn,
  OpenStack: siOpenstack,
  OVHcloud: siOvh,
  Terraform: siTerraform,
  OpenTofu: siOpentofu,
  Ansible: siAnsible,
  'Bash Scripting': siGnubash,
  Python: siPython,
  Jenkins: siJenkins,
  'GitLab CI/CD': siGitlab,
  GitHub: siGithub,
  ArgoCD: siArgo,
  Git: siGit,
  SonarQube: siSonarqubeserver,
  SonarCloud: siSonarqubecloud,
  Harbor: siHarbor,
  Trivy: siTrivy,
  'HashiCorp Vault': siVault,
  'Red Hat Enterprise Linux': siRedhat,
  Ubuntu: siUbuntu,
  Manjaro: siManjaro,
  'Pop!_OS': siPopos,
  'Linux Administration': siLinux,
  Ceph: siCeph,
  Keycloak: siKeycloak,
  'OpenID Connect': siOpenid,
  JWT: siJsonwebtokens,
  Prometheus: siPrometheus,
  Grafana: siGrafana,
  Elasticsearch: siElasticsearch,
  Fluentd: siFluentd,
  Kibana: siKibana,
  FastAPI: siFastapi,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  PHP: siPhp,
  React: siReact,
  NestJS: siNestjs,
  Angular: siAngular,
  'Spring Boot': siSpringboot,
  Laravel: siLaravel,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
};

const deviconVisuals: Record<string, { title: string; Icon: DeviconComponent }> = {
  Windows: { title: 'Microsoft Windows', Icon: WindowsIcon },
  'Microsoft Azure': { title: 'Microsoft Azure', Icon: AzureIcon },
  'Amazon Web Services': { title: 'Amazon Web Services', Icon: AmazonWebServicesIcon },
  'Google Cloud Platform': { title: 'Google Cloud', Icon: GoogleCloudIcon },
  Java: { title: 'Java', Icon: JavaIcon },
};

// Short monograms for products without a usable brand icon (and for generic concepts).
const fallbackLabels: Record<string, string> = {
  'VMware ESXi': 'ESXi',
  'VMware vCenter': 'vC',
  'VMware Workstation': 'WS',
  'VMware vSAN': 'vSAN',
  'VMware HA': 'HA',
  'VMware DRS': 'DRS',
  'IBM AIX': 'AIX',
  'IBM HMC': 'HMC',
  'IBM LPAR': 'LPAR',
  'IBM FlashSystem': 'FS',
  KVM: 'KVM',
  'Docker Compose': 'DC',
  'Azure Kubernetes Service': 'AKS',
  'Kubernetes NetworkPolicies': 'NP',
  'Persistent Volumes': 'PV',
  'Infrastructure Automation': 'AUTO',
  'Nexus Repository': 'NX',
  systemd: 'SYSD',
  'Server Hardening': 'HARD',
  'Backup & Recovery': 'BKP',
  SAN: 'SAN',
  NAS: 'NAS',
  NFS: 'NFS',
  SMB: 'SMB',
  FTP: 'FTP',
  RAID: 'RAID',
  'Persistent Storage': 'PS',
  'TCP/IP': 'TCP',
  DNS: 'DNS',
  DHCP: 'DHCP',
  'HTTP/HTTPS': 'HTTP',
  SSH: 'SSH',
  VPN: 'VPN',
  VLAN: 'VLAN',
  Firewall: 'FW',
  'TLS/SSL': 'TLS',
  'Reverse Proxy': 'RP',
  RBAC: 'RBAC',
  'EFK Stack': 'EFK',
  Loki: 'LOKI',
  Promtail: 'PT',
};

export function getTechnologyVisual(technology: string): TechnologyVisual {
  const simpleIcon = simpleIconVisuals[technology];
  if (simpleIcon) return { kind: 'brand', source: 'simple-icons', icon: simpleIcon };

  const devicon = deviconVisuals[technology];
  if (devicon) return { kind: 'brand', source: 'devicon', ...devicon };

  const label = fallbackLabels[technology];
  if (label) return { kind: 'fallback', label };

  throw new Error(`Missing technology visual for ${technology}`);
}
