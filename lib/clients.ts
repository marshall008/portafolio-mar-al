import clients from "@/content/clients.json";

export type Client = {
  name: string;
  logo: string;
  width: number;
  height: number;
  /** Tall marks get more height, wide wordmarks more width, so they weigh the same. */
  size: "tall" | "wide";
};

export function getClients(): Client[] {
  return clients as Client[];
}
