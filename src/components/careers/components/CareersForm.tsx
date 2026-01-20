import { Check, ChevronDown, FileUp, Loader2, X } from "lucide-react";
import React, { useRef, useState } from "react";

interface CareersFormProps {
  jobs: string[];
  selectedJob: string | null;
  onJobChange: (job: string | null) => void;
}

const CareersForm = ({ jobs, selectedJob, onJobChange }: CareersFormProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isSuccess) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        setSelectedFile(null);
      }, 3000);
    }, 2000);
  };

  return (
    <div className="bg-background p-10 rounded-3xl border border-border shadow-2xl relative overflow-hidden">
      <h3 className="text-2xl font-black mb-8 uppercase tracking-tight text-foreground">
        Aplicação Rápida
      </h3>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="career-full-name"
            className="block text-xs font-black uppercase tracking-widest text-muted-foreground mb-2"
          >
            Nome Completo
          </label>
          <input
            required
            type="text"
            id="career-full-name"
            className="w-full bg-card border border-border rounded-xl px-6 py-4 focus:border-primary outline-none transition-colors text-foreground"
            placeholder="Ex: João Silva"
          />
        </div>
        <div>
          <label
            htmlFor="career-email"
            className="block text-xs font-black uppercase tracking-widest text-muted-foreground mb-2"
          >
            E-mail corporativo
          </label>
          <input
            required
            type="email"
            id="career-email"
            className="w-full bg-card border border-border rounded-xl px-6 py-4 focus:border-primary outline-none transition-colors text-foreground"
            placeholder="joao@empresa.com"
          />
        </div>
        <div className="relative">
          <label
            htmlFor="career-job-select"
            className="block text-xs font-black uppercase tracking-widest text-muted-foreground mb-2"
          >
            Vaga de interesse
          </label>
          <select
            required
            id="career-job-select"
            className="w-full bg-card border border-border rounded-xl px-6 py-4 focus:border-primary outline-none transition-colors appearance-none text-foreground cursor-pointer"
            value={selectedJob ?? ""}
            onChange={(e) => onJobChange(e.target.value || null)}
          >
            <option value="">Selecione uma vaga</option>
            {jobs.map((j) => (
              <option key={j} value={j}>
                {j}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-6 bottom-4 text-muted-foreground w-5 h-5 pointer-events-none" />
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer group relative ${
            isDragging
              ? "border-primary bg-primary/5 scale-[1.02]"
              : "border-border hover:border-primary/50"
          } ${selectedFile ? "border-emerald-500/50 bg-emerald-500/5" : ""}`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".pdf,.docx"
          />

          {!selectedFile ? (
            <>
              <FileUp
                className={`w-10 h-10 mx-auto mb-4 transition-colors ${
                  isDragging
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-primary"
                }`}
              />
              <p className="text-sm font-bold text-muted-foreground">
                Arraste seu currículo ou{" "}
                <span className="text-primary">clique aqui</span>
              </p>
              <p className="text-[10px] text-muted-foreground mt-2 uppercase tracking-widest">
                PDF, DOCX (Max. 5MB)
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-3">
                <Check className="w-6 h-6 text-emerald-500" />
              </div>
              <p className="text-sm font-bold text-emerald-500 truncate max-w-full px-4">
                {selectedFile.name}
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedFile(null);
                }}
                className="mt-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Remover arquivo
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || isSuccess}
          className={`w-full relative overflow-hidden h-[60px] rounded-full font-black uppercase tracking-widest transition-all shadow-[0_10px_30px_rgba(204,255,0,0.2)] flex items-center justify-center text-[0.8rem] ${
            isSuccess
              ? "bg-emerald-500 text-white"
              : "bg-primary text-primary-foreground hover:scale-[1.02] active:scale-95"
          }`}
        >
          {isSubmitting ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : isSuccess ? (
            <div className="flex items-center gap-2 animate-in slide-in-from-bottom duration-300">
              <Check className="w-5 h-5" />
              ENVIADO COM SUCESSO
            </div>
          ) : (
            "ENTRAR PARA O TIME"
          )}
        </button>
      </form>
    </div>
  );
};

export { CareersForm };
