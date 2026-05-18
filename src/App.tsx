/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { SmoothScroll } from './components/SmoothScroll';
import { HeroCard } from './components/HeroCard';

export default function App() {
  return (
    <SmoothScroll>
      <main className="w-full bg-brand-red min-h-screen">
        <HeroCard />
      </main>
    </SmoothScroll>
  );
}
