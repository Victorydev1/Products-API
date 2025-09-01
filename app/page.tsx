// app/products/page.tsx
import Image from "next/image";
import devicesData from "@/data/response.json";

// Shape we actually render with — keeps TypeScript happy even if JSON is messy
export type Device = {
  id: string;
  name: string;
  brand: string;
  model: string;
  price: number | null;
  image: string;
};

// Pull raw list from the uploaded JSON safely
const raw: any[] = Array.isArray((devicesData as any)?.data?.devices)
  ? ((devicesData as any).data.devices as any[])
  : [];

// Normalize every record to our Device type
const products: Device[] = raw.map((d, i) => ({
  id: String(d?.newDeviceId ?? d?.oldDeviceId ?? i),
  name: (d?.deviceName ?? "Unknown Device") as string,
  brand: (d?.deviceManufacturer ?? "Unknown Brand") as string,
  model: (d?.deviceModelNumber ?? "N/A") as string,
  price: typeof d?.price === "number" ? (d.price as number) : null,
  image:
    typeof d?.imageLink === "string" && d.imageLink
      ? (d.imageLink as string)
      : "/fallback.png",
}));

const formatNGN = (p: number | null) =>
  typeof p === "number" && p > 0
    ? new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0,
      }).format(p)
    : "N/A";

export default function Page() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((device) => (
          <div
            key={device.id}
            className="border rounded-2xl shadow-md p-4 flex flex-col items-center"
          >
            <Image
              src={device.image}
              alt={device.name}
              width={200}
              height={200}
              className="rounded-lg object-contain"
            />

            <h2 className="text-lg font-semibold mt-3">{device.name}</h2>
            <p className="text-gray-500 text-sm">{device.brand}</p>
            <p className="text-gray-700 text-sm">{device.model}</p>
            <p className="text-xl font-bold mt-2">{formatNGN(device.price)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
