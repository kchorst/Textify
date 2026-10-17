/* Textify 4.48.0 preview revision: isolated Comic Pop / Pop Art rendering.
   Existing renderers, routing, and Half-Tone are not modified. */
'use strict';
const TextifyPop = (() => {
  const clamp = (v, a=0, b=1) => Math.max(a,Math.min(b,v));
  const palettes = [
    [[255,222,62],[247,79,110],[32,169,216],[23,37,73]],
    [[255,121,164],[255,221,68],[58,204,183],[60,42,119]],
    [[73,214,222],[255,131,53],[240,83,152],[37,30,83]],
    [[252,222,86],[63,148,220],[244,88,104],[28,48,76]],
    [[220,146,231],[169,222,91],[245,133,74],[54,49,125]]
  ];
  function render(pixels,width,height,mode,cfg,commonContrast=1,negative=false) {
    const scale=Math.min(1,1200/Math.max(width,height));
    const w=Math.max(1,Math.round(width*scale)),h=Math.max(1,Math.round(height*scale));
    const source=document.createElement('canvas'); source.width=width;source.height=height;
    source.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels),width,height),0,0);
    const resized=document.createElement('canvas');resized.width=w;resized.height=h;
    const rawCtx=resized.getContext('2d',{willReadFrequently:true});rawCtx.drawImage(source,0,0,w,h);
    const raw=rawCtx.getImageData(0,0,w,h).data;
    // Gentle image-space blur removes photographic noise before color classification.
    const smooth=document.createElement('canvas');smooth.width=w;smooth.height=h;
    const sc=smooth.getContext('2d',{willReadFrequently:true});
    sc.filter=mode==='comic-pop'?'blur(2.4px)':'blur(1.0px)';
    sc.drawImage(resized,0,0);sc.filter='none';
    const data=sc.getImageData(0,0,w,h).data;
    const n=w*h,light=new Float32Array(n),edge=new Float32Array(n),darkForm=new Float32Array(n),rawLight=new Float32Array(n),broadLight=new Float32Array(n),localRelief=new Float32Array(n);
    let chromaSum=0;
    for(let i=0;i<n;i++){const p=i*4;chromaSum+=Math.max(raw[p],raw[p+1],raw[p+2])-Math.min(raw[p],raw[p+1],raw[p+2]);}
    const monochrome=chromaSum/n<19;
    for(let i=0;i<n;i++){
      const p=i*4;let v=(.299*data[p]+.587*data[p+1]+.114*data[p+2])/255;
      let rv=(.299*raw[p]+.587*raw[p+1]+.114*raw[p+2])/255;
      if(negative){v=1-v;rv=1-rv;}
      light[i]=clamp((v-.5)*commonContrast+.5);
      rawLight[i]=clamp((rv-.5)*commonContrast+.5);
    }
    // Broad-scale luminance variation protects shadow shapes (hair, fur,
    // folds) without restoring the busy photographic microtexture.
    // The surrounding blur also distinguishes real shadow forms from grain.
    const broad=document.createElement('canvas');broad.width=w;broad.height=h;
    const bc=broad.getContext('2d',{willReadFrequently:true});
    bc.filter='blur(7px)';bc.drawImage(resized,0,0);bc.filter='none';
    const broadPixels=bc.getImageData(0,0,w,h).data;
    for(let i=0;i<n;i++){
      const p=i*4;
      const broadL=(.299*broadPixels[p]+.587*broadPixels[p+1]+.114*broadPixels[p+2])/255;
      broadLight[i]=clamp((broadL-.5)*commonContrast+.5);
      darkForm[i]=clamp((light[i]-broadLight[i])*2.8,-.17,.17);
      localRelief[i]=clamp((light[i]-broadLight[i])*6.2,-1,1);
    }
    for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
      const i=y*w+x;
      const gx=-light[i-w-1]-2*light[i-1]-light[i+w-1]+light[i-w+1]+2*light[i+1]+light[i+w+1];
      const gy=-light[i-w-1]-2*light[i-w]-light[i-w+1]+light[i+w-1]+2*light[i+w]+light[i+w+1];
      edge[i]=Math.hypot(gx,gy);
    }
    const comic=mode==='comic-pop', grid=comic?1:Math.max(1,Math.min(3,cfg.grid||1));
    const canvas=document.createElement('canvas');canvas.width=w*grid;canvas.height=h*grid;
    const ctx=canvas.getContext('2d');const image=ctx.createImageData(w,h);
    for(let panel=0;panel<grid*grid;panel++){
      const palette=palettes[(grid===1 && Number.isInteger(cfg.selectedPanel) ? cfg.selectedPanel : panel)%palettes.length];
      const plates=comic?new Uint8Array(n):null;
      for(let i=0;i<n;i++){
        const p=i*4,l=light[i];let r,g,b;
        if(comic){
          // Restricted screen-print palette: paper, black, red, yellow,
          // blue, pale pink, and optional warm auburn accent. No RGB ramps.
          // Select inks from broadly smoothed tone and source chroma.
          const PAPER=[255,248,232], INK=[19,23,32], RED=[229,43,48],
                YELLOW=[247,220,36], BLUE=[36,85,188], PINK=[244,202,205],
                AUBURN=[160,58,43];
          const cR=data[p],cG=data[p+1],cB=data[p+2];
          const high=Math.max(cR,cG,cB),low=Math.min(cR,cG,cB);
          const chroma=high-low, saturation=high?chroma/high:0;
          // Restrained plate allocation. Neutral midtones become pink/paper
          // printable with ink dots, rather than being painted solid yellow
          // or scarlet purely because they are bright.
          let plate,plateId;
          if(monochrome || chroma<26){
            if(l<.20)plateId=1;         // ink
            else if(l<.36)plateId=4;    // blue shadow
            else if(l<.47)plateId=6;    // auburn transition
            else if(l<.63)plateId=5;    // pink midtone
            else if(l<.83)plateId=0;    // paper, printable midtone
            else if(l<.94)plateId=0;    // neutral highlights remain paper, never arbitrary yellow
            else plateId=0;
          } else {
            // Strong chroma is required for pure red/yellow plates. In
            // particular, naturally warm skin must not become solid red.
            const vividRed=cR>cG*1.62 && cR>cB*1.32 && saturation>.46;
            const vividYellow=cR>cB*1.65 && cG>cB*1.50 &&
                              cG>cR*.67 && saturation>.39;
            const vividBlue=cB>cR*1.20 && cB>cG*1.13 && saturation>.30;
            const brown=cR>cB*1.33 && cG>cB*1.10 &&
                        cR>cG*1.15 && l<.55;
            if(l<.17)plateId=1;
            else if(vividBlue)plateId=4;
            else if(vividRed)plateId=2;
            else if(vividYellow)plateId=3;
            else if(brown && l<.45)plateId=6;
            else if(l<.32)plateId=4;
            else if(l<.48)plateId=6;
            else if(l<.68)plateId=5;
            else plateId=0;
          }
          const PLATES=[PAPER,INK,RED,YELLOW,BLUE,PINK,AUBURN];
          plate=PLATES[plateId];
          // Color Simplification remains an active artistic control: fewer
          // tones at low values; default retains the complete core set.
          if(cfg.color<=3){
            if(plateId===5) plateId=0;
            if(plateId===6) plateId=2;
          } else if(cfg.color===4 && plateId===6){plateId=2;}
          // Preserve broad shadow boundaries without a noisy RGB gradient.
          if(l<.31 && darkForm[i]<-.07) plateId=1;
          // Recover internal structure inside very dark regions when the raw
          // image carries real local contrast. This keeps dark hair or objects
          // from collapsing into one mass while leaving truly flat blacks alone.
          if(plateId===1 && l<.30 && localRelief[i]>.18 && edge[i]<.34){
            const warmDark=cR>cB*1.10 && cR>cG*.95;
            plateId = warmDark ? 6 : 4;
          } else if(plateId===4 && l<.24 && localRelief[i]>.20 && cR>cB*1.12 && edge[i]<.30){
            plateId = 6;
          }
          plates[i]=plateId;
          [r,g,b]=PLATES[plateId];
          // Distinct bold contours: threshold smoothed Sobel magnitude.
          // Suppress weak image texture rather than letting it form fuzzy ink.
          const threshold=.16-(cfg.detail-50)*.00065;
          const ink=clamp((edge[i]-threshold)*4.4)*cfg.outline/100;
          const strength=clamp((ink-.08)*2.0) * (l<.30?.68:1);
          r=r*(1-strength)+14*strength;
          g=g*(1-strength)+24*strength;
          b=b*(1-strength)+44*strength;
        } else {
          const t=clamp((l-.5)*(1+(cfg.contrast-50)/145)+.5);
          const levels=Math.max(2,cfg.levels);
          // Tiny spatial threshold feather prevents excessive posterization speckles.
          const index=Math.min(levels-1,Math.floor(t*levels));
          const base=palette[Math.min(3,Math.floor((1-index/(levels-1))*3))];
          const saturation=cfg.intensity/100;
          const detail=cfg.popDetail/100;
          // Preserve vital face features without creating high-frequency black scratchwork.
          const sculpt=0.87+0.13*l;
          const contour=clamp((edge[i]-.19)*.70)*detail*.26;
          r=((data[p]*(1-saturation)+base[0]*saturation)*sculpt)*(1-contour);
          g=((data[p+1]*(1-saturation)+base[1]*saturation)*sculpt)*(1-contour);
          b=((data[p+2]*(1-saturation)+base[2]*saturation)*sculpt)*(1-contour);
          // Print texture is subtly luminance-biased, deterministic, and default-light.
          const x=i%w,y=(i/w)|0;
          const hash=Math.sin(x*127.1+y*311.7)*43758.5453;
          const noise=((hash-Math.floor(hash))-.5)*cfg.texture*.085;
          r+=noise;g+=noise;b+=noise;
        }
        image.data[p]=clamp(r,0,255);image.data[p+1]=clamp(g,0,255);
        image.data[p+2]=clamp(b,0,255);image.data[p+3]=255;
      }
      if(comic){
        // Remove single-pixel print-plate islands without softening the ink
        // contours. Read from the original plate array to avoid order bias.
        const refined=new Uint8Array(plates);
        const PLATES=[[255,248,232],[19,23,32],[229,43,48],
                      [247,220,36],[36,85,188],[244,202,205],[160,58,43]];
        for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
          const i=y*w+x,plate=plates[i];
          if(plate===1 || edge[i]>.095)continue;
          const counts=new Uint8Array(7);
          for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
            if(dx===0 && dy===0)continue;
            const neighbor=plates[(y+dy)*w+x+dx];
            if(neighbor!==1)counts[neighbor]++;
          }
          if(counts[plate]>1)continue;
          let preferred=plate,best=0;
          for(let k=0;k<counts.length;k++)if(k!==1 && counts[k]>best){
            preferred=k;best=counts[k];
          }
          if(preferred!==plate && best>=5)refined[i]=preferred;
        }
        for(let i=0;i<n;i++)if(refined[i]!==plates[i]){
          // Preserve foreground ink blended by the existing edge pass.
          const p=i*4,k=refined[i],c=PLATES[k];
          image.data[p]=c[0];image.data[p+1]=c[1];image.data[p+2]=c[2];
          plates[i]=k;
        }
      }
      const tile=document.createElement('canvas');tile.width=w;tile.height=h;
      tile.getContext('2d').putImageData(image,0,0);
      const ox=(panel%grid)*w,oy=((panel/grid)|0)*h;ctx.drawImage(tile,ox,oy);
      if(comic){
        // Ben-Day optical mixing: plate-specific inks and dots, not one
        // universal screen. A regular printing lattice is clipped inside
        // stable color regions; clean paper and dark ink can remain bare.
        const spacing=Math.max(6,cfg.spacing*scale),size=Math.min(cfg.dot*scale,spacing*.80);
        for(let y=spacing*.5;y<h;y+=spacing)for(let x=spacing*.5;x<w;x+=spacing){
          const ix=Math.min(w-1,x|0),iy=Math.min(h-1,y|0),i=iy*w+ix,l=light[i];
          const plate=plates[i];
          if(plate===1 || plate===2 || plate===4 || plate===6 || edge[i]>.115)continue;
          // Print skin-like regions using red on pale paper/pink; yellow
          // retains a blue ink accent. Backgrounds with no tonal shift can
          // stay unprinted.
          const localShade=clamp((.92-l)/.52 + (plate===5?.10:0) + Math.max(0,-darkForm[i])*.26);
          if(localShade<.08)continue;
          const reach=Math.max(2,(spacing*.38)|0);
          const rx=Math.min(w-1,ix+reach),lx=Math.max(0,ix-reach);
          const by=Math.min(h-1,iy+reach),ty=Math.max(0,iy-reach);
          if(plates[iy*w+rx]!==plate || plates[iy*w+lx]!==plate ||
             plates[by*w+ix]!==plate || plates[ty*w+ix]!==plate)continue;
          // Quantized dot sizes read more like printed Ben-Day shading:
          // no dots in the brightest highlights, then small/medium/large
          // dots as the local tone darkens.
          let band=0;
          if(localShade>.84) band=5;
          else if(localShade>.66) band=4;
          else if(localShade>.46) band=3;
          else if(localShade>.26) band=2;
          else if(localShade>.12) band=1;
          if(!band)continue;
          const maxR=Math.min(size*.72,spacing*.46);
          const radius=maxR*[0,.20,.34,.50,.68,.86][band];
          if(radius<.45)continue;
          ctx.fillStyle=plate===3?'#183b7c':'#c8273b';
          ctx.beginPath();ctx.arc(ox+x,oy+y,radius,0,Math.PI*2);ctx.fill();
        }

      }
    }
    return canvas;
  }
  return Object.freeze({render});
})();
