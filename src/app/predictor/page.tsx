import PredictorForm from "@/components/PredictorForm";

export default function PredictorPage() {
  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        College Predictor
      </h1>

      <PredictorForm />
    </main>
  );
}