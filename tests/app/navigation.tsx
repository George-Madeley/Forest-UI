import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import BarChartIcon from "@mui/icons-material/BarChart";
import DescriptionIcon from "@mui/icons-material/Description";
import LayersIcon from "@mui/icons-material/Layers";
import MapIcon from "@mui/icons-material/Map";
import { LayoutNavigation } from "@forest/ui/types/navigation";
import { RoutePath } from "./routes";

export const navigation: LayoutNavigation<RoutePath> = [
  {
    kind: "header",
    title: "Main items",
  },
  {
    href: "/",
    title: "Dashboard",
    icon: <DashboardIcon />,
  },
  {
    href: "/orders",
    title: "Orders",
    icon: <ShoppingCartIcon />,
  },
  {
    kind: "divider",
  },
  {
    kind: "header",
    title: "Analytics",
  },
  {
    href: "/reports",
    title: "Reports",
    icon: <BarChartIcon />,
    children: [
      {
        href: "/reports/sales",
        title: "Sales",
        icon: <DescriptionIcon />,
        children: [
          {
            href: "/reports/sales/moreSales",
            title: "More Sales",
            icon: <DescriptionIcon />,
            children: [
              {
                href: "/reports/sales/moreSales/evenMoreSales",
                title: "Even more Sales",
                icon: <DescriptionIcon />,
              },
            ],
          },
        ],
      },
      {
        href: "/reports/traffic",
        title: "Traffic",
        icon: <DescriptionIcon />,
      },
    ],
  },
  {
    href: "/integrations",
    title: "Integrations",
    icon: <LayersIcon />,
  },
  {
    href: "/geomap",
    title: "GeoMap",
    icon: <MapIcon />,
  },
];
