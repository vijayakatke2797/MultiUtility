import {
  Combine, Scissors, Hash, Minimize2, RotateCw, Droplets, Lock, Unlock,
  Home, FileText, Image, ArrowUpDown, ScanLine,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarHeader, useSidebar,
} from "@/components/ui/sidebar";

const tools = [
  { title: "Merge PDF", url: "/merge", icon: Combine, color: "text-tool-merge" },
  { title: "Split PDF", url: "/split", icon: Scissors, color: "text-tool-split" },
  { title: "Compress PDF", url: "/compress", icon: Minimize2, color: "text-tool-compress" },
  { title: "Rotate PDF", url: "/rotate", icon: RotateCw, color: "text-tool-rotate" },
  { title: "Page Numbers", url: "/page-numbers", icon: Hash, color: "text-tool-numbers" },
  { title: "Watermark", url: "/watermark", icon: Droplets, color: "text-tool-watermark" },
  { title: "Protect PDF", url: "/protect", icon: Lock, color: "text-tool-protect" },
  { title: "Unlock PDF", url: "/unlock", icon: Unlock, color: "text-tool-unlock" },
  { title: "JPG to PDF", url: "/jpg-to-pdf", icon: Image, color: "text-tool-compress" },
  { title: "Organize PDF", url: "/organize", icon: ArrowUpDown, color: "text-tool-split" },
  { title: "PDF to Image", url: "/pdf-to-image", icon: Image, color: "text-tool-rotate" },
  { title: "Image Compressor", url: "/image-compressor", icon: Minimize2, color: "text-tool-compress" },
  { title: "QR Code", url: "/qr-code", icon: Hash, color: "text-tool-numbers" },
  { title: "OCR Scanner", url: "/ocr", icon: ScanLine, color: "text-tool-merge" },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        <NavLink to="/" className="flex items-center gap-2">
          <img src="/brand_logo.png" alt="MultiUtility4U" className="h-8 w-8 object-contain shrink-0" />
          {!collapsed && (
            <span className="text-lg font-bold text-foreground tracking-tight">
              MultiUtility<span className="text-primary">4U</span>
            </span>
          )}
        </NavLink>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink to="/" end className="hover:bg-accent/50" activeClassName="bg-accent text-accent-foreground font-medium">
                    <Home className="mr-2 h-4 w-4" />
                    {!collapsed && <span>All Tools</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>PDF Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {tools.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className="hover:bg-accent/50" activeClassName="bg-accent text-accent-foreground font-medium">
                      <item.icon className={`mr-2 h-4 w-4 ${item.color}`} />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
