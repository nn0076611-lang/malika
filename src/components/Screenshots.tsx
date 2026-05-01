import Image from "next/image";

export default function Screenshots() {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold text-center mb-6">
        App Screenshots
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <Image
          src="/app1.jpg"
          alt="Screenshot 1"
          width={500}
          height={300}
          className="rounded"
        />

        <Image
          src="/app2.jpg"
          alt="Screenshot 2"
          width={500}
          height={300}
          className="rounded"
        />
      </div>
    </section>
  );
}