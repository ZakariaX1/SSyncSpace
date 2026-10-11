
import { Icon, type IconProps } from "./Icon";

export function EditIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 20 h 16" />
      <path d="
        m 16.5 3.5 4 4 
        L 10 17
        l -5 1 1 -5
        z" 
      />
    </Icon>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="m19 6-1 14H6L5 6" />
      <path d="M10 11v5M14 11v5" />
    </Icon>
  );
}

export function MoreHorizontalIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </Icon>
  );
}

export function FilterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="
        M4 7 h16 
        M4 12 h16 
        M4 17 h16" />
      <circle cx="8" cy="7" r="2" />
      <circle cx="15" cy="12" r="2" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m5 12 4 4L19 6" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m18 6-12 12M6 6l12 12" />
    </Icon>
  );
}

export function ExternalLinkIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13 5h6v6" />
      <path d="m19 5-9 9" />
      <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </Icon>
  );
}

export function RefreshIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20 7v5h-5" />
      <path d="M4 17v-5h5" />
      <path d="M5.6 9A7 7 0 0 1 17 6l3 6" />
      <path d="M18.4 15A7 7 0 0 1 7 18l-3-6" />
    </Icon>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <Icon {...props}>
        <path d="M15 12 a 3 3 0 1 1 -6 0 3 3 0 0 1 6 0 Z"/>
        <path d="
        M9.594 3.94 
        c 0.09 -0.542, 0.56 -0.94, 1.11 -0.94 
        h 2.593
        c 0.55 0, 1.02 0.398, 1.11 0.94
        l 0.213 1.281
        c 0.063 0.374, 0.313 0.686, 0.645 0.87, 
          0.074 0.04, 0.147 0.083, 0.22 0.127,
          0.325 0.196, 0.72 0.257, 1.075 0.124
        l 1.217 -0.456
        a 1.125 1.125 0 0 1 1.37 0.49
        l 1.296 2.247
        a 1.125 1.125 0 0 1 -0.26 1.431
        l -1.003 0.827
        c -0.293 0.241, -0.438 0.613, -0.43 0.992
        a 7.723 7.723 0 0 1 0 0.255
        c -0.008 0.378, 0.137 0.75, 0.43 0.991
        l 1.004 0.827
        c 0.424 0.35, 0.534 0.955, 0.26 1.43
        l -1.298 2.247
        a 1.125 1.125 0 0 1 -1.369 0.491
        l -1.217 -0.456
        c -0.355 -0.133, -0.75 -0.072, -1.076 0.124
        a 6.47 6.47 0 0 1 -0.22 0.128
        c -0.331 0.183 -0.581 0.495 -0.644 0.869
        l -0.213 1.281
        c -0.09 0.543 -0.56 0.94 -1.11 0.94
        h -2.594
        c -0.55 0 -1.019 -0.398 -1.11 -0.94
        l -0.213 -1.281
        c -0.062 -0.374 -0.312 -0.686 -0.644 -0.87
        a 6.52 6.52 0 0 1 -0.22 -0.127
        c -0.325 -0.196 -0.72 -0.257 -1.076 -0.124
        l -1.217 0.456
        a 1.125 1.125 0 0 1 -1.369 -0.49
        l -1.297 -2.247
        a 1.125 1.125 0 0 1 0.26 -1.431
        l 1.004 -0.827
        c 0.292 -0.24 0.437 -0.613 0.43 -0.991
        a 6.932 6.932 0 0 1 0 -0.255
        c 0.007 -0.38 -0.138 -0.751 -0.43 -0.992
        l -1.004 -0.827
        a 1.125 1.125 0 0 1 -0.26 -1.43
        l 1.297 -2.247
        a 1.125 1.125 0 0 1 1.37 -0.491
        l 1.216 0.456
        c 0.356 0.133, 0.751 0.072, 1.076 -0.124,
          0.072 -0.044, 0.146 -0.086, 0.22 -0.128,
          0.332 -0.183, 0.582 -0.495, 0.644 -0.869
        l 0.214 -1.28Z"/>
  </Icon>
  );
}