// Sample data for the dispatch board. Customers, places, drivers and figures are all made up for the demo; the
// screen labels them "Sample". The places are generic names, not a real city.

export type ShipStatus = "at-hub" | "on-road" | "out" | "delayed" | "delivered";
export type Exception = { reason: string; action: string; tone: "warning" | "error" };
export type Shipment = {
  id: string;
  customer: string;
  from: string;
  to: string;
  driver: string | null;
  parcels: number;
  service: "Same day" | "Next day";
  eta: string;
  status: ShipStatus;
  progress: number; // 0..1 along the route
  collected: string;
  hub?: string;
  outAt?: string;
  deliveredAt?: string;
  signedBy?: string;
  exception?: Exception;
};

export const DAY = "Monday · sample day";
export const NOW = "11:50";

export const SHIPMENTS: Shipment[] = [
  { id: "DL-4102", customer: "Northside Bakery", from: "North Depot", to: "Riverside", driver: "Ade K.", parcels: 3, service: "Same day", eta: "12:10", status: "out", progress: 0.82, collected: "08:05", hub: "09:02", outAt: "11:05" },
  { id: "DL-4103", customer: "Cedar & Oak Furniture", from: "Central Hub", to: "Hilltop", driver: "Sara L.", parcels: 1, service: "Next day", eta: "14:40", status: "delayed", progress: 0.46, collected: "07:40", hub: "08:31", outAt: "10:20", exception: { reason: "Van running 35 minutes behind after a road closure", action: "Tell the customer", tone: "warning" } },
  { id: "DL-4104", customer: "Pixel Print Studio", from: "Central Hub", to: "Old Town", driver: "Ravi M.", parcels: 6, service: "Same day", eta: "12:35", status: "out", progress: 0.7, collected: "08:20", hub: "09:10", outAt: "11:15" },
  { id: "DL-4105", customer: "Green Leaf Grocers", from: "North Depot", to: "Lakeside", driver: "Wei C.", parcels: 12, service: "Same day", eta: "", status: "delayed", progress: 0.88, collected: "07:55", hub: "08:44", outAt: "10:05", exception: { reason: "Recipient not in: first attempt at 11:32", action: "Book a second attempt", tone: "error" } },
  { id: "DL-4106", customer: "Brightway Pharmacy", from: "Central Hub", to: "Market Street", driver: "Jo P.", parcels: 2, service: "Same day", eta: "Delivered", status: "delivered", progress: 1, collected: "07:30", hub: "08:15", outAt: "09:40", deliveredAt: "10:58", signedBy: "M. Costa" },
  { id: "DL-4107", customer: "Harbour Florist", from: "North Depot", to: "Eastgate", driver: "Ade K.", parcels: 4, service: "Same day", eta: "13:05", status: "on-road", progress: 0.35, collected: "09:15", hub: "10:12" },
  { id: "DL-4108", customer: "Summit Sports", from: "Central Hub", to: "Parkview", driver: null, parcels: 8, service: "Next day", eta: "", status: "at-hub", progress: 0.2, collected: "09:30", hub: "10:40", exception: { reason: "No driver yet: missed the 11:00 van", action: "Assign a driver", tone: "warning" } },
  { id: "DL-4109", customer: "Bluebird Books", from: "North Depot", to: "Station Road", driver: "Tomás R.", parcels: 5, service: "Next day", eta: "15:20", status: "on-road", progress: 0.28, collected: "09:50", hub: "10:35" },
  { id: "DL-4110", customer: "Willow Café", from: "Central Hub", to: "Riverside", driver: "Jo P.", parcels: 2, service: "Same day", eta: "Delivered", status: "delivered", progress: 1, collected: "07:20", hub: "08:05", outAt: "09:40", deliveredAt: "10:22", signedBy: "A. Brennan" },
  { id: "DL-4111", customer: "Kestrel Bikes", from: "Central Hub", to: "Old Town", driver: "Ravi M.", parcels: 1, service: "Same day", eta: "", status: "delayed", progress: 0.74, collected: "08:10", hub: "09:05", outAt: "11:15", exception: { reason: "Address not found: unit number missing", action: "Call the recipient", tone: "error" } },
  { id: "DL-4112", customer: "Maple Dental Supplies", from: "North Depot", to: "Hilltop", driver: "Sara L.", parcels: 9, service: "Next day", eta: "14:55", status: "on-road", progress: 0.52, collected: "08:00", hub: "08:58", outAt: "10:20" },
  { id: "DL-4113", customer: "Orbit Electronics", from: "Central Hub", to: "Lakeside", driver: "Wei C.", parcels: 3, service: "Same day", eta: "12:50", status: "out", progress: 0.64, collected: "08:30", hub: "09:20", outAt: "10:05" },
  { id: "DL-4114", customer: "Northside Bakery", from: "North Depot", to: "Parkview", driver: null, parcels: 2, service: "Next day", eta: "", status: "at-hub", progress: 0.15, collected: "10:45", hub: "11:30" },
  { id: "DL-4115", customer: "Quarry Lane Studio", from: "Central Hub", to: "Eastgate", driver: "Ade K.", parcels: 1, service: "Same day", eta: "Delivered", status: "delivered", progress: 1, collected: "07:10", hub: "07:55", outAt: "09:00", deliveredAt: "09:47", signedBy: "Left in safe place" },
  { id: "DL-4116", customer: "Bluebird Books", from: "Central Hub", to: "Market Street", driver: "Tomás R.", parcels: 4, service: "Same day", eta: "12:20", status: "out", progress: 0.9, collected: "08:40", hub: "09:30", outAt: "11:00" },
  { id: "DL-4117", customer: "Juniper Tailors", from: "North Depot", to: "Station Road", driver: "Jo P.", parcels: 2, service: "Same day", eta: "13:40", status: "on-road", progress: 0.41, collected: "09:20", hub: "10:15", exception: { reason: "Parcel label damaged: re-print at the hub", action: "Re-print the label", tone: "warning" } },
];

export const STATUS_LABEL: Record<ShipStatus, string> = {
  "at-hub": "At the hub",
  "on-road": "On the road",
  out: "Out for delivery",
  delayed: "Delayed",
  delivered: "Delivered",
};

/** Deliveries per hour, 07:00 to 11:00 (sample) */
export const DELIVERED_TREND = [6, 14, 22, 31, 27, 28];
export const ON_ROAD_TREND = [18, 26, 35, 41, 44, 42];
