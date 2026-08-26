import WebGLShader from './WebGLShader';
import ThreeJsNodes from './ThreeJsNodes';
import './Background.scss';

const Background = () => {
  return (
    <div className="portfolio-bg-wrapper">
      <div className="bg-layer-base">
        <WebGLShader />
      </div>
      <div className="bg-layer-top">
        <ThreeJsNodes />
      </div>
    </div>
  );
};

export default Background;
