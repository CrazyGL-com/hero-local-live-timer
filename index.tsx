import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function pad2(n: number) { return n < 10 ? `0${n}` : `${n}`; }

function LocalLiveTimerHero(props: HeroComponentProps & Record<string, any>) {
	const { rootRef,
		label = 'LAUNCHING IN', targetIso = '2026-12-31T23:59:59Z', expiredLabel = 'LIVE NOW', fallbackSeconds = 86400,
		showDays = true, showLabels = true,
		textColor = '#ffffff', labelColor = '#9aa1ad', digitSize = 120,
		headingFontFamily = 'JetBrains Mono', headingFontWeight = '700',
		transparentBackground = false, bgColor = '#0a0c14',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '700';
	useHeroReady(props);
	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] }); } catch { /* */ } }, [headingFontFamily]);

	const targetMs = React.useMemo(() => {
		if (String(targetIso).trim()) {
			const t = Date.parse(String(targetIso));
			if (!Number.isNaN(t)) return t;
		}
		return Date.now() + Math.max(60, fallbackSeconds) * 1000;
	}, [targetIso, fallbackSeconds]);

	const dRef = React.useRef<HTMLSpanElement | null>(null);
	const hRef = React.useRef<HTMLSpanElement | null>(null);
	const mRef = React.useRef<HTMLSpanElement | null>(null);
	const sRef = React.useRef<HTMLSpanElement | null>(null);
	const wrapRef = React.useRef<HTMLDivElement | null>(null);
	const acc = React.useRef(0);
	const lastSec = React.useRef(-1);

	const tick = React.useCallback(() => {
		const now = Date.now();
		let diff = Math.max(0, targetMs - now);
		const totalSec = Math.floor(diff / 1000);
		if (totalSec === lastSec.current) return;
		lastSec.current = totalSec;
		if (totalSec === 0) {
			if (wrapRef.current) wrapRef.current.dataset.state = 'expired';
			return;
		}
		if (wrapRef.current) wrapRef.current.dataset.state = 'live';
		let s = totalSec;
		const days = showDays ? Math.floor(s / 86400) : 0; s -= days * 86400;
		const hours = Math.floor(s / 3600); s -= hours * 3600;
		const mins = Math.floor(s / 60); s -= mins * 60;
		const secs = s;
		if (dRef.current) dRef.current.textContent = pad2(days);
		if (hRef.current) hRef.current.textContent = pad2(hours);
		if (mRef.current) mRef.current.textContent = pad2(mins);
		if (sRef.current) sRef.current.textContent = pad2(secs);
	}, [targetMs, showDays]);

	React.useEffect(() => { lastSec.current = -1; tick(); }, [tick]);

	useHeroAnimationFrame(rootRef, ({ delta }) => {
		acc.current += delta;
		if (acc.current >= 0.18) { acc.current = 0; tick(); }
	});

	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", monospace` : 'monospace';

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }} />
			<crazygl-content>
				<div ref={wrapRef} className="crazygl-llt-wrap" data-state="live">
					{String(label).trim() ? <div className="crazygl-llt-label" style={{ color: labelColor, fontFamily: ff, fontWeight: weight }}>{label}</div> : null}
					<div className="crazygl-llt-digits" style={{ fontFamily: ff, fontWeight: weight, color: textColor, fontSize: `${Math.max(28, digitSize)}px` }}>
						{showDays ? (
							<div className="crazygl-llt-cell">
								<span ref={dRef} className="crazygl-llt-num">00</span>
								{showLabels ? <span className="crazygl-llt-unit" style={{ color: labelColor }}>DAYS</span> : null}
							</div>
						) : null}
						{showDays ? <div className="crazygl-llt-sep">:</div> : null}
						<div className="crazygl-llt-cell">
							<span ref={hRef} className="crazygl-llt-num">00</span>
							{showLabels ? <span className="crazygl-llt-unit" style={{ color: labelColor }}>HRS</span> : null}
						</div>
						<div className="crazygl-llt-sep">:</div>
						<div className="crazygl-llt-cell">
							<span ref={mRef} className="crazygl-llt-num">00</span>
							{showLabels ? <span className="crazygl-llt-unit" style={{ color: labelColor }}>MIN</span> : null}
						</div>
						<div className="crazygl-llt-sep">:</div>
						<div className="crazygl-llt-cell">
							<span ref={sRef} className="crazygl-llt-num">00</span>
							{showLabels ? <span className="crazygl-llt-unit" style={{ color: labelColor }}>SEC</span> : null}
						</div>
					</div>
					<div className="crazygl-llt-expired" style={{ color: textColor, fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(28, digitSize)}px` }}>{expiredLabel}</div>
				</div>
			</crazygl-content>
		</>
	);
}

export default function LocalLiveTimer(props: any) { return <CrazyGLWrapper hero={LocalLiveTimerHero} metadata={metadata as any} {...props} />; }
export { metadata };
