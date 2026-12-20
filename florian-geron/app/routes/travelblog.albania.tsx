import type { MetaFunction } from "@remix-run/node";
import { ogImage, pageMeta } from "~/lib/meta";

export const meta: MetaFunction = (args) =>
  pageMeta(args, {
    title: "Albania Travel Blog",
    description: "Travel blog about Albania.",
    image: ogImage("travel/Albania"),
  });

export default function Angkor() {
    return (
        <div className="min-h-screen bg-white py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-4">Albania</h1>
                    <p className="text-lg text-gray-700">
                        Coming soon...
                    </p>
                </header>
            </div>
        </div>
    )
}