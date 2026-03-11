import React, { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Upload, AlertTriangle, CheckCircle, Loader2, Stethoscope } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Link } from "react-router-dom";

export default function DiagnosePage() {
  const [step, setStep] = useState<'upload' | 'analyzing' | 'result'>('upload');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const symptoms = [
    "Yellow Leaves", "Brown Spots", "Drooping", "Pests Visible", "Mold/Fungus", "Slow Growth"
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleSymptom = (symptom: string) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const handleDiagnose = () => {
    setStep('analyzing');
    setTimeout(() => {
      setStep('result');
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Plant Doctor AI</h1>
        <p className="text-slate-500">Upload a photo and let our AI diagnose your plant's health issues.</p>
      </div>

      {step === 'upload' && (
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <CardContent className="p-8 space-y-8">
            {/* Image Upload Area */}
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-12 hover:bg-slate-50 transition-colors cursor-pointer relative group">
              <input 
                type="file" 
                accept="image/*" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                onChange={handleImageUpload}
              />
              {imagePreview ? (
                <div className="relative w-full max-w-md aspect-video rounded-lg overflow-hidden shadow-lg">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white font-medium">Change Photo</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-green-50 text-[var(--color-primary)] rounded-full flex items-center justify-center mx-auto">
                    <Upload size={32} />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-slate-900">Upload Plant Photo</p>
                    <p className="text-sm text-slate-500 mt-1">Drag & drop or click to browse</p>
                  </div>
                </div>
              )}
            </div>

            {/* Symptoms Selection */}
            <div className="space-y-4">
              <h3 className="font-medium text-slate-900">Observed Symptoms (Optional)</h3>
              <div className="flex flex-wrap gap-2">
                {symptoms.map(symptom => (
                  <button
                    key={symptom}
                    onClick={() => toggleSymptom(symptom)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                      selectedSymptoms.includes(symptom)
                        ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-[var(--color-primary)]'
                    }`}
                  >
                    {symptom}
                  </button>
                ))}
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full h-12 text-lg" 
              disabled={!imagePreview}
              onClick={handleDiagnose}
            >
              <Stethoscope className="mr-2" /> Diagnose Plant
            </Button>
          </CardContent>
        </Card>
      )}

      {step === 'analyzing' && (
        <div className="flex flex-col items-center justify-center py-20 space-y-6 animate-in fade-in duration-500">
          <div className="relative">
            <div className="w-24 h-24 rounded-full border-4 border-slate-100 border-t-[var(--color-primary)] animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Stethoscope className="text-[var(--color-primary)]" size={32} />
            </div>
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-xl font-semibold text-slate-900">Analyzing Plant Health...</h3>
            <p className="text-slate-500">Checking for pests, diseases, and nutrient deficiencies.</p>
          </div>
        </div>
      )}

      {step === 'result' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <Card className="border-l-4 border-l-yellow-500 overflow-hidden">
            <CardHeader className="bg-yellow-50/50 pb-4">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-100 p-2 rounded-full text-yellow-700">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <CardTitle className="text-xl">Potential Issue Detected: Overwatering</CardTitle>
                  <p className="text-sm text-slate-500 mt-1">Confidence: 92%</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="flex gap-6">
                <div className="w-1/3 rounded-lg overflow-hidden aspect-square bg-slate-100">
                  <img src={imagePreview!} alt="Analyzed Plant" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Diagnosis</h4>
                    <p className="text-slate-600 leading-relaxed">
                      The yellowing leaves and brown tips suggest the plant is suffering from root rot caused by overwatering. The soil appears to be retaining too much moisture.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Recommended Treatment</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-slate-700">
                        <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                        <span>Stop watering immediately and let the soil dry out completely.</span>
                      </li>
                      <li className="flex items-start gap-2 text-slate-700">
                        <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                        <span>Check drainage holes to ensure water can escape.</span>
                      </li>
                      <li className="flex items-start gap-2 text-slate-700">
                        <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                        <span>Consider repotting into fresh, well-draining soil if symptoms persist.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center gap-4">
            <Button variant="outline" onClick={() => setStep('upload')}>Analyze Another</Button>
            <Link to="/dashboard">
              <Button>Save to Dashboard</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
