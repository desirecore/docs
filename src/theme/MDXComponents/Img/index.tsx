import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import MDXImg from '@theme-original/MDXComponents/Img';
import type {Props} from '@theme/MDXComponents/Img';

function DiagramViewer({src, alt, onClose}: Pick<Props, 'src' | 'alt'> & {onClose: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const en = currentLocale === 'en';
  const [width, setWidth] = useState(() => Math.min(1000, Math.max(640, window.innerWidth - 80)));

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return createPortal(
    <dialog
      className="diagram-viewer"
      ref={dialog}
      aria-label={alt}
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
      <div className="diagram-controls">
        <button type="button" disabled={width <= 320} aria-label={en ? 'Zoom out' : '缩小'}
          onClick={() => setWidth(Math.max(width / 1.25, 320))}>−</button>
        <button type="button" disabled={width >= 2000} aria-label={en ? 'Zoom in' : '放大'}
          onClick={() => setWidth(Math.min(width * 1.25, 2000))}>+</button>
        <button type="button" aria-label={en ? 'Close' : '关闭'}
          onClick={() => dialog.current?.close()}>×</button>
      </div>
      <div className="diagram-scroll" tabIndex={0}>
        <img src={src} alt={alt} style={{width}} />
      </div>
    </dialog>,
    document.body,
  );
}

export default function Image(props: Props): ReactNode {
  const [open, setOpen] = useState(false);
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const {src, alt} = props;

  if (!src || !alt || !/^(?:data:image\/svg\+xml)|\.svg(?:[?#]|$)/i.test(src)) {
    return <MDXImg {...props} />;
  }

  const label = currentLocale === 'en' ? 'Enlarge diagram' : '放大查看图表';
  return (
    <>
      <button type="button" className="diagram-preview" aria-label={`${label} · ${alt}`}
        data-label={label} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <MDXImg {...props} />
      </button>
      {open && <DiagramViewer src={src} alt={alt} onClose={() => setOpen(false)} />}
    </>
  );
}
