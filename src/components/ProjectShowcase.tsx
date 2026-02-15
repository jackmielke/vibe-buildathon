import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Plus, Loader2, Send, X, Globe } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

type Project = {
  id: string;
  url: string;
  title: string | null;
  description: string | null;
  og_image: string | null;
  submitted_by: string | null;
  created_at: string;
};

const ProjectShowcase = () => {
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [preview, setPreview] = useState<{ title: string | null; description: string | null; image: string | null } | null>(null);
  const [fetching, setFetching] = useState(false);

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) setProjects(data);
      setLoading(false);
    };
    fetchProjects();

    // Realtime subscription
    const channel = supabase
      .channel("projects-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "projects" },
        (payload) => {
          setProjects((prev) => [payload.new as Project, ...prev]);
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  // Fetch OG metadata when URL changes
  const fetchMetadata = async (inputUrl: string) => {
    if (!inputUrl.trim()) return;
    setFetching(true);
    setPreview(null);
    try {
      const { data, error } = await supabase.functions.invoke("fetch-og-metadata", {
        body: { url: inputUrl },
      });
      if (!error && data && !data.error) {
        setPreview({ title: data.title, description: data.description, image: data.image });
      }
    } catch {
      // Silently fail — user can still submit
    }
    setFetching(false);
  };

  const handleSubmit = async () => {
    if (!url.trim()) return;
    setSubmitting(true);

    // If no preview fetched yet, try once
    let meta = preview;
    if (!meta) {
      try {
        const { data } = await supabase.functions.invoke("fetch-og-metadata", {
          body: { url },
        });
        if (data && !data.error) meta = data;
      } catch { /* proceed without */ }
    }

    const { error } = await supabase.from("projects").insert({
      url: url.trim().startsWith("http") ? url.trim() : `https://${url.trim()}`,
      title: meta?.title || null,
      description: meta?.description || null,
      og_image: meta?.image || null,
      submitted_by: name.trim() || null,
    });

    if (error) {
      toast({ title: "Error", description: "Failed to submit project", variant: "destructive" });
    } else {
      toast({ title: "Project submitted! 🚀" });
      setUrl("");
      setName("");
      setPreview(null);
      setShowForm(false);
    }
    setSubmitting(false);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Submit button */}
      <motion.button
        onClick={() => setShowForm((s) => !s)}
        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-[hsl(199,89%,50%)] to-[hsl(180,70%,45%)] text-white font-display font-semibold text-sm hover:brightness-110 transition-all"
        whileTap={{ scale: 0.97 }}
      >
        {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        {showForm ? "Cancel" : "Submit Your Project"}
      </motion.button>

      {/* Submission form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/10 p-4 space-y-3">
              <div>
                <label className="text-white/50 text-xs uppercase tracking-wide mb-1 block">Project URL</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onBlur={() => fetchMetadata(url)}
                    placeholder="https://your-project.lovable.app"
                    className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/30 outline-none focus:border-white/20 transition-colors"
                  />
                  <button
                    onClick={() => fetchMetadata(url)}
                    disabled={fetching || !url.trim()}
                    className="px-3 rounded-xl bg-white/[0.06] border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-30"
                  >
                    {fetching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-white/50 text-xs uppercase tracking-wide mb-1 block">Your Name (optional)</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Vibe Coder"
                  maxLength={50}
                  className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/30 outline-none focus:border-white/20 transition-colors"
                />
              </div>

              {/* Preview card */}
              {preview && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl bg-white/[0.04] border border-white/5 overflow-hidden"
                >
                  {preview.image && (
                    <img
                      src={preview.image}
                      alt=""
                      className="w-full h-32 object-cover"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                  )}
                  <div className="p-3">
                    <p className="text-white/90 text-sm font-medium truncate">{preview.title || "No title found"}</p>
                    {preview.description && (
                      <p className="text-white/50 text-xs mt-0.5 line-clamp-2">{preview.description}</p>
                    )}
                  </div>
                </motion.div>
              )}

              <button
                onClick={handleSubmit}
                disabled={submitting || !url.trim()}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white text-sm font-medium transition-colors disabled:opacity-40"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                Submit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project list */}
      {loading ? (
        <div className="flex justify-center py-6">
          <Loader2 className="w-5 h-5 text-white/30 animate-spin" />
        </div>
      ) : projects.length === 0 ? (
        <p className="text-white/30 text-xs text-center py-4">No projects submitted yet. Be the first! 🚀</p>
      ) : (
        <div className="flex flex-col gap-3">
          {projects.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/10 overflow-hidden hover:bg-white/[0.1] hover:border-white/20 transition-all"
            >
              {project.og_image && (
                <img
                  src={project.og_image}
                  alt=""
                  className="w-full h-28 object-cover"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              )}
              <div className="p-4 flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-white/90 font-medium text-sm truncate">
                    {project.title || new URL(project.url).hostname}
                  </p>
                  {project.description && (
                    <p className="text-white/50 text-xs mt-0.5 line-clamp-2">{project.description}</p>
                  )}
                  {project.submitted_by && (
                    <p className="text-white/30 text-[10px] mt-1.5">by {project.submitted_by}</p>
                  )}
                </div>
                <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-white/50 transition-colors shrink-0 mt-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectShowcase;
