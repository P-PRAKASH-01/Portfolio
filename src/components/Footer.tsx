import { ArrowUp } from "lucide-react";

export function Footer() {
  return <footer className="meadow-footer">
    <div className="meadow-landscape" />
    <div className="fireflies" aria-hidden="true">
      {Array.from({length: 18}, (_, i) => <i key={i} style={{left: (i*37+7)%96+"%", top: (i*19+14)%68+"%", animationDelay: -(i%7)+"s", animationDuration: 5+i%5+"s"}} />)}
    </div>
    <div className="meadow-footer-content">
      <div><p className="nature-eyebrow"><span /> End of the trail</p><h2>Thanks for visiting.</h2></div>
      <a href="#home"><ArrowUp size={17}/> Back to top</a>
    </div>
    <div className="meadow-footer-bottom"><span>Prakash P. · Design & Engineering</span><span>© 2026</span></div>
  </footer>;
}
