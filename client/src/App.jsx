/*
 * WHY THIS FILE EXISTS: Root component; decides top-level layout/routes shell.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Render AppRoutes inside providers; placeholder FarmWork home until routes are built; global toast/error boundary later.
 * WHAT DOES NOT GO HERE: Individual page logic, direct API calls, role page UI.
 * CONNECTED TO: main.jsx, routes/AppRoutes.jsx, context/
 * BUILD PHASE / TODO ORDER: Phase 1 starter, grows Phase 2+
 */

export default function App() {
  return (
    <main className="min-h-screen bg-green-50 text-green-950 flex items-center justify-center p-6">
      <section className="max-w-xl text-center">
        <h1 className="text-4xl font-bold text-farm-forest">FarmWork</h1>
        <p className="mt-3">Grow Better. Work Smarter.</p>
        <p className="mt-2 text-sm">Learning scaffold: read each file header, then build Auth first.</p>
        {/* TODO Phase 2: replace placeholder with <AppRoutes /> inside AuthProvider. */}
      </section>
    </main>
  );
}
