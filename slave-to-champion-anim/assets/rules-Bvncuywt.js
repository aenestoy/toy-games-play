import{$i as e,$n as t,$t as n,Ai as r,An as i,Bi as a,Bn as o,Bt as s,Cn as c,Di as l,Dn as u,Ei as d,En as f,Ft as p,Gi as m,Gn as h,Gt as g,H as _,Hi as v,Hn as y,Ht as b,In as x,It as S,Ji as C,Jn as w,Ki as T,Kn as E,Li as D,Ln as O,Mi as k,Mn as A,Ni as j,Nn as ee,Nt as M,Oi as N,On as te,Or as P,Ot as ne,Pi as re,Pn as ie,Pt as ae,Qi as oe,Qn as F,Qt as I,Ri as se,Rn as ce,Rt as le,S as ue,Sn as de,Sr as fe,Ti as pe,Un as me,Ut as he,V as ge,Vn as _e,Vt as ve,Wi as ye,Wn as be,Wt as xe,Xi as Se,Xn as Ce,Yi as L,Yn as we,Zi as Te,Zn as Ee,Zt as De,_ as Oe,_n as ke,_r as Ae,_t as je,aa as Me,ai as Ne,an as R,ar as Pe,at as Fe,bi as Ie,bn as Le,br as z,ca as Re,ci as B,cn as ze,cr as Be,ct as Ve,da as He,di as Ue,dn as We,dr as Ge,ea as Ke,en as qe,er as Je,fi as Ye,fr as Xe,ft as Ze,gn as Qe,gr as $e,hn as et,hr as tt,ia as nt,in as rt,ji as it,jn as at,ki as ot,kr as st,kt as V,la as ct,ln as lt,lr as ut,mn as dt,mr as ft,n as pt,na as mt,nn as ht,nr as gt,o as _t,oa as vt,oi as yt,on as bt,or as xt,p as St,pn as Ct,pr as wt,q as Tt,qi as Et,qn as Dt,qt as Ot,r as kt,ra as At,rn as jt,rr as Mt,sa as Nt,si as Pt,sn as Ft,sr as It,st as Lt,ta as Rt,tn as zt,tr as Bt,ua as Vt,ui as Ht,un as Ut,ur as Wt,vi as Gt,vn as Kt,vr as qt,wr as Jt,xi as Yt,xr as H,xt as Xt,y as Zt,yi as Qt,yr as $t,zi as en,zn as tn,zt as nn}from"./tepki-CPWhQBc9.js";function rn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function an(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},W={common:{diffuse:{value:new I(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F}},envmap:{envMap:{value:null},envMapRotation:{value:new F},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F},normalScale:{value:new C(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new I(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new I(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0},uvTransform:{value:new F}},sprite:{diffuse:{value:new I(16777215)},opacity:{value:1},center:{value:new C(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}}},on={basic:{uniforms:Re([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:Re([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new I(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:Re([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new I(0)},specular:{value:new I(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:Re([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new I(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:Re([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new I(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:Re([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:Re([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:Re([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:Re([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:Re([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:Re([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new F},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:Re([W.common,W.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:Re([W.lights,W.fog,{color:{value:new I(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};on.physical={uniforms:Re([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F},clearcoatNormalScale:{value:new C(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F},sheen:{value:0},sheenColor:{value:new I(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F},transmissionSamplerSize:{value:new C},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F},attenuationDistance:{value:0},attenuationColor:{value:new I(0)},specularColor:{value:new I(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F},anisotropyVector:{value:new C},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var sn={r:0,b:0,g:0},cn=new t,ln=new F;ln.set(-1,0,0,0,1,0,0,0,1);function un(e,t,r,i,a,o){let s=new I(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,r){let a=m(r);a&&(a.isCubeTexture||a.mapping===306)?(u===void 0&&(u=new Je(new he(1,1,1),new Yt({name:`BackgroundCubeMaterial`,uniforms:Rt(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cn.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ln),u.material.toneMapped=n.getTransfer(a.colorSpace)!==Qt,(d!==a||f!==a.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new Je(new $e(2,2),new Yt({name:`BackgroundMaterial`,uniforms:Rt(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,l.material.toneMapped=n.getTransfer(a.colorSpace)!==Qt,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(sn,vt(e)),r.buffers.color.setClear(sn.r,sn.g,sn.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function dn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function fn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function pn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Vt(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&Vt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function mn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new tt,s=new F,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hn=4,gn=6,_n=20,vn=256,yn=new wt,bn=new I,xn=null,Sn=0,Cn=0,wn=!1,Tn=new L,En=new L,Dn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tn}=i;xn=this._renderer.getRenderTarget(),Sn=this._renderer.getActiveCubeFace(),Cn=this._renderer.getActiveMipmapLevel(),wn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(xn,Sn,Cn),this._renderer.xr.enabled=wn,e.scissorTest=!1,An(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xn=this._renderer.getRenderTarget(),Sn=this._renderer.getActiveCubeFace(),Cn=this._renderer.getActiveMipmapLevel(),wn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_e,minFilter:_e,generateMipmaps:!1,type:c,format:P,colorSpace:be,depthBuffer:!1},r=kn(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kn(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=On(r)),this._blurMaterial=Mn(r,e,t),this._ggxMaterial=jn(r,e,t)}return r}_compileMaterial(e){let t=new Je(new g,e);this._renderer.compile(t,yn)}_sceneToCubeUV(e,t,n,r,i){let a=new ft(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(bn),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Je(new he,new Bt({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(bn),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;An(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;An(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,yn)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-hn?n-d+hn:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,An(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,yn),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,An(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,yn)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];An(t,3*l*(r>this._lodMax-hn?r-this._lodMax+hn:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,yn)}};function On(e){let t=[],n=[],r=e,i=e-hn+1+gn;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?En.set(1,r,n):e===1?En.set(-n,1,-r):e===2?En.set(-n,r,1):e===3?En.set(-1,r,-n):e===4?En.set(-n,-1,r):En.set(n,r,-1),En.toArray(l,(e*6+t)*3)}}let u=new g;u.setAttribute(`position`,new xe(c,3)),u.setAttribute(`outputDirection`,new xe(l,3)),n.push(new Je(u,null)),r>hn&&r--}return{lodMeshes:n,sizeLods:t}}function kn(t,n,r){let i=new e(t,n,r);return i.texture.mapping=306,i.texture.name=`PMREM.cubeUv`,i.scissorTest=!0,i}function An(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function jn(e,t,n){return new Yt({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Mn(e,t,n){return new Yt({name:`SphericalGaussianBlur`,defines:{SAMPLES:_n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Fn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Nn(){return new Yt({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Fn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Pn(){return new Yt({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fn(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var In=class extends e{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new jt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new he(5,5,5),i=new Yt({name:`CubemapFromEquirect`,uniforms:Rt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Je(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_e),new zt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Ln(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new In(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Dn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Dn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Rn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&He(`WebGLRenderer: `+e+` extension not supported.`),t}}}function zn(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?se:D)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Bn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Vn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:nt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Hn(e,t,n){let r=new WeakMap,i=new Se;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new bt(h,p,m,u);g.type=Kt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new C(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Un(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Wn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Gn(t,r,i,a,o,s){let l=new e(r,i,{type:t,depthBuffer:o,stencilBuffer:s,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,d=null,f=new g;f.setAttribute(`position`,new ke([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new ke([0,2,0,0,2,0],2));let p=new Pt({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new Je(f,p),h=new wt(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,S=[],C=!1;this.setSize=function(e,t){l.setSize(e,t),u!==null&&u.setSize(e,t),d!==null&&d.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(t){S=t,C=S.length>0&&S[0].isRenderPass===!0;let n=l.width,r=l.height;S.length>0&&u===null&&(u=new e(n,r,{type:c,depthBuffer:!1,stencilBuffer:!1}),d=new e(n,r,{type:c,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<S.length;e++){let t=S[e];t.setSize&&t.setSize(n,r)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(l.width!==e||l.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(l),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e,t){e.toneMapping=b,y=!0;let r=l,i=u;for(let n=0;n<S.length;n++){let a=S[n];a.enabled!==!1&&(a.render(e,i,r,t),a.needsSwap!==!1&&(r=i,i=i===u?d:u))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,p.defines={},n.getTransfer(_)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=Wn[v];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(m,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}var Kn=new k,qn=new Ut(1,1),Jn=new bt,Yn=new R,Xn=new jt,Zn=[],Qn=[],$n=new Float32Array(16),er=new Float32Array(9),tr=new Float32Array(4);function nr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Zn[i];if(a===void 0&&(a=new Float32Array(i),Zn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ir(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ar(e,t){let n=Qn[t];n===void 0&&(n=new Int32Array(t),Qn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function or(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rr(n,t))return;e.uniform2fv(this.addr,t),ir(n,t)}}function cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rr(n,t))return;e.uniform3fv(this.addr,t),ir(n,t)}}function lr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rr(n,t))return;e.uniform4fv(this.addr,t),ir(n,t)}}function ur(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ir(n,t)}else{if(rr(n,r))return;tr.set(r),e.uniformMatrix2fv(this.addr,!1,tr),ir(n,r)}}function dr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ir(n,t)}else{if(rr(n,r))return;er.set(r),e.uniformMatrix3fv(this.addr,!1,er),ir(n,r)}}function fr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ir(n,t)}else{if(rr(n,r))return;$n.set(r),e.uniformMatrix4fv(this.addr,!1,$n),ir(n,r)}}function pr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rr(n,t))return;e.uniform2iv(this.addr,t),ir(n,t)}}function hr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rr(n,t))return;e.uniform3iv(this.addr,t),ir(n,t)}}function gr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rr(n,t))return;e.uniform4iv(this.addr,t),ir(n,t)}}function _r(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rr(n,t))return;e.uniform2uiv(this.addr,t),ir(n,t)}}function yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rr(n,t))return;e.uniform3uiv(this.addr,t),ir(n,t)}}function br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rr(n,t))return;e.uniform4uiv(this.addr,t),ir(n,t)}}function xr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(qn.compareFunction=n.isReversedDepthBuffer()?518:515,a=qn):a=Kn,n.setTexture2D(t||a,i)}function Sr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Yn,i)}function Cr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Xn,i)}function wr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Jn,i)}function Tr(e){switch(e){case 5126:return or;case 35664:return sr;case 35665:return cr;case 35666:return lr;case 35674:return ur;case 35675:return dr;case 35676:return fr;case 5124:case 35670:return pr;case 35667:case 35671:return mr;case 35668:case 35672:return hr;case 35669:case 35673:return gr;case 5125:return _r;case 36294:return vr;case 36295:return yr;case 36296:return br;case 35678:case 36198:case 36298:case 36306:case 35682:return xr;case 35679:case 36299:case 36307:return Sr;case 35680:case 36300:case 36308:case 36293:return Cr;case 36289:case 36303:case 36311:case 36292:return wr}}function Er(e,t){e.uniform1fv(this.addr,t)}function Dr(e,t){let n=nr(t,this.size,2);e.uniform2fv(this.addr,n)}function Or(e,t){let n=nr(t,this.size,3);e.uniform3fv(this.addr,n)}function kr(e,t){let n=nr(t,this.size,4);e.uniform4fv(this.addr,n)}function Ar(e,t){let n=nr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function jr(e,t){let n=nr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Mr(e,t){let n=nr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Nr(e,t){e.uniform1iv(this.addr,t)}function Pr(e,t){e.uniform2iv(this.addr,t)}function Fr(e,t){e.uniform3iv(this.addr,t)}function Ir(e,t){e.uniform4iv(this.addr,t)}function Lr(e,t){e.uniform1uiv(this.addr,t)}function Rr(e,t){e.uniform2uiv(this.addr,t)}function zr(e,t){e.uniform3uiv(this.addr,t)}function Br(e,t){e.uniform4uiv(this.addr,t)}function Vr(e,t,n){let r=this.cache,i=t.length,a=ar(n,i);rr(r,a)||(e.uniform1iv(this.addr,a),ir(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?qn:Kn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Hr(e,t,n){let r=this.cache,i=t.length,a=ar(n,i);rr(r,a)||(e.uniform1iv(this.addr,a),ir(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Yn,a[e])}function Ur(e,t,n){let r=this.cache,i=t.length,a=ar(n,i);rr(r,a)||(e.uniform1iv(this.addr,a),ir(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Xn,a[e])}function Wr(e,t,n){let r=this.cache,i=t.length,a=ar(n,i);rr(r,a)||(e.uniform1iv(this.addr,a),ir(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Jn,a[e])}function Gr(e){switch(e){case 5126:return Er;case 35664:return Dr;case 35665:return Or;case 35666:return kr;case 35674:return Ar;case 35675:return jr;case 35676:return Mr;case 5124:case 35670:return Nr;case 35667:case 35671:return Pr;case 35668:case 35672:return Fr;case 35669:case 35673:return Ir;case 5125:return Lr;case 36294:return Rr;case 36295:return zr;case 36296:return Br;case 35678:case 36198:case 36298:case 36306:case 35682:return Vr;case 35679:case 36299:case 36307:return Hr;case 35680:case 36300:case 36308:case 36293:return Ur;case 36289:case 36303:case 36311:case 36292:return Wr}}var Kr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tr(t.type)}},qr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gr(t.type)}},Jr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Yr=/(\w+)(\])?(\[|\.)?/g;function Xr(e,t){e.seq.push(t),e.map[t.id]=t}function Zr(e,t,n){let r=e.name,i=r.length;for(Yr.lastIndex=0;;){let a=Yr.exec(r),o=Yr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Xr(n,l===void 0?new Kr(s,e,t):new qr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Jr(s),Xr(n,e)),n=e}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Zr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function $r(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ei=37297,ti=0;function ni(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ri=new F;function ii(e){n._getMatrix(ri,n.workingColorSpace,e);let t=`mat3( ${ri.elements.map(e=>e.toFixed(4))} )`;switch(n.getTransfer(e)){case h:return[t,`LinearTransferOETF`];case Qt:return[t,`sRGBTransferOETF`];default:return Vt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ai(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ni(e.getShaderSource(t),r)}return i}function oi(e,t){let n=ii(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var si={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ci(e,t){let n=si[t];return n===void 0?(Vt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var li=new L;function ui(){return n.getLuminanceCoefficients(li),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${li.x.toFixed(4)}, ${li.y.toFixed(4)}, ${li.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function di(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(mi).join(`
`)}function fi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function pi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function mi(e){return e!==``}function hi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _i=/^[ \t]*#include +<([\w\d./]+)>/gm;function vi(e){return e.replace(_i,bi)}var yi=new Map;function bi(e,t){let n=U[t];if(n===void 0){let e=yi.get(t);if(e!==void 0)n=U[e],Vt(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return vi(n)}var xi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Si(e){return e.replace(xi,Ci)}function Ci(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wi(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ti={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ei(e){return Ti[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Di={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Oi(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Di[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var ki={302:`ENVMAP_MODE_REFRACTION`};function Ai(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ki[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ji={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Mi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ji[e.combine]||`ENVMAP_BLENDING_NONE`}function Ni(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Pi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ei(n),l=Oi(n),u=Ai(n),d=Mi(n),f=Ni(n),p=di(n),m=fi(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(mi).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(mi).join(`
`),_.length>0&&(_+=`
`)):(g=[wi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(mi).join(`
`),_=[wi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:ci(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,oi(`linearToOutputTexel`,n.outputColorSpace),ui(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(mi).join(`
`)),o=vi(o),o=hi(o,n),o=gi(o,n),s=vi(s),s=hi(s,n),s=gi(s,n),o=Si(o),s=Si(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=$r(i,i.VERTEX_SHADER,y),S=$r(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=ai(i,x,`vertex`),n=ai(i,S,`fragment`);nt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Vt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Qr(i,h),T=pi(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,ei)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ti++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Fi=0,Ii=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Li(e),t.set(e,n)),n}},Li=class{constructor(e){this.id=Fi++,this.code=e,this.usedTimes=0}};function Ri(e){return e===1030||e===37490||e===36285}function zi(e,t,r,i,a,o){let s=new x,c=new Ii,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,d,g,_){let v=d.fog,y=g.geometry,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,x=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,S=t.get(a.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&Vt(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0;y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3);let O,k,A,j;if(w){let e=on[w];O=e.vertexShader,k=e.fragmentShader}else{O=a.vertexShader,k=a.fragmentShader;let e=c.getVertexShaderStage(a),t=c.getFragmentShaderStage(a);c.update(a,e,t),A=e.id,j=t.id}let ee=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=g.isInstancedMesh===!0,te=g.isBatchedMesh===!0,P=!!a.map,ne=!!a.matcap,re=!!S,ie=!!a.aoMap,ae=!!a.lightMap,oe=!!a.bumpMap&&a.wireframe===!1,F=!!a.normalMap,I=!!a.displacementMap,se=!!a.emissiveMap,ce=!!a.metalnessMap,le=!!a.roughnessMap,ue=a.anisotropy>0,de=a.clearcoat>0,fe=a.dispersion>0,pe=a.retroreflectivity>0,me=a.iridescence>0,he=a.sheen>0,ge=a.transmission>0,_e=ue&&!!a.anisotropyMap,ve=de&&!!a.clearcoatMap,ye=de&&!!a.clearcoatNormalMap,be=de&&!!a.clearcoatRoughnessMap,xe=me&&!!a.iridescenceMap,Se=me&&!!a.iridescenceThicknessMap,Ce=he&&!!a.sheenColorMap,L=he&&!!a.sheenRoughnessMap,we=!!a.specularMap,Te=!!a.specularColorMap,Ee=!!a.specularIntensityMap,De=ge&&!!a.transmissionMap,Oe=ge&&!!a.thicknessMap,ke=!!a.gradientMap,Ae=!!a.alphaMap,je=a.alphaTest>0,Me=!!a.alphaHash,Ne=!!a.extensions,R=0;a.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(R=e.toneMapping);let Pe={shaderID:w,shaderType:a.type,shaderName:a.name,vertexShader:O,fragmentShader:k,defines:a.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:te,batchingColor:te&&g._colorsTexture!==null,instancing:N,instancingColor:N&&g.instanceColor!==null,instancingMorph:N&&g.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:n.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:P,matcap:ne,envMap:re,envMapMode:re&&S.mapping,envMapCubeUVHeight:C,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:I,emissiveMap:se,normalMapObjectSpace:F&&a.normalMapType===1,normalMapTangentSpace:F&&a.normalMapType===0,packedNormalMap:F&&a.normalMapType===0&&Ri(a.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:_e,clearcoat:de,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:L,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:ge,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:a.combine,mapUv:P&&h(a.map.channel),aoMapUv:ie&&h(a.aoMap.channel),lightMapUv:ae&&h(a.lightMap.channel),bumpMapUv:oe&&h(a.bumpMap.channel),normalMapUv:F&&h(a.normalMap.channel),displacementMapUv:I&&h(a.displacementMap.channel),emissiveMapUv:se&&h(a.emissiveMap.channel),metalnessMapUv:ce&&h(a.metalnessMap.channel),roughnessMapUv:le&&h(a.roughnessMap.channel),anisotropyMapUv:_e&&h(a.anisotropyMap.channel),clearcoatMapUv:ve&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:ye&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:L&&h(a.sheenRoughnessMap.channel),specularMapUv:we&&h(a.specularMap.channel),specularColorMapUv:Te&&h(a.specularColorMap.channel),specularIntensityMapUv:Ee&&h(a.specularIntensityMap.channel),transmissionMapUv:De&&h(a.transmissionMap.channel),thicknessMapUv:Oe&&h(a.thicknessMap.channel),alphaMapUv:Ae&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(F||ue),vertexNormals:!!y.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!y.attributes.uv&&(P||Ae),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||y.attributes.normal===void 0&&F===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:_.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:P&&a.map.isVideoTexture===!0&&n.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&a.emissiveMap.isVideoTexture===!0&&n.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ne&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&a.extensions.multiDraw===!0||te)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=on[t];n=en.clone(e.uniforms)}else n=e.uniforms;return n}function S(t,n){let r=d.get(n);return r===void 0?(r=new Pi(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function C(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function w(e){c.remove(e)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:S,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:T}}function Bi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Vi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Hi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ui(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Vi),r.length>1&&r.sort(t||Hi),i.length>1&&i.sort(t||Hi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Wi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ui,e.set(t,[i])):n>=r.length?(i=new Ui,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Gi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new I};break;case`SpotLight`:n={position:new L,direction:new L,color:new I,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new I,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new I,groundColor:new I};break;case`RectAreaLight`:n={color:new I,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function Ki(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var qi=0;function Ji(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Yi(e){let n=new Gi,r=Ki(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new L);let a=new L,o=new t,s=new t;function c(t){let a=0,o=0,s=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;t.sort(Ji);for(let e=0,S=t.length;e<S;e++){let S=t[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=n.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=r.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),i.sunShadow[l]=t,i.sunShadowMap[l]=E;let n=e.getViewportCount();for(let t=0;t<n;t++)i.sunShadowMatrix[u+t]=e.getMatrix(t),i.sunShadowCascade[u+t]=e._cascadeData[t];u+=n,l++}i.sun[c]=e,c++}else if(S.isDirectionalLight){let e=n.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=r.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,i.directionalShadow[d]=t,i.directionalShadowMap[d]=E,i.directionalShadowMatrix[d]=S.shadow.matrix,g++}i.directional[d]=e,d++}else if(S.isSpotLight){let e=n.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,i.spot[p]=e;let t=S.shadow;if(S.map&&(i.spotLightMap[y]=S.map,y++,t.updateMatrices(S),S.castShadow&&b++),i.spotLightMatrix[p]=t.matrix,S.castShadow){let e=r.get(S);e.shadowIntensity=t.intensity,e.shadowBias=t.bias,e.shadowNormalBias=t.normalBias,e.shadowRadius=t.radius,e.shadowMapSize=t.mapSize,i.spotShadow[p]=e,i.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=n.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=e,m++}else if(S.isPointLight){let e=n.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=r.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,i.pointShadow[f]=t,i.pointShadowMap[f]=E,i.pointShadowMatrix[f]=S.shadow.matrix,_++}i.point[f]=e,f++}else if(S.isHemisphereLight){let e=n.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),i.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=W.LTC_FLOAT_1,i.rectAreaLTC2=W.LTC_FLOAT_2):(i.rectAreaLTC1=W.LTC_HALF_1,i.rectAreaLTC2=W.LTC_HALF_2)),i.ambient[0]=a,i.ambient[1]=o,i.ambient[2]=s;let S=i.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(i.sun.length=c,i.directional.length=d,i.spot.length=p,i.rectArea.length=m,i.point.length=f,i.hemi.length=h,i.sunShadow.length=l,i.sunShadowMap.length=l,i.sunShadowMatrix.length=u,i.sunShadowCascade.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.directionalShadowMatrix.length=g,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,i.version=qi++)}function l(e,t){let n=0,r=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=i.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=i.directional[r];e.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(f),r++}else if(p.isSpotLight){let e=i.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=i.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),s.identity(),o.copy(p.matrixWorld),o.premultiply(f),s.extractRotation(o),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),u++}else if(p.isPointLight){let e=i.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=i.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:c,setupView:l,state:i}}function Xi(e){let t=new Yi(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Zi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Xi(e),t.set(n,[a])):r>=i.length?(a=new Xi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$i=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ea=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],ta=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],na=new t,ra=new L,ia=new L;function aa(t,n,r){let i=new Le,a=new C,o=new C,s=new Se,l=new gt,u=new Mt,d={},f=r.maxTextureSize,p={0:1,1:0,2:2},m=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new C},radius:{value:4}},vertexShader:Qi,fragmentShader:$i}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let _=new g;_.setAttribute(`position`,new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(_,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(n,r,l){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||n.length===0)return;this.type===2&&(Vt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=b!==this.type;h&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=n.length;u<d;u++){let d=n[u],p=d.shadow;if(p===void 0){Vt(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let g=p.getFrameExtents();a.multiply(g),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/g.x),a.x=o.x*g.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/g.y),a.y=o.y*g.y,p.mapSize.y=o.y));let _=t.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Vt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new e(a.x,a.y,{format:Ne,type:c,minFilter:_e,magFilter:_e,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ut(a.x,a.y,Kt),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=ze,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=Be,p.map.depthTexture.magFilter=Be}else d.isPointLight?(p.map=new In(a.x),p.map.depthTexture=new ht(a.x,ye)):(p.map=new e(a.x,a.y),p.map.depthTexture=new Ut(a.x,a.y,ye)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=ze,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=_e,p.map.depthTexture.magFilter=_e):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=Be,p.map.depthTexture.magFilter=Be);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let e=0;e<v;e++){let n=p.getCamera(e);if(d.isPointLight){let t=p.camera,n=p.matrix,r=d.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),ra.setFromMatrixPosition(d.matrixWorld),t.position.copy(ra),ia.copy(t.position),ia.add(ea[e]),t.up.copy(ta[e]),t.lookAt(ia),t.updateMatrixWorld(),n.makeTranslation(-ra.x,-ra.y,-ra.z),na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),p._frustum.setFromProjectionMatrix(na,t.coordinateSystem,t.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)t.setRenderTarget(p.map,e),t.clear();else{e===0&&(t.setRenderTarget(p.map),t.clear());let n=p.getViewport(e);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}i=p.getFrustum(e),w(r,l,n,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&x(p,l),p.needsUpdate=!1}b=this.type,y.needsUpdate=!1,t.setRenderTarget(u,d,p)};function x(r,i){let o=n.update(v);m.defines.VSM_SAMPLES!==r.blurSamples&&(m.defines.VSM_SAMPLES=r.blurSamples,h.defines.VSM_SAMPLES=r.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),r.mapPass===null?r.mapPass=new e(a.x,a.y,{format:Ne,type:c}):(r.mapPass.width!==r.map.width||r.mapPass.height!==r.map.height)&&r.mapPass.setSize(r.map.width,r.map.height),m.uniforms.shadow_pass.value=r.map.depthTexture,m.uniforms.resolution.value.set(r.map.width,r.map.height),m.uniforms.radius.value=r.radius,t.setRenderTarget(r.mapPass),t.clear(),t.renderBufferDirect(i,null,o,m,v,null),h.uniforms.shadow_pass.value=r.mapPass.texture,h.uniforms.resolution.value.set(r.map.width,r.map.height),h.uniforms.radius.value=r.radius,t.setRenderTarget(r.map),t.clear(),t.renderBufferDirect(i,null,o,h,v,null)}function S(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function w(e,r,a,o,s){if(e.visible===!1)return;if(e.layers.test(r.layers)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&s===3)&&(!e.frustumCulled||e.intersectsFrustum(i))){e.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,e.matrixWorld);let i=n.update(e),c=e.material;if(Array.isArray(c)){let n=i.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=c[u.materialIndex];if(d&&d.visible){let n=S(e,d,o,s);e.onBeforeShadow(t,e,r,a,i,n,u),t.renderBufferDirect(a,null,i,n,e,u),e.onAfterShadow(t,e,r,a,i,n,u)}}}else if(c.visible){let n=S(e,c,o,s);e.onBeforeShadow(t,e,r,a,i,n,null),t.renderBufferDirect(a,null,i,n,e,null),e.onAfterShadow(t,e,r,a,i,n,null)}}let c=e.children;for(let e=0,t=c.length;e<t;e++)w(c[e],r,a,o,s)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function oa(e,t){function n(){let t=!1,n=new Se,r=null,i=new Se(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ye[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new I(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Se().fromArray(re),oe=new Se().fromArray(ie);function F(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),ce(e.CULL_FACE),he(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(le(e.BLEND),g=!1);return}if(g===!1&&(ce(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:nt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:nt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:nt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:nt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(M&&e.lineWidth(t),k=t)}function be(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),P!==t&&(e.activeTexture(t),P=t)}function L(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+ee-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function we(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function R(){try{e.texImage3D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Le(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function z(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Re(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function B(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new I(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Ce,bindTexture:L,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:R,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:z,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:Le,reset:B}}function sa(e,t,r,i,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new C,d=new WeakMap,f=new Set,p,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):At(`canvas`)}function v(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=_(n,a));let o=t?_(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Vt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Vt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(r,i,a,o,s,c=!1){if(r!==null){if(e[r]!==void 0)return e[r];Vt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+r+`'`)}let l;o&&(l=t.get(`EXT_texture_norm16`),l||Vt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=i;if(i===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),i===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),i===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),i===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),i===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),i===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),i===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),i===e.RGBA){let t=c?h:n.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Vt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),k(t),t.isVideoTexture&&d.delete(t),t.isHTMLTexture&&f.delete(t)}function O(e){let t=e.target;t.removeEventListener(`dispose`,O),j(t)}function k(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=m.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&A(e),Object.keys(r).length===0&&m.delete(n)}i.remove(e)}function A(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=m.get(r);delete a[n.__cacheKey],s.memory.textures--}function j(t){let n=i.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),i.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=i.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(r[t])}i.remove(t)}let ee=0;function M(){ee=0}function N(){return ee}function te(e){ee=e}function P(){let e=ee;return e>=a.maxTextures&&Vt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),ee+=1,e}function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,n){let a=i.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Vt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Vt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,n);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+n)}function ie(t,n){let a=i.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){fe(a,t,n);return}t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+n)}function ae(t,n){let a=i.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){fe(a,t,n);return}r.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+n)}function oe(t,n){let a=i.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){pe(a,t,n);return}r.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+n)}let F={[Ue]:e.REPEAT,[De]:e.CLAMP_TO_EDGE,[It]:e.MIRRORED_REPEAT},I={[Be]:e.NEAREST,[Wt]:e.NEAREST_MIPMAP_NEAREST,[ut]:e.NEAREST_MIPMAP_LINEAR,[_e]:e.LINEAR,[me]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&Vt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,F[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,I[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,I[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=ne(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&A(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=ue(r.start,n.width,4),c=ue(t.start,n.width,4);r.start<=i+1&&a===c&&ue(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=le(t,s),d=s.source;r.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let p=i.get(d);if(d.version!==p.__version||u===!0){if(r.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=n.getPrimaries(n.workingColorSpace),i=s.colorSpace===``?null:n.getPrimaries(s.colorSpace),a=s.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=v(s.image,!1,a.maxTextureSize);t=ke(s,t);let i=o.convert(s.format,s.colorSpace),m=o.convert(s.type),h=w(s.internalFormat,i,m,s.normalized,s.colorSpace,s.isVideoTexture);ce(l,s);let g,_=s.mipmaps,y=s.isVideoTexture!==!0,S=p.__version===void 0||u===!0,C=d.dataReady,D=E(s,t);if(s.isDepthTexture)h=T(s.format===lt,s.type),S&&(y?r.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):r.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,m,null));else if(s.isDataTexture){if(_.length>0){y&&S&&r.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,n=_.length;t<n;t++)g=_[t],y?C&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,m,g.data):r.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,m,g.data);s.generateMipmaps=!1}else y?(S&&r.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height),C&&de(s,t,i,m)):r.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,m,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){y&&S&&r.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,t.depth);for(let n=0,a=_.length;n<a;n++)if(g=_[n],s.format!==1023){if(i!==null){if(y){if(C){if(s.layerUpdates.size>0){let t=Me(g.width,g.height,s.format,s.type);for(let a of s.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,n,0,0,a,g.width,g.height,1,i,o)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,n,0,0,0,g.width,g.height,t.depth,i,g.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,n,h,g.width,g.height,t.depth,0,g.data,0,0)}else Vt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?C&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,n,0,0,0,g.width,g.height,t.depth,i,m,g.data):r.texImage3D(e.TEXTURE_2D_ARRAY,n,h,g.width,g.height,t.depth,0,i,m,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{y&&S&&r.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,n=_.length;t<n;t++)g=_[t],s.format===1023?y?C&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,m,g.data):r.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,m,g.data):i===null?Vt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?C&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,g.data):r.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(y){if(S&&r.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,t.width,t.height,t.depth),C){if(s.layerUpdates.size>0){let n=Me(t.width,t.height,s.format,s.type);for(let a of s.layerUpdates){let o=t.data.subarray(a*n/t.data.BYTES_PER_ELEMENT,(a+1)*n/t.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,i,m,o)}s.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,i,m,t.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,i,m,t.data)}else if(s.isData3DTexture)y?(S&&r.texStorage3D(e.TEXTURE_3D,D,h,t.width,t.height,t.depth),C&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,i,m,t.data)):r.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,i,m,t.data);else if(s.isFramebufferTexture){if(S){if(y)r.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height);else{let n=t.width,a=t.height;for(let t=0;t<D;t++)r.texImage2D(e.TEXTURE_2D,t,h,n,a,0,i,m,null),n>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(y&&S){let t=Ae(_[0]);r.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,n=_.length;t<n;t++)g=_[t],y?C&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,i,m,g):r.texImage2D(e.TEXTURE_2D,t,h,i,m,g);s.generateMipmaps=!1}else if(y){if(S){let n=Ae(t);r.texStorage2D(e.TEXTURE_2D,D,h,n.width,n.height)}C&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,i,m,t)}else r.texImage2D(e.TEXTURE_2D,0,h,i,m,t);b(s)&&x(l),p.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function pe(t,s,c){if(s.image.length!==6)return;let l=le(t,s),u=s.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=i.get(u);if(u.version!==d.__version||l===!0){r.activeTexture(e.TEXTURE0+c);let t=n.getPrimaries(n.workingColorSpace),i=s.colorSpace===``?null:n.getPrimaries(s.colorSpace),f=s.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=s.isCompressedTexture||s.image[0].isCompressedTexture,m=s.image[0]&&s.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=v(s.image[e],!0,a.maxCubemapSize):h[e]=m?s.image[e].image:s.image[e],h[e]=ke(s,h[e]);let g=h[0],_=o.convert(s.format,s.colorSpace),y=o.convert(s.type),S=w(s.internalFormat,_,y,s.normalized,s.colorSpace),C=s.isVideoTexture!==!0,T=d.__version===void 0||l===!0,D=u.dataReady,O=E(s,g);ce(e.TEXTURE_CUBE_MAP,s);let k;if(p){C&&T&&r.texStorage2D(e.TEXTURE_CUBE_MAP,O,S,g.width,g.height);for(let t=0;t<6;t++){k=h[t].mipmaps;for(let n=0;n<k.length;n++){let i=k[n];s.format===1023?C?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,0,0,i.width,i.height,_,y,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,S,i.width,i.height,0,_,y,i.data):_===null?Vt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?D&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,0,0,i.width,i.height,_,i.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,S,i.width,i.height,0,i.data)}}}else{if(k=s.mipmaps,C&&T){k.length>0&&O++;let t=Ae(h[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,O,S,t.width,t.height)}for(let t=0;t<6;t++)if(m){C?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,y,h[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,h[t].width,h[t].height,0,_,y,h[t].data);for(let n=0;n<k.length;n++){let i=k[n].image[t].image;C?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,_,y,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,S,i.width,i.height,0,_,y,i.data)}}else{C?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,y,h[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,_,y,h[t]);for(let n=0;n<k.length;n++){let i=k[n];C?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,_,y,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,S,_,y,i.image[t])}}}b(s)&&x(e.TEXTURE_CUBE_MAP),d.__version=u.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function he(t,n,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=w(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(n),h=i.get(a);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?r.texImage3D(l,u,p,t,i,n.depth,0,d,f,null):r.texImage2D(l,u,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),Ee(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,Te(n)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),r.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=w(a.internalFormat,s,l,a.normalized,a.colorSpace);Ee(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,n,a){let s=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=i.get(n.depthTexture);if(l.__renderTarget=n,(!l.__webglTexture||n.depthTexture.image.width!==n.width||n.depthTexture.image.height!==n.height)&&(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),s){if(l.__webglInit===void 0&&(l.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,D)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),r.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ce(e.TEXTURE_CUBE_MAP,n.depthTexture);let t=o.convert(n.depthTexture.format),i=o.convert(n.depthTexture.type),a;n.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let r=0;r<6;r++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,a,n.width,n.height,0,t,i,null)}}else re(n.depthTexture,0);let u=l.__webglTexture,d=Te(n),f=s?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ee(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)Ee(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let n=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(n.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ve(n.__webglFramebuffer[0],t,0):ve(n.__webglFramebuffer,t,0)}}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),ge(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else{let i=t.texture.mipmaps;if(i&&i.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ge(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){let a=i.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ye(t)}function xe(t){let n=t.texture,a=i.get(t),c=i.get(n);t.addEventListener(`dispose`,O);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=n.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)a.__webglFramebuffer[t][r]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&Ee(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=w(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)he(a.__webglFramebuffer[r][i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else he(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);b(n)&&x(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),ce(c,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),b(o)&&x(c)}r.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(i,c.__webglTexture),ce(i,n),n.mipmaps&&n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)he(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,i,r);else he(a.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,i,0);b(n)&&x(i),r.unbindTexture()}t.depthBuffer&&ye(t)}function Se(e){let t=e.textures;for(let n=0,a=t.length;n<a;n++){let a=t[n];if(b(a)){let t=S(e),n=i.get(a).__webglTexture;r.bindTexture(t,n),x(t),r.unbindTexture()}}}let Ce=[],L=[];function we(t){if(t.samples>0){if(Ee(t)===!1){let n=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=i.get(t),d=n.length>1;if(d)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[r]);let t=i.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(Ce.length=0,L.length=0,Ce.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(Ce.push(c),L.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,L)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=i.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Te(e){return Math.min(a.maxSamples,e.samples)}function Ee(e){let n=i.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Oe(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function ke(e,t){let r=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||r!==`srgb-linear`&&r!==``&&(n.getTransfer(r)===`srgb`?(i!==1023||a!==1009)&&Vt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):nt(`WebGLTextures: Unsupported texture color space:`,r)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=P,this.resetTextureUnits=M,this.getTextureUnits=N,this.setTextureUnits=te,this.setTexture2D=re,this.setTexture2DArray=ie,this.setTexture3D=ae,this.setTextureCube=oe,this.rebindTextures=be,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return r.buffers.depth.getReversed()}}function ca(e,t){function r(r,i=``){let a,o=n.getTransfer(i);if(r===1009)return e.UNSIGNED_BYTE;if(r===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===1010)return e.BYTE;if(r===1011)return e.SHORT;if(r===1012)return e.UNSIGNED_SHORT;if(r===1013)return e.INT;if(r===1014)return e.UNSIGNED_INT;if(r===1015)return e.FLOAT;if(r===1016)return e.HALF_FLOAT;if(r===1021)return e.ALPHA;if(r===1022)return e.RGB;if(r===1023)return e.RGBA;if(r===1026)return e.DEPTH_COMPONENT;if(r===1027)return e.DEPTH_STENCIL;if(r===1028)return e.RED;if(r===1029)return e.RED_INTEGER;if(r===1030)return e.RG;if(r===1031)return e.RG_INTEGER;if(r===1033)return e.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779){if(o===`srgb`){if(a=t.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(r===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=t.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(r===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(r===35840||r===35841||r===35842||r===35843){if(a=t.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(r===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(r===36196||r===37492||r===37496||r===37488||r===37489||r===37490||r===37491){if(a=t.get(`WEBGL_compressed_texture_etc`),a!==null){if(r===36196||r===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===37488)return a.COMPRESSED_R11_EAC;if(r===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(r===37490)return a.COMPRESSED_RG11_EAC;if(r===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null}if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821){if(a=t.get(`WEBGL_compressed_texture_astc`),a!==null){if(r===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(r===36492||r===36494||r===36495){if(a=t.get(`EXT_texture_compression_bptc`),a!==null){if(r===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(r===36283||r===36284||r===36285||r===36286){if(a=t.get(`EXT_texture_compression_rgtc`),a!==null){if(r===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return r===1020?e.UNSIGNED_INT_24_8:e[r]===void 0?null:e[r]}return{convert:r}}var la=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ua=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,da=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new et(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:la,fragmentShader:ua,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fa=class extends dt{constructor(t,n){super();let r=this,i=null,o=1,c=null,l=`local-floor`,u=1,d=null,f=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,y=new da,b={},x=n.getContextAttributes(),S=null,w=null,T=[],E=[],D=new C,O=null,k=null,A=new ft;A.viewport=new Se;let j=new ft;j.viewport=new Se;let ee=[A,j],M=new s,N=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new Ke,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new Ke,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new Ke,T[e]=t),t.getHandSpace()};function ne(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||c),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){i.removeEventListener(`select`,ne),i.removeEventListener(`selectstart`,ne),i.removeEventListener(`selectend`,ne),i.removeEventListener(`squeeze`,ne),i.removeEventListener(`squeezestart`,ne),i.removeEventListener(`squeezeend`,ne),i.removeEventListener(`end`,re),i.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}N=null,te=null,y.reset();for(let e in b)delete b[e];if(t.setRenderTarget(S),h=null,m=null,p=null,i=null,w=null,ue.stop(),r.isPresenting=!1,t.setPixelRatio(O),t.setSize(D.width,D.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,r.isPresenting===!0&&Vt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){l=e,r.isPresenting===!0&&Vt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,n)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(s){if(i=s,i!==null){if(S=t.getRenderTarget(),i.addEventListener(`select`,ne),i.addEventListener(`selectstart`,ne),i.addEventListener(`selectend`,ne),i.addEventListener(`squeeze`,ne),i.addEventListener(`squeezestart`,ne),i.addEventListener(`squeezeend`,ne),i.addEventListener(`end`,re),i.addEventListener(`inputsourceschange`,ie),x.xrCompatible!==!0&&await n.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(D),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,s=null,c=null;x.depth&&(c=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,r=x.stencil?lt:ze,s=x.stencil?v:ye);let l={colorFormat:n.RGBA8,depthFormat:c,scaleFactor:o};p=this.getBinding(),m=p.createProjectionLayer(l),i.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),w=new e(m.textureWidth,m.textureHeight,{format:P,type:a,depthTexture:new Ut(m.textureWidth,m.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let r={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(i,n,r),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new e(h.framebufferWidth,h.framebufferHeight,{format:P,type:a,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(u),d=null,c=await i.requestReferenceSpace(l),ue.setContext(i),ue.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}let ae=new L,oe=new L;function F(e,t,n){ae.setFromMatrixPosition(t.matrixWorld),oe.setFromMatrixPosition(n.matrixWorld);let r=ae.distanceTo(oe),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),M.near=j.near=A.near=t,M.far=j.far=A.far=n,(N!==M.near||te!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,te=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let r=e.parent,a=M.cameras;I(M,r);for(let e=0;e<a.length;e++)I(a[e],r);a.length===2?F(M,A,j):M.projectionMatrix.copy(A.projectionMatrix),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,r)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Jt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(m!==null||h!==null)return u},this.setFoveation=function(e){u=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)},this.getCameraTexture=function(e){return b[e]};let ce=null;function le(e,n){if(f=n.getViewerPose(d||c),g=n,f!==null){let e=f.views;h!==null&&(t.setRenderTargetFramebuffer(w,h.framebuffer),t.setRenderTarget(w));let n=!1;e.length!==M.cameras.length&&(M.cameras.length=0,n=!0);for(let r=0;r<e.length;r++){let i=e[r],a=null;if(h!==null)a=h.getViewport(i);else{let e=p.getViewSubImage(m,i);a=e.viewport,r===0&&(t.setRenderTargetTextures(w,e.colorTexture,e.depthStencilTexture),t.setRenderTarget(w))}let o=ee[r];o===void 0&&(o=new ft,o.layers.enable(r),o.viewport=new Se,ee[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),n===!0&&M.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){p=r.getBinding();let t=p.getDepthInformation(e[0]);t&&t.isValid&&t.texture&&y.init(t,i.renderState)}if(a&&a.includes(`camera-access`)&&_){t.state.unbindTexture(),p=r.getBinding();for(let t=0;t<e.length;t++){let n=e[t].camera;if(n){let e=b[n];e||(e=new et,b[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=E[e],r=T[e];t!==null&&r!==void 0&&r.update(t,n,d||c)}ce&&ce(e,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),g=null}let ue=new rn;ue.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},pa=new t,ma=new F;ma.set(-1,0,0,0,1,0,0,0,1);function ha(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,vt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pa.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ma),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ga(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return nt(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?Vt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):Vt(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var _a=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),va=null;function ya(){return va===null&&(va=new Ft(_a,16,16,Ne,c),va.name=`DFG_LUT`,va.minFilter=_e,va.magFilter=_e,va.wrapS=De,va.wrapT=De,va.generateMipmaps=!1,va.needsUpdate=!0),va}var ba=class{constructor(r={}){let{canvas:i=mt(),context:o=null,depth:s=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:h=`default`,failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:b=a}=r;this.isWebGLRenderer=!0;let x;if(o!==null){if(typeof WebGLRenderingContext<`u`&&o instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=o.getContextAttributes().alpha}else x=u;let S=b,C=new Set([st,yt,Ht]),w=new Set([a,ye,Et,v,m,T]),E=new Uint32Array(4),D=new Int32Array(4),O=new L,k=null,A=null,j=[],ee=[],M=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,te=!1,P=null,ne=null,re=null,ie=null;this._outputColorSpace=Gt;let ae=0,F=0,se=null,ce=-1,le=null,ue=new Se,de=new Se,fe=null,pe=new I(0),me=0,he=i.width,ge=i.height,_e=1,ve=null,be=null,xe=new Se(0,0,he,ge),Ce=new Se(0,0,he,ge),we=!1,Te=new Le,Ee=!1,De=!1,Oe=new t,ke=new L,Ae=new Se,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return se===null?_e:1}let R=o;function Pe(e,t){return i.getContext(e,t)}let Fe,Ie,z,Re,B,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,rt;try{let e={alpha:!0,depth:s,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:h,failIfMajorPerformanceCaveat:g};if(`setAttribute`in i&&i.setAttribute(`data-engine`,`three.js r186`),i.addEventListener(`webglcontextlost`,ot,!1),i.addEventListener(`webglcontextrestored`,V,!1),i.addEventListener(`webglcontextcreationerror`,lt,!1),R===null){let t=`webgl2`;if(R=Pe(t,e),R===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw i.removeEventListener(`webglcontextlost`,ot,!1),i.removeEventListener(`webglcontextrestored`,V,!1),i.removeEventListener(`webglcontextcreationerror`,lt,!1),nt(`WebGLRenderer: `+e.message),e}function it(){Fe=new Rn(R),Fe.init(),et=new ca(R,Fe),Ie=new pn(R,Fe,r,et),z=new oa(R,Fe),Ie.reversedDepthBuffer&&_&&z.buffers.depth.setReversed(!0),ne=R.createFramebuffer(),re=R.createFramebuffer(),ie=R.createFramebuffer(),Re=new Vn(R),B=new Bi,ze=new sa(R,Fe,z,B,Ie,et,Re),Be=new Ln(N),Ve=new an(R),tt=new dn(R,Ve),He=new zn(R,Ve,Re,tt),Ue=new Un(R,He,Ve,tt,Re),Ze=new Hn(R,Ie,ze),Je=new mn(B),We=new zi(N,Be,Fe,Ie,tt,Je),Ge=new ha(N,B),Ke=new Wi,qe=new Zi(Fe),Xe=new un(N,Be,z,Ue,x,f),Ye=new aa(N,Ue,Ie),rt=new ga(R,Re,Ie,z),Qe=new fn(R,Fe,Re),$e=new Bn(R,Fe,Re),Re.programs=We.programs,N.capabilities=Ie,N.extensions=Fe,N.properties=B,N.renderLists=Ke,N.shadowMap=Ye,N.state=z,N.info=Re}S!==1009&&(M=new Gn(S,i.width,i.height,d,s,l));let at=new fa(N,R);this.xr=at,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,t,n=!0){if(at.isPresenting){Vt(`WebGLRenderer: Can't change size while VR device is presenting.`);return}he=e,ge=t,i.width=Math.floor(e*_e),i.height=Math.floor(t*_e),n===!0&&(i.style.width=e+`px`,i.style.height=t+`px`),M!==null&&M.setSize(i.width,i.height),this.setViewport(0,0,e,t)},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,t,n){he=e,ge=t,_e=n,i.width=Math.floor(e*n),i.height=Math.floor(t*n),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(S===1009){nt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Vt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),z.viewport(ue.copy(xe).multiplyScalar(_e).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),z.scissor(de.copy(Ce).multiplyScalar(_e).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){z.setScissorTest(we=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(se!==null){let t=se.texture.format;e=C.has(t)}if(e){let e=se.texture.type,t=w.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){i.removeEventListener(`webglcontextlost`,ot,!1),i.removeEventListener(`webglcontextrestored`,V,!1),i.removeEventListener(`webglcontextcreationerror`,lt,!1),Xe.dispose(),Ke.dispose(),qe.dispose(),B.dispose(),Be.dispose(),Ue.dispose(),tt.dispose(),rt.dispose(),We.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,_t),at.removeEventListener(`sessionend`,vt),bt.stop()};function ot(e){e.preventDefault(),Nt(`WebGLRenderer: Context Lost.`),te=!0}function V(){Nt(`WebGLRenderer: Context Restored.`),te=!1;let e=Re.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;it(),Re.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function lt(e){nt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),B.remove(e)}function ft(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Ve.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Ee===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),A=qe.get(n),A.init(t),ee.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),De=this.localClippingEnabled,Ee=Je.init(this.clippingPlanes,De),Ee===!0&&Je.setGlobalState(this.clippingPlanes,t),P!==null&&Ye.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),A=ee.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function _t(){bt.stop()}function vt(){bt.start()}let bt=new rn;bt.setAnimationLoop(gt),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){ht=e,at.setAnimationLoop(e),e===null?bt.stop():bt.start()},at.addEventListener(`sessionstart`,_t),at.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){nt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;P!==null&&P.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=M!==null&&(se===null||n)&&M.begin(N,se);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,se),A=qe.get(e,ee.length),A.init(t),A.state.textureUnits=ze.getTextureUnits(),ee.push(A),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Te.setFromProjectionMatrix(Oe,oe,t.reversedDepth),De=this.localClippingEnabled,Ee=Je.init(this.clippingPlanes,De),k=Ke.get(e,j.length),k.init(),j.push(k),at.enabled===!0&&at.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&xt(e,t,-1/0,N.sortObjects)}xt(e,t,0,N.sortObjects),k.finish(),P!==null&&P.updateLights(A.state.lightsArray),N.sortObjects===!0&&k.sort(ve,be),Me=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Me&&Xe.addToRenderList(k,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Je.beginShadows();let i=A.state.shadowsArray;if(Ye.render(i,e,t),Ee===!0&&Je.endShadows(),(r&&M.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ct(n,r,e,a)}Me&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(k,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),Me&&Xe.render(e),St(k,e,t)}se!==null&&F===0&&(ze.updateMultisampleRenderTarget(se),ze.updateRenderTargetMipmap(se)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),tt.resetDefaultState(),ce=-1,le=null,ee.pop(),ee.length>0?(A=ee[ee.length-1],ze.setTextureUnits(A.state.textureUnits),Ee===!0&&Je.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,P!==null&&P.renderEnd()};function xt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)A.pushLightProbeGrid(e);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Te)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=Ue.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Te))){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Ee===!0&&Je.setGlobalState(N.clippingPlanes,n),r&&z.viewport(ue.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Ct(t,r,i,o){if((i.isScene===!0?i.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[o.id]===void 0){let t=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[o.id]=new e(1,1,{generateMipmaps:!0,type:t?c:a,minFilter:y,samples:Math.max(4,Ie.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:n.workingColorSpace})}let s=A.state.transmissionRenderTarget[o.id],u=o.viewport||ue;s.setSize(u.z*N.transmissionResolutionScale,u.w*N.transmissionResolutionScale);let d=N.getRenderTarget(),f=N.getActiveCubeFace(),p=N.getActiveMipmapLevel();N.setRenderTarget(s),N.getClearColor(pe),me=N.getClearAlpha(),me<1&&N.setClearColor(16777215,.5),N.clear(),Me&&Xe.render(i);let m=N.toneMapping;N.toneMapping=0;let h=o.viewport;if(o.viewport!==void 0&&(o.viewport=void 0),A.setupLightsView(o),Ee===!0&&Je.setGlobalState(N.clippingPlanes,o),wt(t,i,o),ze.updateMultisampleRenderTarget(s),ze.updateRenderTargetMipmap(s),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let t=0,n=r.length;t<n;t++){let{object:n,geometry:a,material:s,group:c}=r[t];if(s.side===2&&n.layers.test(o.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(n,i,o,a,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ze.updateMultisampleRenderTarget(s),ze.updateRenderTargetMipmap(s))}N.setRenderTarget(d,f,p),N.setClearColor(pe,me),h!==void 0&&(o.viewport=h),N.toneMapping=m}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Dt(e,t,n){t.isScene!==!0&&(t=je);let r=B.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=We.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),kt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=A.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Qr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];O.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(O))return n}return null}function jt(e,t,r,i,a){t.isScene!==!0&&(t=je),ze.resetTextureUnits();let o=t.fog,s=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?t.environment:null,c=se===null?N.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:n.workingColorSpace,l=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,u=Be.get(i.envMap||s,l),d=i.vertexColors===!0&&!!r.attributes.color&&r.attributes.color.itemSize===4,f=!!r.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),p=!!r.morphAttributes.position,m=!!r.morphAttributes.normal,h=!!r.morphAttributes.color,g=0;i.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(g=N.toneMapping);let _=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,v=_===void 0?0:_.length,y=B.get(i),b=A.state.lights;if(Ee===!0&&(De===!0||e!==le)){let t=e===le&&i.id===ce;Je.setState(i,e,t)}let x=!1;i.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version?x=!0:y.outputColorSpace===c?a.isBatchedMesh&&y.batching===!1||!a.isBatchedMesh&&y.batching===!0||a.isBatchedMesh&&y.batchingColor===!0&&a._colorsTexture===null||a.isBatchedMesh&&y.batchingColor===!1&&a._colorsTexture!==null||a.isInstancedMesh&&y.instancing===!1||!a.isInstancedMesh&&y.instancing===!0||a.isSkinnedMesh&&y.skinning===!1||!a.isSkinnedMesh&&y.skinning===!0||a.isInstancedMesh&&y.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&y.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&y.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&y.instancingMorph===!1&&a.morphTexture!==null?x=!0:y.envMap===u?i.fog===!0&&y.fog!==o||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Je.numPlanes||y.numIntersection!==Je.numIntersection)?x=!0:y.vertexAlphas===d&&y.vertexTangents===f&&y.morphTargets===p&&y.morphNormals===m&&y.morphColors===h&&y.toneMapping===g&&y.morphTargetsCount===v?!!y.lightProbeGrid!=A.state.lightProbeGridArray.length>0&&(x=!0):x=!0:x=!0:x=!0:(x=!0,y.__version=i.version);let S=y.currentProgram;x===!0&&(S=Dt(i,t,a),P&&i.isNodeMaterial&&P.onUpdateProgram(i,S,y));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=y.uniforms;if(z.useProgram(S.program)&&(C=!0,w=!0,T=!0),i.id!==ce&&(ce=i.id,w=!0),y.needsLights){let e=At(A.state.lightProbeGridArray,a);y.lightProbeGrid!==e&&(y.lightProbeGrid=e,w=!0)}if(C||le!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,w=!0,T=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,b.state.sunShadowMap,ze),b.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,ze),b.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,b.state.spotShadowMap,ze),b.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,b.state.pointShadowMap,ze)),a.isSkinnedMesh){E.setOptional(R,a,`bindMatrix`),E.setOptional(R,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,ze))}a.isBatchedMesh&&(E.setOptional(R,a,`batchingTexture`),E.setValue(R,`batchingTexture`,a._matricesTexture,ze),E.setOptional(R,a,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,a._indirectTexture,ze),E.setOptional(R,a,`batchingColorTexture`),a._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,a._colorsTexture,ze));let O=r.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&Ze.update(a,r,S),(w||y.receiveShadow!==a.receiveShadow)&&(y.receiveShadow=a.receiveShadow,E.setValue(R,`receiveShadow`,a.receiveShadow)),(i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial)&&i.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=ya()),w){if(E.setValue(R,`toneMappingExposure`,N.toneMappingExposure),y.needsLights&&Mt(D,T),o&&i.fog===!0&&Ge.refreshFogUniforms(D,o),Ge.refreshMaterialUniforms(D,i,_e,ge,A.state.transmissionRenderTarget[e.id]),y.needsLights&&y.lightProbeGrid){let e=y.lightProbeGrid;D.probesSH.value=e.texture,D.probesMin.value.copy(e.boundingBox.min),D.probesMax.value.copy(e.boundingBox.max),D.probesResolution.value.copy(e.resolution)}Qr.upload(R,Ot(y),D,ze)}if(i.isShaderMaterial&&i.uniformsNeedUpdate===!0&&(Qr.upload(R,Ot(y),D,ze),i.uniformsNeedUpdate=!1),i.isSpriteMaterial&&E.setValue(R,`center`,a.center),E.setValue(R,`modelViewMatrix`,a.modelViewMatrix),E.setValue(R,`normalMatrix`,a.normalMatrix),E.setValue(R,`modelMatrix`,a.matrixWorld),i.uniformsGroups!==void 0){let e=i.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,S),rt.bind(n,S)}}return S}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){se=e,ae=t,F=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,z.viewport(ue),z.scissor(de),z.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)ze.setupRenderTarget(e);else if(o.__hasExternalTextures)ze.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ze.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ze.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(xe).multiplyScalar(_e).floor(),de.copy(Ce).multiplyScalar(_e).floor(),fe=we;if(n!==0&&(r=ne),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ue),z.scissor(de),z.setScissorTest(fe),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function Ft(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){nt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){nt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){nt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=se===null?null:B.get(se).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=se===null?null:B.get(se).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ct(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ze.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(ze.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ze.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(ze.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,re),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&ze.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ze.setTextureCube(e,0):e.isData3DTexture?ze.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ze.setTexture2DArray(e,0):ze.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ae=0,F=0,se=null,z.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return oe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=n._getDrawingBufferColorSpace(e),t.unpackColorSpace=n._getUnpackColorSpace()}},xa=`modulepreload`,Sa=function(e,t){return new URL(e,t).href},Ca={},wa=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Sa(t,n),t=s(t),t in Ca)return;Ca[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:xa,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ta={on:typeof location<`u`&&new URLSearchParams(location.search).get(`mocap`)===`1`,paused:!1},Ea=typeof location<`u`&&new URLSearchParams(location.search).get(`kalkis`)===`cmu`;Ta.on&&typeof window<`u`&&(window.__mocap2=Ta);var Da=null,Oa=new Map;async function ka(){if(!Ta.on||Da)return;Da=await wa(()=>import(`./mocap2-D5y0Xk__.js`),[],import.meta.url);let e=Ea?await wa(()=>import(`./mocap2cmu-B2ctNGfM.js`),[],import.meta.url):await wa(()=>import(`./mocap2mx-CA03mAIB.js`),[],import.meta.url),t=e.MC2CMU;Object.assign(Pa,e.CMU_END_TURN),Object.assign(Fa,e.CMU_OWN_LEGS??{});let n=lo.on?(await wa(async()=>{let{MC2Q:e}=await import(`./mocap2q-CBNWcPad.js`);return{MC2Q:e}},[],import.meta.url)).MC2Q:{},r=bo.on?{[co.l3]:Oo(Da.MC2.slash5,Da.SEG)}:{},i=uo.on?(await wa(async()=>{let{MC2Y:e}=await import(`./mocap2y-BhpHCxSG.js`);return{MC2Y:e}},[],import.meta.url)).MC2Y:{},a=xo.on?(await wa(async()=>{let{MC2GS:e}=await import(`./mocap2gs-AxiPCy_w.js`);return{MC2GS:e}},[],import.meta.url)).MC2GS:{};for(let[e,o]of[...Object.entries(Da.MC2),...Object.entries(t),...Object.entries(n),...Object.entries(r),...Object.entries(i),...Object.entries(a)]){let t=Float32Array.from({length:o.n},(e,t)=>t/o.fps),n=[new Te(`hips.position`,t,o.rows.flatMap(e=>e.slice(0,3)))];Da.SEG.forEach((e,r)=>n.push(new fe(e+`.quaternion`,t,o.rows.flatMap(e=>e.slice(3+r*4,7+r*4))))),oo.set(e,o),Oa.set(e,new le(e,(o.n-1)/o.fps,n))}}var Aa=()=>!!Da,ja=e=>Oa.get(e)?.duration??1,Ma={rate:1,rateMax:85*Math.PI/180,acc:3,in:.3,out:.35,outFace:.6,up:{cmuBack:5.25,cmuFace:3.85},turn:{cmuBack:.95,cmuFace:.95}};Ea||Object.assign(Ma.up,{cmuBack:3.2,cmuFace:2.6});var Na=typeof location>`u`||new URLSearchParams(location.search).get(`cmupoz`)!==`0`,Pa={},Fa={},Ia=typeof location>`u`||new URLSearchParams(location.search).get(`dortayak`)!==`0`,La={twist:25*Math.PI/180,settleYaw:.8*Math.PI/180,plant:.055,far:.12,rise:.05,step:[.2,.34],high:.07,settle:.01,thrown:.08,fast:1.2,slow:.3,down:.6},Ra=38*Math.PI/180,za=[new L(0,0,-.1),new L(0,0,.17),new L(.07,0,.036),new L(-.07,0,.036)],Ba=new L,Va=new L(1,0,0),Ha=new L,Ua=new L,Wa=new H,Ga=new H,Ka={hips:.62,far:.2,twist:40*Math.PI/180,plant:.1,down:.25},qa={far:.035,yaw:12*Math.PI/180,move:.3,turn:35*Math.PI/180},Ja={on:typeof location>`u`||new URLSearchParams(location.search).get(`blokyuru`)!==`0`},Ya=new H,Xa=new H,Za=new H,Qa=new L(0,-1,0),$a=new L,eo=new L,to=new H,no=new H,ro=new H,io=(e,t,n)=>{$a.copy(Qa).applyQuaternion(e),eo.copy(Qa).applyQuaternion(t);let r=no.setFromUnitVectors(Qa,$a).invert().multiply(e),i=ro.setFromUnitVectors(Qa,eo).invert().multiply(t);r.slerp(i,n),$a.applyQuaternion(to.identity().slerp(ro.setFromUnitVectors($a,eo),n)),e.setFromUnitVectors(Qa,$a).multiply(r)},ao=2.5,oo=new Map,so=e=>{let t=Da?.MC2[e]??oo.get(e);return t?t.hit/t.fps:.5},co={l1:`slash`,l2:`slash3`,l3:`slash5`,stab:`slash5`,heavy:`qagir`,counter:`slash`,riposte:`slash3`},lo={on:typeof location>`u`||new URLSearchParams(location.search).get(`agirkayit`)!==`0`,top:10/30,raise:.8,swing:.16,ease:.5,tap:.1};lo.on||(co.heavy=`slash`);var uo={on:typeof location>`u`||new URLSearchParams(location.search).get(`yumrukkayit`)!==`0`},fo=uo.on?{punchL:`yjab`,punchR:`ycross`,hook:`yhook`}:{},po={yjab:0,ycross:1,yhook:1},mo=[new L(0,-.053,0),new L(.053,0,0)],ho={r:.18,most:.3,back:.2,turn:.6,legs:!0,fist:.015,ramp:.5,clear:.24},go=Array.from({length:5},()=>new L),_o=Array.from({length:5},()=>new L),vo=new L,yo=new L,bo={on:typeof location>`u`||new URLSearchParams(location.search).get(`l3dik`)!==`0`,thigh:.45,knee:.6,trunk:.3};bo.on&&(co.l3=`slash5d`);var xo={on:typeof location>`u`||new URLSearchParams(location.search).get(`buyukkayit`)!==`0`},So={fist:.095,reach:.995},Co={r:.24,low:.75,high:1.85,before:.1,hold:2.3},wo={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkl3`)!==`0`},To={secs:.3,rate:14},Eo={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkayak`)!==`0`,knee:.06},Do={l1:`gs1`,l2:`gs2`,counter:`gs1`,...wo.on?{l3:`gs3`}:{}};function Oo(e,t){let n=e=>3+t.indexOf(e)*4,r=(e,t,r)=>r.fromArray(e,n(t)),i=new L(0,-1,0),a=new L(0,1,0),o=new L,s=new L,c=new H,l=new H,u=new H,d=new H,f=new H,p=(e,t)=>V.thigh*-o.copy(i).applyQuaternion(e).y+V.shin*-o.copy(i).applyQuaternion(t).y,m=e.rows.map(e=>{let t=e.slice(),m=0,h=0;for(let e of[`L`,`R`]){r(t,`thigh`+e,c),r(t,`shin`+e,l);let a=p(c,l);u.copy(c).invert().multiply(l),o.copy(i).applyQuaternion(c),s.crossVectors(o,i);let g=o.angleTo(i);s.lengthSq()>1e-10&&c.premultiply(d.setFromAxisAngle(s.normalize(),g*bo.thigh)),l.copy(c).multiply(f.identity().slerp(u,bo.knee)),c.toArray(t,n(`thigh`+e)),l.toArray(t,n(`shin`+e)),m=Math.max(m,a),h=Math.max(h,p(c,l))}if(t[1]+=h-m,bo.trunk>0){r(t,`chest`,c),o.copy(a).applyQuaternion(c),s.crossVectors(o,a);let e=o.angleTo(a);if(s.lengthSq()>1e-10&&e>.02){d.setFromAxisAngle(s.normalize(),e*bo.trunk);for(let e of[`hips`,`chest`,`head`])r(t,e,l).premultiply(d).toArray(t,n(e))}}return t});return{...e,rows:m}}var ko=.1,Ao=.12,jo=.18,Mo=.28,No=Object.fromEntries(Object.values(co).map(e=>[e,!0])),Po=.4,Fo=1.6,Io=.55,Lo=.2,Ro=.2,zo=.05,Bo={on:typeof location>`u`||new URLSearchParams(location.search).get(`geri`)!==`0`,dist:.16,tau:.06},Vo={fwd:.35,yaw:.4,most:.9,turn:.55},Ho={arm:.13,hips:.045,trunk:.11,rise:.035,secs:.32,parryArm:.12},Uo=new L,Wo=new L,Go=new L,Ko=new H,qo=new H,Jo=new H,G=new L,Yo=new L,Xo=new H,Zo=new H,Qo=new H;new t;var $o=new t,es=new L(0,1,0),ts=new L(0,V.ankleUp,V.ankleBack),ns=class{m;proxy=new Xe;parts=new Map;mixer;acts=new Map;cur=``;w=0;own=0;warp={fwd:0,yaw:0,key:``,f:0,y:0};meetH=0;now=``;steel={key:``,t:0,rate:1};meetOnSteel(e,t,n=1){this.steel.key=e+`:`+(this.A[e]??``),this.steel.t=t,this.steel.rate=n}probeT=-1;cutOf(e){return this.A[e]??``}great=!1;gsCarry=!1;gsEase=0;get A(){return this.great?Do:co}gripGap=0;hitOf(e){return so(e)}constructor(e){this.m=e;for(let e of Da?Da.SEG:[]){let t=new Xe;t.name=e,this.proxy.add(t),this.parts.set(e,t)}this.mixer=new nn(this.proxy)}act(e){let t=this.acts.get(e);return t||(t=this.mixer.clipAction(Oa.get(e)),t.setLoop(e===`blockIdle`||e===`idle`?we:w,1/0),t.clampWhenFinished=!0,t.timeScale=0,this.acts.set(e,t)),t}clk={key:``,st:-1,lost:0,snapHit:!1,after:-1,ev:-1,evLost:0,rb:Lo,from:-1};chargeT=-1;bite={t:9,hold:0,back:0,rebound:!1};bitInto(e,t,n=!1,r=n){this.bite.t=0,this.bite.hold=e,this.bite.back=t,this.bite.rebound=n,this.clk.snapHit=r,this.clk.after=-1}sprungBack(){return this.bite.rebound&&this.clk.after>.17}offFor=0;goOff(e){this.offFor=e}shieldStruck(e,t,n,r=!1){this.shk.t=0,this.shk.k=e,this.shk.wx=t,this.shk.wz=n,this.shk.parry=r}shk={t:9,k:0,wx:0,wz:0,parry:!1};reel(){this.reeling=!0}reeling=!1;cutTime(e,t,n){let r=this.meetH>0&&this.warp.key===e.clip+`:`+t?this.meetH:this.steel.key===e.clip+`:`+t?this.steel.t:so(t),i=ja(t),a=e.aw??0,o=e.aa??0,s=e.ar??0,c=e.hitU>0?e.hitU:1+(e.touch??.5);if(!(a>0&&o>0))return e.u<c?e.u/c*r:r+Math.min(1,(e.u-c)/(3-c))*(i-r);let l=c>=1?a+o*(c-1):a*c,u=e.clip+`:`+t;(this.clk.key!==u||e.st<this.clk.st-1e-4)&&(this.clk.key=u,this.clk.lost=0,this.bite.t=9,this.bite.rebound=!1,this.clk.snapHit=!1,this.clk.after=-1,this.clk.ev=-1,this.steel.key=``,this.clk.from=this.chargeT>=0&&this.cur===t?this.chargeT:-1,this.chargeT=-1),this.clk.st=e.st;let d=e.hitU>0&&Math.abs(e.u-e.hitU)<1e-6&&e.st>l+.02;if(n>0&&(d||this.bite.t<this.bite.hold)&&(this.clk.lost+=n),this.bite.t===0&&this.bite.hold>0&&!this.bite.rebound&&(this.clk.lost+=.004),this.clk.snapHit&&(this.clk.snapHit=!1,this.clk.ev=e.st,this.clk.evLost=0,this.clk.rb=Lo,Bo.on&&this.bite.rebound)){this.spotAt(t,r,Go);let e=0;for(;e<Lo&&!(this.spotAt(t,Math.max(0,r-e-1/480),Uo).distanceTo(Go)>Bo.dist);e+=1/480);this.clk.rb=Math.min(Lo,e)}if(this.clk.ev>=0){n>0&&this.bite.t<this.bite.hold&&(this.clk.evLost+=n);let t=Math.max(0,e.st-this.clk.ev-this.clk.evLost);if(this.clk.after=t,this.bite.rebound)return Math.max(0,r-this.clk.rb*(1-Math.exp(-t/(Bo.on?Bo.tau:.06))));let c=Math.max(.05,a+o+s-this.clk.ev),l=Math.max(0,Math.min((i-r-c)/(c*c*c),2/(3*c*c)));return this.great&&i-r<c?this.slowOut(r,i,t,c):Math.min(i,r+t+l*t*t*t)}let f=Math.max(0,e.st-this.clk.lost);if(this.clk.after=f-l,f<=l&&lo.on&&t===co.heavy)return this.heavyWind(r,l,f,u);if(f<=l){let e=l-f,t=2.6,n=this.steel.key===u?this.steel.rate:1,i=l,a;return l*(t+n)/2<=r?a=(t-n)/(2*l):(i=Math.min(l,1.8*r),a=Math.max(0,(r-n*i)/(i*i))),e>=i?Math.max(0,r-n*i-a*i*i):Math.max(0,r-n*e-a*e*e)}let p=f-l,m=Math.max(.05,a+o+s-l),h=Math.max(0,Math.min((i-r-m)/(m*m*m),2/(3*m*m)));return this.great&&i-r<m?this.slowOut(r,i,p,m):Math.min(i,r+p+h*p*p*p)}slowOut(e,t,n,r){let i=Math.min(1,n/r);return e+(t-e)*(1-(1-i)**(r/Math.max(.001,t-e)))}heavyWind(e,t,n,r){let i=this.clk.from,a=Math.min(lo.top,e-.02),o=this.steel.key===r?this.steel.rate:1,s=Math.min(t,Math.max(lo.swing,e-a)/o),c=i>=0&&t<=s?i:a,l=t-n;if(l<=s){let t=1-l/s;return c+(e-c)*(lo.ease*t+(1-lo.ease)*t*t)}let u=Math.max(0,i),d=Math.min(t-s,(a-u)/lo.raise);return d<=0?a:u+(a-u)*$s(n/d)}chargePick(e){if(e.st<lo.tap)return this.chargeT=-1,[``,0];let t=co.heavy,n=Math.min(lo.top,so(t)-.02);return this.chargeT=n*$s((e.st-lo.tap)/(n/lo.raise)),[t,this.chargeT]}cmuPick(e){let t=e.cmu??-1;if(e.state===`down`&&t>=0&&e.clip!==`knee`&&Oa.has(`cmuBack`)){if(e.clip===`face`)return[`cmuFace`,Math.min(ja(`cmuFace`),Math.max(0,e.st-t)*Ma.rate)];if(e.st>=t)return[`cmuBack`,Math.min(ja(`cmuBack`),(e.st-t)*Ma.rate)]}return[``,0]}pick(e,t){if(e.state===`kneel`&&e.lie&&this.cur.startsWith(`cmu`)&&this.w>0&&this.act(this.cur).time<(Ma.up[this.cur]??0))return[this.cur,this.act(this.cur).time];if(!e.armed)return e.state===`attack`&&fo[e.clip]&&Oa.has(fo[e.clip])?[fo[e.clip],this.cutTime(e,fo[e.clip],t)]:this.cmuPick(e);if(e.state!==`attack`&&e.state!==`stagger`&&(this.reeling=!1),e.state===`charge`&&lo.on)return this.chargePick(e);if(e.state!==`attack`&&(this.chargeT=-1),e.state===`attack`&&this.A[e.clip]){let n=this.A[e.clip];if(this.probeT>=0&&n===this.cur)return[n,this.probeT];let r=this.cutTime(e,n,t);return this.bite.rebound&&this.clk.after>Ro?[``,0]:[n,r]}if(this.great)return[``,0];if(e.state===`stagger`&&this.reeling&&e.clip!==`buckle`)return[`impact2`,Math.min(e.st*.9,ja(`impact2`))];if(e.state===`hit`&&e.react)return[``,0];if(e.state===`hit`){let t=e.hitDir===`right`?`impact3`:e.hitDir===`high`||e.hard?`impact2`:`impact`;return[t,Math.min(1,e.u)*ja(t)]}let n=this.cmuPick(e);if(n[0])return n;if(e.state===`kneel`&&e.clip!==`fall`&&!e.lie){let t=e.prone?`death2`:`death`;return[t,Math.min(e.st*(e.prone?Fo:1),ja(t))]}if(e.state===`block`&&e.shielded){let t=.16;return e.st<t?[`block`,e.st/t*ja(`block`)]:[`blockIdle`,(e.st-t)%ja(`blockIdle`)]}return[``,0]}shoulderAt=new L;backAxis=new L;clearOf(e,t,n){let r=this.clr;if(r.c===e&&Math.hypot(r.x-t,r.z-n)<.01)return r.f;let i=so(e),a=ja(e),o=this.m.hold?.hi??1.3,s=Co,c=9;for(let r=Math.max(0,i-s.before);r<=a+1e-6;r+=1/240)for(let i=0;i<=8;i++){let a=this.spotAt(e,r,Uo,.3+(o-.3)*i/8),l=a.x-t;a.y<s.low||a.y>s.high||Math.abs(l)>=s.r||(c=Math.min(c,a.z-n-Math.sqrt(s.r*s.r-l*l)))}return r.c=e,r.x=t,r.z=n,r.f=c>8?0:Math.max(-Vo.most,Math.min(Vo.fwd,c))}clr={c:``,x:0,z:0,f:0};spotAt(e,t,n,r=Io){let i=Da.MC2[e]??oo.get(e),a=Math.max(0,Math.min(i.n-1,t*i.fps)),o=Math.floor(a),s=Math.min(i.n-1,o+1),c=a-o,l=i.rows[o],u=i.rows[s],d=(e,t)=>t.set(l[3+e*4],l[4+e*4],l[5+e*4],l[6+e*4]).slerp(Jo.set(u[3+e*4],u[4+e*4],u[5+e*4],u[6+e*4]),c),f=Da.SEG;return Yo.set(l[0]+(u[0]-l[0])*c,l[1]+(u[1]-l[1])*c,l[2]+(u[2]-l[2])*c).add(G.set(0,V.waist,0).applyQuaternion(d(f.indexOf(`hips`),Xo))),Yo.add(G.set(V.shoulderX,V.shoulderY,0).applyQuaternion(d(f.indexOf(`chest`),Xo))),this.shoulderAt.copy(Yo),Yo.add(G.set(0,-V.upper,0).applyQuaternion(d(f.indexOf(`upperR`),Xo))),Yo.add(G.set(0,-V.fore,0).applyQuaternion(d(f.indexOf(`foreR`),Xo))),n.copy(Yo).add(G.set(0,r,0).applyQuaternion(d(f.indexOf(`handR`),Xo)))}fistAt(e,t,n,r,i){let a=oo.get(e),o=Math.max(0,Math.min(a.n-1,t*a.fps)),s=Math.floor(o),c=Math.min(a.n-1,s+1),l=o-s,u=a.rows[s],d=a.rows[c],f=(e,t)=>t.set(u[3+e*4],u[4+e*4],u[5+e*4],u[6+e*4]).slerp(Jo.set(d[3+e*4],d[4+e*4],d[5+e*4],d[6+e*4]),l),p=Da.SEG,m=n===0?`L`:`R`;return Yo.set(u[0]+(d[0]-u[0])*l,r,u[2]+(d[2]-u[2])*l).add(G.set(0,V.waist,0).applyQuaternion(f(p.indexOf(`hips`),Xo))),Yo.add(G.set((n===0?-1:1)*V.shoulderX,V.shoulderY,0).applyQuaternion(f(p.indexOf(`chest`),Xo))),this.shoulderAt.copy(Yo),Yo.add(G.set(0,-V.upper,0).applyQuaternion(f(p.indexOf(`upper`+m),Xo))),Yo.add(G.set(0,-V.fore,0).applyQuaternion(f(p.indexOf(`fore`+m),Xo))),i.copy(Yo).add(G.copy(mo[n]).applyQuaternion(f(p.indexOf(`hand`+m),Xo)))}fist={key:``,t:new L,l0:0,lh:0,fwd:0,last:0,on:!1};apply(e,t,n,r,i){if(!Da)return!1;let a=this.bite.t===0,[o,s]=this.pick(e,t);if(!o&&this.w<=0&&e.state===`free`&&t>0&&(G.set(0,0,-1).applyQuaternion(this.m.hips.quaternion),Math.hypot(G.x,G.z)>.5&&(this.guardYaw+=Qs(Qs(Math.atan2(G.x,G.z)-Math.PI)-this.guardYaw)*Math.min(1,t*4))),t>0&&(this.bite.t+=t,this.shk.t<9&&(this.shk.t+=t)),o){if(o!==this.cur){let t=this.act(o);t.reset(),t.timeScale=0,t.play();let n=this.cur?this.acts.get(this.cur):null;if(n&&this.w>.01)n.crossFadeTo(t,o===co.l3&&this.cur in No||this.great&&o===Do.l3&&o!==void 0?Mo:ko,!1);else{for(let e of this.acts.values())e!==t&&e.stop();t.setEffectiveWeight(1)}this.cur=o,o.startsWith(`cmu`)&&(this.cmuIn=o===`cmuFace`?Math.max(.1,e.cmu??0):Ma.in,this.cmuNew=o===`cmuBack`,this.cmuD[0]=this.cmuD[1]=0,this.cmuTot=NaN)}this.act(o).time=s,this.w=o.startsWith(`cmu`)?t>0?Math.min(1,this.w+t/this.cmuIn):this.w:t>0?Math.min(1,this.w+t/Ao):this.w||1}else this.cur.startsWith(`cmu`)?t>0&&(this.w=Math.max(0,this.w-t/(this.cur===`cmuFace`?Ma.outFace:Ma.out))):this.w=t>0?Math.max(0,this.w-t/(this.offFor>0?this.offFor:jo)):Bo.on?this.w:0;if(this.w<=0){if(this.offFor=0,this.now=``,this.cmuYaw=0,this.cur){for(let e of this.acts.values())e.stop();this.cur=``}return this.feet(e,t,0)}this.cur&&(this.act(this.cur).time=o===this.cur?s:this.act(this.cur).time),this.mixer.update(t),this.now=this.cur;let c=this.m,l=this.parts,u=this.cur.startsWith(`cmu`),d=u?$s(this.w):this.w*(1-this.own);if(d<=1e-4)return this.now=``,this.feet(e,t,0);this.cmuNew&&(this.cmuNew=!1,G.copy(l.get(`hips`).position),this.cmuD[0]=c.hips.position.x-G.x,this.cmuD[1]=c.hips.position.z-G.z);let f=0,p=0,m=!1;if(!(this.probeT>=0)){if(e.state===`attack`&&!e.armed&&fo[e.clip]&&fo[e.clip]===this.cur&&n?.head){let r=this.fist,i=po[this.cur],a=so(this.cur),o=n.head.x-e.x,s=n.head.z-e.z,l=Math.cos(-e.yaw),u=Math.sin(-e.yaw),d=c.hips.position.y,p=this.fistAt(this.cur,a,i,d,Uo),m=Go.copy(this.shoulderAt);if(Yo.set(o*l+s*u,n.head.y-c.root.position.y,-o*u+s*l),r.t.copy(Yo).sub(Wo.copy(Yo).sub(m).normalize().multiplyScalar(ho.r)),n.parts){let t=n.parts,i=(t,n)=>n.set((t.x-e.x)*l+(t.z-e.z)*u,t.y-c.root.position.y,-(t.x-e.x)*u+(t.z-e.z)*l),a=r.t.distanceTo(m),o=Math.ceil(a/.01);for(let e=0;e<t.length;e+=3)i(t[e],go[e/3]),i(t[e+1],_o[e/3]);let s=-1;for(let e=Math.round(o*.3);e<=o&&s<0;e++){Uo.copy(m).lerp(r.t,e/o);for(let n=0;n<t.length&&s<0;n+=3){let r=go[n/3],i=_o[n/3],a=vo.copy(i).sub(r),o=a.lengthSq(),c=o>1e-9?Math.max(0,Math.min(1,yo.copy(Uo).sub(r).dot(a)/o)):0;yo.copy(r).addScaledVector(a,c).distanceTo(Uo)<t[n+2].x+ho.fist&&(s=e)}}s>=0&&r.t.copy(m).lerp(Uo.copy(r.t),Math.max(0,s-1)/o)}(r.key!==e.clip+`:`+this.cur||e.st<.02)&&(r.key=e.clip+`:`+this.cur,r.lh=p.distanceTo(m),r.l0=this.fistAt(this.cur,0,i,d,Uo).distanceTo(this.shoulderAt)),Wo.copy(r.t).sub(m);let h=Math.max(.5,-Wo.z/(Wo.length()||1)),g=Math.max(-ho.back,Math.min(ho.most,(Wo.length()-r.lh)/h));r.on?t>0&&(r.fwd+=(g-r.fwd)*Math.min(1,t*18)):r.fwd=g,r.on=!0;let _=e.hitU>0?e.hitU:1+(e.touch??.5),v=e.u<_?$s(e.u/_):1-.5*$s(Math.min(1,(e.u-_)/(3-_)));f=r.last=r.fwd*v}else if(this.fist.on&&po[this.cur]!==void 0)t>0&&(this.fist.last-=this.fist.last*Math.min(1,t*10)),f=this.fist.last;else if(e.state===`attack`&&this.A[e.clip]&&n&&n.shield&&this.cur===this.A[e.clip]){let r=e.clip+`:`+this.cur,i=n.shield.x-e.x,a=n.shield.z-e.z,o=Math.cos(-e.yaw),s=Math.sin(-e.yaw),c=i*o+a*s,l=-i*s+a*o,u=Math.hypot(c,l)||1,d=c*(1-zo/u),m=l*(1-zo/u),h=(e,t)=>{let n=Math.hypot(e.x,e.z),r,i;if(n>Math.abs(d)+.001){let t=-Math.sqrt(n*n-d*d);r=t-m,i=Math.atan2(d,t)-Math.atan2(e.x,e.z)}else r=u-zo-n,i=Math.atan2(-c,-l)-Math.atan2(-e.x,-e.z);t[0]=r,t[1]=Math.atan2(Math.sin(i),Math.cos(i))},g=so(this.cur),_=[0,0],v=g,y=99;for(let e=g-.12;e<=g+.04;e+=1/240){let t=this.spotAt(this.cur,e,Uo);if(t.z>-.3)continue;h(t,_);let r=Math.abs(t.y-n.shield.y)+.8*Math.abs(e-g)+3*Math.max(0,Math.abs(_[0])-Vo.fwd)+3*Math.max(0,Math.abs(_[1])-Vo.yaw);r<y&&(y=r,v=e)}this.warp.key!==r||!(this.meetH>0)?this.meetH=v:t>0&&(this.meetH+=(v-this.meetH)*Math.min(1,t*18)),h(this.spotAt(this.cur,this.meetH,Uo),_);let b=Math.max(-Vo.most,Math.min(Vo.most,_[0])),x=Math.max(-Vo.turn,Math.min(Vo.turn,_[1]));if(this.warp.key!==r)this.warp.key=r,this.warp.fwd=b,this.warp.yaw=x;else if(t>0){let e=Math.min(1,t*18);this.warp.fwd+=(b-this.warp.fwd)*e,this.warp.yaw+=(x-this.warp.yaw)*e}let S=e.hitU>0?e.hitU:1+(e.touch??.5),C=e.u<S?$s(e.u/S):1-.5*$s(Math.min(1,(e.u-S)/(3-S)));f=this.warp.fwd*C,p=this.warp.yaw*C,this.warp.f=f,this.warp.y=p}else if(this.great&&e.state===`attack`&&this.A[e.clip]&&n&&this.cur===this.A[e.clip]&&this.steel.key!==e.clip+`:`+this.cur){let r=e.clip+`:`+this.cur+`:b`,i=n.x-e.x,a=n.z-e.z,o=Math.cos(-e.yaw),s=Math.sin(-e.yaw),c=this.clearOf(this.cur,i*o+a*s,-i*s+a*o);this.warp.key===r?t>0&&(this.warp.fwd+=(c-this.warp.fwd)*Math.min(1,t*18)):(this.warp.key=r,this.warp.fwd=c,this.warp.yaw=0,this.gsEase=0),t>0&&(this.gsEase+=t);let l=e.hitU>0?e.hitU:1+(e.touch??.5),u=e.u<l?$s(e.u/l):1-$s(Math.min(1,Math.max(0,e.u-Co.hold)/(3-Co.hold))),d=this.warp.fwd*u;f=!this.gsCarry||this.gsEase>To.secs?d:t>0?this.warp.f+(d-this.warp.f)*Math.min(1,t*To.rate):this.warp.f,this.warp.f=f,this.warp.y=0,m=!0}else if(e.state===`attack`&&this.warp.key===e.clip+`:`+this.cur&&this.cur){let e=this.bite.t<this.bite.hold+.08;if(t>0&&!e){let e=Math.min(1,t*10);this.warp.f-=this.warp.f*e,this.warp.y-=this.warp.y*e,this.meetH>0&&(this.meetH+=(so(this.cur)-this.meetH)*e)}f=this.warp.f,p=this.warp.y}else this.warp.key=``,this.meetH=0,this.fist.on=!1,this.fist.key=``}this.gsCarry=m;let h=0;if(u){let r=this.act(this.cur).time,i=Ma.up[this.cur]??9,a=$s((r-i)/(Ma.turn[this.cur]??1)),o=n?Qs(Math.atan2(-(n.x-e.x),-(n.z-e.z))-e.yaw):0;G.set(0,0,-1).applyQuaternion(l.get(`hips`).quaternion);let s=Math.atan2(G.x,G.z);if(r>=i&&!Number.isFinite(this.cmuTot)&&(this.cmuTot=Qs((Pa[this.cur]??0)+o+this.guardYaw),this.cmuDl=o,this.cmuNow=s,this.cmuV=0),Number.isFinite(this.cmuTot)){let e=Math.PI+this.guardYaw+o-this.cmuDl;this.cmuNow=s+Qs(this.cmuNow-s);let n=e-this.cmuNow-Math.round((e-this.cmuNow)/(Math.PI*2))*Math.PI*2;if(t>0){let e=Math.sign(n)*Math.min(Ma.rateMax,Math.sqrt(2*Ma.acc*Math.abs(n))),r=Ma.acc*t;this.cmuV+=Math.max(-r,Math.min(r,e-this.cmuV));let i=this.cmuV*t;this.cmuNow+=Math.abs(i)>Math.abs(n)&&Math.sign(i)===Math.sign(n)?n:i}p=Qs(this.cmuNow-s)}h=a}this.cmuYaw=u?p:0,Qo.setFromAxisAngle(es,p);let g=(e,t)=>t.copy(Qo).multiply(e.quaternion),_=c.hips.quaternion.clone().multiply(c.chest.quaternion),v=_.clone().multiply(c.head.quaternion),y=0;if(this.shk.t<Ho.secs){let t=Math.min(this.shk.t,Ho.secs),n=t/Ho.secs;y=this.shk.k*(t/Ho.rise)*Math.exp(1-t/Ho.rise)*(1-n)*(1-n);let r=Math.cos(-e.yaw),i=Math.sin(-e.yaw);Wo.set(this.shk.wx*r+this.shk.wz*i,0,-this.shk.wx*i+this.shk.wz*r),Wo.lengthSq()<1e-8?Wo.set(0,0,1):Wo.normalize()}let b=this.shk.parry;y>0?Ko.setFromAxisAngle(G.crossVectors(es,Wo).normalize(),Ho.trunk*y*(b?-.4:1)):Ko.identity(),G.copy(l.get(`hips`).position).applyQuaternion(Qo),G.z-=f,e.state===`kneel`&&!(e.lie&&u)&&(G.x*=Po,G.z*=Po),u&&(G.x+=this.cmuD[0]*(1-h),G.z+=this.cmuD[1]*(1-h)),y>0&&!b&&G.addScaledVector(Wo,Ho.hips*y);let x=Ja.on&&(this.cur===`block`||this.cur===`blockIdle`)||ho.legs&&po[this.cur]!==void 0;x&&(G.y=c.hips.position.y),c.hips.position.lerp(G,d);let S=e.state===`hit`?d*.5:d;c.hips.quaternion.slerp(g(l.get(`hips`),Xo),S),c.hips.updateMatrix();let C=(e,t,n,r)=>{Zo.copy(r).slerp(g(e,Xo),S),y>0&&Zo.premultiply(Ko),n.quaternion.copy(t).invert().multiply(Zo)},w=c.hips.quaternion.clone();C(l.get(`chest`),w,c.chest,_),c.chest.updateMatrix();let T=w.clone().multiply(c.chest.quaternion);C(l.get(`head`),T,c.head,v),$o.multiplyMatrices(c.hips.matrix,c.chest.matrix);for(let t=0;t<2;t++){let n=t===0?-1:1,o=t===0?`L`:`R`,s=c.upper[t],u=c.fore[t],f=c.hand[t];if(s.position.set(n*V.shoulderX,V.shoulderY,0).applyMatrix4($o),s.quaternion.slerp(g(l.get(`upper`+o),Xo),d),u.position.copy(s.position).add(G.set(0,-V.upper,0).applyQuaternion(s.quaternion)),u.quaternion.slerp(g(l.get(`fore`+o),Xo),d),f.position.copy(u.position).add(G.set(0,-V.fore,0).applyQuaternion(u.quaternion)),f.quaternion.slerp(g(l.get(`hand`+o),Xo),d),this.fist.on&&t===po[this.cur]&&this.fist.lh>this.fist.l0+.05){let e=Yo.copy(mo[t]).applyQuaternion(f.quaternion).add(f.position).sub(s.position),n=e.length(),r=this.act(this.cur).time,i=so(this.cur),a=$s((n-this.fist.l0)/(this.fist.lh-this.fist.l0))*(r>=i?1:$s(1-(i-r)/(ho.ramp*i)));if(Go.copy(this.fist.t).sub(s.position),a>0&&n>.001&&Go.lengthSq()>1e-6){Zo.setFromUnitVectors(e.normalize(),Go.normalize());let t=2*Math.acos(Math.min(1,Math.abs(Zo.w))),n=a*d*Math.min(t,ho.turn)/Math.max(t,1e-6);Zo.slerpQuaternions(Ya,Zo,n),s.quaternion.premultiply(Zo),u.quaternion.premultiply(Zo),f.quaternion.premultiply(Zo),u.position.copy(s.position).add(G.set(0,-V.upper,0).applyQuaternion(s.quaternion)),f.position.copy(u.position).add(G.set(0,-V.fore,0).applyQuaternion(u.quaternion))}}if(po[this.cur]!==void 0){let e=Uo.set(0,V.neck+.125,0).applyMatrix4($o),t=Yo.copy(f.position).sub(e),n=t.length();if(n<ho.clear&&n>1e-4){let n=Go.copy(f.position).sub(s.position),r=vo.copy(e).addScaledVector(t.normalize(),ho.clear).sub(s.position);Zo.setFromUnitVectors(n.normalize(),r.normalize()),s.quaternion.premultiply(Zo),u.quaternion.premultiply(Zo),f.quaternion.premultiply(Zo),u.position.copy(s.position).add(G.set(0,-V.upper,0).applyQuaternion(s.quaternion)),f.position.copy(u.position).add(G.set(0,-V.fore,0).applyQuaternion(u.quaternion))}}if(t===1&&this.bite.back>0&&e.state===`attack`&&this.cur===this.A[e.clip]){if(a){let e=so(this.cur),t=this.spotAt(this.cur,e,new L),n=this.shoulderAt.clone(),r=this.spotAt(this.cur,Math.max(0,e-.03),new L);this.backAxis.crossVectors(t.clone().sub(n),t.clone().sub(r)).normalize()}let e=this.bite.t-this.bite.hold;if(e>0&&e<.2&&this.backAxis.lengthSq()>.5){let t=this.bite.back*(e/.035)*Math.exp(1-e/.035);Zo.setFromAxisAngle(G.copy(this.backAxis).applyQuaternion(Qo),-t),s.quaternion.premultiply(Zo),u.quaternion.premultiply(Zo),f.quaternion.premultiply(Zo),u.position.copy(s.position).add(G.set(0,-V.upper,0).applyQuaternion(s.quaternion)),f.position.copy(u.position).add(G.set(0,-V.fore,0).applyQuaternion(u.quaternion))}}let p=null;if(t===0&&y>0&&b){Yo.copy(f.position).sub(s.position);let e=Yo.length()||.5;b?G.copy(Wo).negate().addScaledVector(Go.set(-1,0,0),.6).normalize():G.copy(Wo).addScaledVector(es,.35).normalize();let t=(b?Ho.parryArm:Ho.arm)*y/e;G.crossVectors(Yo,G),G.lengthSq()>1e-8&&(p=qo.setFromAxisAngle(G.normalize(),t),s.quaternion.premultiply(p),u.quaternion.premultiply(p),f.quaternion.premultiply(p),u.position.copy(s.position).add(G.set(0,-V.upper,0).applyQuaternion(s.quaternion)),f.position.copy(u.position).add(G.set(0,-V.fore,0).applyQuaternion(u.quaternion)))}t===0&&!r&&(c.shield.quaternion.slerp(g(l.get(`shield`),Xo),d),p&&c.shield.quaternion.premultiply(p),Yo.set(0,0,-1).applyQuaternion(c.shield.quaternion),G.set(0,-1,0).applyQuaternion(u.quaternion),c.shield.position.copy(u.position).addScaledVector(G,V.fore*.62).addScaledVector(Yo,.07)),i||(c.pauldron[t].position.set(n*(V.shoulderX+.012),V.shoulderY+.03,0).applyMatrix4($o),c.pauldron[t].quaternion.copy(T).slerp(s.quaternion,.3))}this.great&&this.twoHands();let E=9,D=[];for(let e=0;e<2;e++){let t=e===0?-1:1,n=e===0?`L`:`R`,r=c.thigh[e],i=c.shin[e],a=c.foot[e];if(r.position.set(t*V.hipX,-V.hipDrop,0).applyMatrix4(c.hips.matrix),x){this.reach(e,Ya,Yo.copy(a.position)),D.push(a.position);continue}if(u){Xa.copy(r.quaternion).invert().multiply(i.quaternion),Za.copy(i.quaternion).invert().multiply(a.quaternion);let e=g(l.get(`thigh`+n),Jo),t=g(l.get(`shin`+n),Xo);io(Xa,Zo.copy(e).invert().multiply(t),d),Za.slerp(Zo.copy(l.get(`shin`+n).quaternion).invert().multiply(l.get(`foot`+n).quaternion),Math.min(1,d*ao)),r.quaternion.slerp(e,d),i.quaternion.copy(r.quaternion).multiply(Xa),i.position.copy(r.position).add(G.set(0,-V.thigh,0).applyQuaternion(r.quaternion)),Yo.copy(i.position).add(G.set(0,-V.shin,0).applyQuaternion(i.quaternion)),a.quaternion.copy(i.quaternion).multiply(Za)}else r.quaternion.slerp(g(l.get(`thigh`+n),Xo),d),i.position.copy(r.position).add(G.set(0,-V.thigh,0).applyQuaternion(r.quaternion)),i.quaternion.slerp(g(l.get(`shin`+n),Xo),d),Yo.copy(i.position).add(G.set(0,-V.shin,0).applyQuaternion(i.quaternion)),a.quaternion.slerp(g(l.get(`foot`+n),Xo),d);a.position.copy(Yo).sub(G.copy(ts).applyQuaternion(a.quaternion)),D.push(a.position),E=Math.min(E,a.position.y,Yo.y-V.ankleUp)}let O=0,k=e.state===`kneel`,A=u&&!e.lie;if(x)O=0;else if(!k&&!A)O=-E;else{O=A&&!this.ownLegs(e)?-E:Math.max(0,-E),G.set(0,0,0).applyMatrix4(c.hips.matrix),O=Math.max(O,.2-G.y),G.set(0,.25,0).applyMatrix4($o),O=Math.max(O,.22-G.y),G.set(0,V.neck+.125,0).applyMatrix4($o),O=Math.max(O,.17-G.y);for(let e=0;e<2;e++)O=Math.max(O,.11-c.shin[e].position.y,.045-c.hand[e].position.y)}if(O*=u?1:d,Math.abs(O)>1e-5){c.hips.position.y+=O,c.hips.updateMatrix();for(let e of[...c.upper,...c.fore,...c.hand,...c.thigh,...c.shin,...c.foot])e.position.y+=O;if(!i)for(let e of c.pauldron)e.position.y+=O;r||(c.shield.position.y+=O)}if(u)this.hands(t,r);else for(let e of this.hd)e.mode=`free`;return u&&e.armed?this.bladeUp(t):this.bH=null,this.feet(e,t,d),!0}hd=[0,1].map(()=>({mode:`free`,p:new L,from:new L,e:0}));hands(e,t){let n=this.m,r=n.root;r.updateMatrixWorld(!0);let i=Xo.copy(r.quaternion).invert();for(let a=0;a<2;a++){let o=this.hd[a],s=n.upper[a],c=n.fore[a],l=n.hand[a],u=is.copy(l.position).applyQuaternion(r.quaternion).add(r.position);if(o.mode===`free`){u.y<rs.on&&(o.mode=`lock`,o.p.copy(u));continue}o.mode===`lock`&&(o.p.y=Math.min(o.p.y,Math.max(rs.low,u.y)),(u.y>o.p.y+rs.rise||Math.hypot(u.x-o.p.x,u.z-o.p.z)>rs.far)&&(o.mode=`step`,o.from.copy(o.p),o.e=0));let d=as;if(o.mode===`lock`)d.copy(o.p);else{e>0&&(o.e=Math.min(1,o.e+e/rs.step));let t=$s(o.e);d.copy(o.from).lerp(u,$s((o.e-.15)/.7)),d.y=Math.max(d.y,o.from.y+(u.y-o.from.y)*t+rs.high*Math.sqrt(Math.sin(Math.PI*o.e))),o.e>=1&&(d.copy(u),u.y<rs.on?(o.mode=`lock`,o.p.copy(u)):o.mode=`free`)}d.sub(r.position).applyQuaternion(i);let f=s.position,p=V.upper,m=V.fore,h=os.copy(d).sub(f),g=h.length();if(g<1e-5)continue;o.mode===`lock`&&g>p+m+rs.reach&&(o.mode=`step`,o.from.copy(o.p),o.e=0),h.divideScalar(g),g=Math.max(Math.abs(p-m)+.001,Math.min(p+m-1e-4,g));let _=ss.copy(c.position).sub(f);_.addScaledVector(h,-_.dot(h)),_.lengthSq()<1e-8&&_.set(0,0,1).applyQuaternion(s.quaternion).addScaledVector(h,-h.dot(cs.set(0,0,1).applyQuaternion(s.quaternion))),_.normalize();let v=(p*p-m*m+g*g)/(2*g),y=Math.sqrt(Math.max(0,p*p-v*v)),b=cs.copy(f).addScaledVector(h,v).addScaledVector(_,y),x=Zo.copy(l.quaternion);ls.set(0,-1,0).applyQuaternion(s.quaternion),s.quaternion.premultiply(Ko.setFromUnitVectors(ls,us.copy(b).sub(f).normalize())),c.position.copy(b);let S=us.copy(f).addScaledVector(h,g);ls.set(0,-1,0).applyQuaternion(c.quaternion),c.quaternion.premultiply(Ko.setFromUnitVectors(ls,os.copy(S).sub(b).normalize())),l.position.copy(S),l.quaternion.copy(x),a===0&&!t&&(Yo.set(0,0,-1).applyQuaternion(n.shield.quaternion),G.set(0,-1,0).applyQuaternion(c.quaternion),n.shield.position.copy(c.position).addScaledVector(G,V.fore*.62).addScaledVector(Yo,.07))}}shiftGrip(e){let t=this.m.hand[1],n=t.parent;n.updateWorldMatrix(!0,!1);let r=n.localToWorld(gs.copy(t.position)).add(e);n.worldToLocal(r),this.bend(1,r,vs.copy(t.position)),this.twoHands()}turnGrip(e){let t=this.m.hand[1],n=t.parent;n.updateWorldMatrix(!0,!1),n.getWorldQuaternion(ys),t.quaternion.premultiply(bs.copy(ys).invert().multiply(e).multiply(ys)),this.twoHands()}armsKept=[];keepArms(e){let t=this.m,n=this.armsKept,r=0;for(let i=0;i<2;i++)for(let a of[t.upper[i],t.fore[i],t.hand[i]])e?(n[r++]=a.position.x,n[r++]=a.position.y,n[r++]=a.position.z,n[r++]=a.quaternion.x,n[r++]=a.quaternion.y,n[r++]=a.quaternion.z,n[r++]=a.quaternion.w):(a.position.set(n[r],n[r+1],n[r+2]),a.quaternion.set(n[r+3],n[r+4],n[r+5],n[r+6]),r+=7)}twoHands(){let e=this.m,t=e.hand[1],n=e.upper[0].position,r=(V.upper+V.fore)*So.reach,i=xs.set(0,1,0).applyQuaternion(t.quaternion).normalize(),a=e.hold?.at??0,o=Math.min(a,-So.fist),s=Math.min(-So.fist,0),c=Math.max(o,Math.min(s,Ss.copy(n).sub(t.position).dot(i))),l=a,u=e=>Ss.copy(t.position).addScaledVector(i,e).distanceTo(n);if(u(a)>r){let e=Math.sign(c-a)*.005;for(l=a;Math.abs(c-l)>.005&&u(l)>r;l+=e);}let d=Ss.copy(t.position).addScaledVector(i,l),f=d.distanceTo(n)-r;f>0&&(Cs.copy(n).sub(d).normalize().multiplyScalar(f),t.position.add(Cs),d.add(Cs),this.bend(1,t.position)),this.gripGap=Math.max(0,d.distanceTo(n)-r);let p=this.bend(0,d),m=Es.copy(p).negate();m.addScaledVector(i,-m.dot(i)),m.lengthSq()<1e-8&&m.set(0,1,0).addScaledVector(i,-i.y),m.normalize(),e.hand[0].quaternion.setFromRotationMatrix(As.makeBasis(i,m,ws.crossVectors(i,m)))}bend(e,t,n){let r=this.m,i=r.upper[e],a=r.fore[e],o=r.hand[e],s=i.position,c=V.upper,l=V.fore,u=Cs.copy(t).sub(s),d=u.length()||1e-5;u.divideScalar(d);let f=Math.max(Math.abs(c-l)+.001,Math.min(c+l-1e-4,d)),p=ws.copy(a.position).sub(s);n&&(_s.copy(n).sub(s).normalize(),p.addScaledVector(_s,-p.dot(_s)),p.lengthSq()<4e-4&&p.set(e===0?-.4:.4,-1,.2)),p.addScaledVector(u,-p.dot(u)),p.lengthSq()<1e-8&&p.set(0,-.3,1).addScaledVector(u,-u.dot(p)),p.normalize();let m=(c*c-l*l+f*f)/(2*f),h=Math.sqrt(Math.max(0,c*c-m*m)),g=Ts.copy(s).addScaledVector(u,m).addScaledVector(p,h);Es.set(0,-1,0).applyQuaternion(i.quaternion),i.quaternion.premultiply(ks.setFromUnitVectors(Es,Ds.copy(g).sub(s).normalize())),a.position.copy(g);let _=Ds.copy(s).addScaledVector(u,f);Es.set(0,-1,0).applyQuaternion(a.quaternion);let v=Os.copy(_).sub(g).normalize();return a.quaternion.premultiply(ks.setFromUnitVectors(Es,v)),o.position.copy(_),v}bH=null;bladeUp(e){let t=this.m,n=t.hand[1];if(!t.sword||!t.bladeTip)return;t.root.updateMatrixWorld(!0);let r=t.bladeTip.getWorldPosition(fs).sub(n.getWorldPosition(hs)).applyQuaternion(qo.copy(t.root.quaternion).invert()),i=r.length();if(i<.2)return;let a=ps.copy(r).divideScalar(i),o=n.position.y,s=Math.hypot(a.x,a.z);if(this.bH||=new L(0,0,-1),s>.35&&(this.bH.lerp(ms.set(a.x/s,0,a.z/s),e>0?Math.min(1,e*8):0),this.bH.y=0,this.bH.lengthSq()<1e-6&&this.bH.set(a.x,0,a.z),this.bH.normalize()),o+a.y*i>=ds)return;let c=Math.asin(Math.max(-1,Math.min(1,(ds-o)/i))),l=Math.cos(c);Ko.setFromUnitVectors(a,ms.set(this.bH.x*l,Math.sin(c),this.bH.z*l)),n.quaternion.premultiply(Ko)}cmuIn=Ma.in;cmuNew=!1;cmuD=[0,0];cmuTot=NaN;cmuDl=0;cmuNow=0;cmuV=0;guardYaw=-.95;cmuYaw=0;ft={on:!1,rx:0,rz:0,sp:0,lift:0,f:[0,1].map(()=>({mode:`free`,p:new L,from:new L,to:new L,e:0,dur:.25,yaw:0,yawFrom:0}))};ownLegs(e){let t=Ia&&e.state===`down`&&(e.cmu??-1)>=0&&this.cur.startsWith(`cmu`)?Fa[this.cur]:void 0;return!!t&&this.act(this.cur).time>=t[0]&&this.act(this.cur).time<t[1]}feet(e,t,n){let r=this.ft,i=this.m,a=e.state===`down`&&(e.cmu??-1)>=0||Eo.on&&this.great&&e.state===`attack`&&this.cur===Do.l3&&n>0;t>0&&(r.sp=Math.hypot(e.x-r.rx,e.z-r.rz)/t,r.rx=e.x,r.rz=e.z);let o=r.sp;if(!a&&!r.on)return n>0;if(!r.on){r.on=!0,r.lift=0;for(let e of r.f)e.mode=`free`}let s=a&&e.clip!==`face`&&e.st<(e.cmu??0)&&!this.cur.startsWith(`cmu`),c=s?La.thrown*(e.st<.05?Math.max(0,Math.min(1,(o-La.slow)/(La.fast-La.slow))):1):0;t>0&&(r.lift=c>r.lift?c:Math.max(c,r.lift-La.down*t));let l=!a&&!this.cur.startsWith(`cmu`),u=!a&&n>.03,d=l||!a&&!u,f=a&&i.hips.position.y>Ka.hips&&this.cur.startsWith(`cmu`),p=Na&&i.hips.position.y>Ka.hips&&!(this.great&&this.cur.startsWith(`gs`)),m=$s((i.hips.position.y-Ka.hips)/.15),h=d?La.settle:f?Ka.far:La.far,g=i.root,_=[!1,!1];if(this.ownLegs(e)){for(let e of r.f)e.mode=`free`;return!0}for(let e=0;e<2;e++){let n=r.f[e],a=i.foot[e],o=r.f[1-e],c=Us.copy(a.position).applyQuaternion(g.quaternion).add(g.position),v=Is.copy(g.quaternion).multiply(a.quaternion),y=js(v),b=Ws;if(r.lift>1e-4||s?(n.mode=`free`,b.copy(c),b.y=Math.max(b.y,r.lift)):n.mode===`free`&&(b.copy(c),c.y<(f?Ka.plant:La.plant)&&(n.mode=`lock`,n.p.copy(c),n.yaw=y)),n.mode===`lock`){n.p.y=Math.min(n.p.y,Math.max(0,c.y)),f&&t>0&&(n.p.y=Math.max(0,n.p.y-Ka.down*t)),b.copy(n.p);let e=Math.abs(Qs(n.yaw-y))>(d?La.settleYaw:f?Ka.twist:La.twist),r=Math.hypot(c.x-n.p.x,c.z-n.p.z),i=Qs(y-n.yaw);if(d&&r<=qa.far&&Math.abs(i)<=qa.yaw&&c.y<=n.p.y+La.rise){let e=Math.min(1,qa.move*t/Math.max(1e-6,r));n.p.x+=(c.x-n.p.x)*e,n.p.z+=(c.z-n.p.z)*e,n.yaw+=Math.sign(i)*Math.min(Math.abs(i),qa.turn*t),b.copy(n.p)}else if(!u&&(Math.hypot(c.x-n.p.x,c.z-n.p.z)>h||c.y>n.p.y+La.rise||e)&&(o.mode!==`step`||l||c.y>n.p.y+La.rise)){let e=Math.hypot(c.x-n.p.x,c.z-n.p.z);n.mode=`step`,n.from.copy(n.p),n.e=0,n.dur=Math.max(La.step[0],Math.min(La.step[1],e/.9)),n.yawFrom=n.yaw}}if(n.mode===`step`){t>0&&(n.e=Math.min(1,n.e+t/n.dur)),(n.e<.6||c.y>La.plant+.03)&&n.to.copy(c);let e=$s((n.e-.1)/.75);b.copy(n.from).lerp(n.to,e),b.y=Math.max(b.y,n.from.y+(n.to.y-n.from.y)*e+La.high*Math.sqrt(Math.sin(Math.PI*n.e))),n.e<.8&&(n.yaw=n.yawFrom+Qs(y-n.yawFrom)*$s((n.e-.25)/.55)),n.e>=1&&(b.copy(n.to),n.to.y<La.plant?(n.mode=`lock`,n.p.copy(n.to)):n.mode=`free`)}let x=!1;if(n.mode!==`free`){let e=Qs(n.yaw-y);(x=Math.abs(e)>1e-5)&&a.quaternion.copy(Ls.copy(g.quaternion).invert().multiply(Rs.setFromAxisAngle(es,e)).multiply(v))}let S=!1;if(p&&n.mode===`lock`){let e=Wa.copy(g.quaternion).multiply(a.quaternion),t=$s((Ba.set(0,1,0).applyQuaternion(e).y-.8)/.15)*m;if(t>0){let n=js(e);e.slerp(Ga.setFromAxisAngle(es,n+Math.PI),t),Ms(e,n),a.quaternion.copy(Ls.copy(g.quaternion).invert().multiply(e)),S=!0}}if(_[e]=n.mode===`free`||n.mode===`lock`&&Math.hypot(c.x-n.p.x,c.z-n.p.z)<=La.settle&&Math.abs(c.y-n.p.y)<=La.settle&&Math.abs(Qs(n.yaw-y))<=La.settleYaw,b.distanceToSquared(c)>1e-8||x||S){let t=Xo.copy(g.quaternion).invert(),r=Ha.copy(b).sub(g.position),o=this.reach(e,t,b.sub(g.position),p,Na);if(S){let n=Ga.copy(i.shin[e].quaternion).invert().multiply(a.quaternion),s=Ba.set(0,0,-1).applyQuaternion(n),c=Math.atan2(s.y,Math.hypot(s.x,s.z));if(c>Ra){let e=Wa.copy(g.quaternion).multiply(a.quaternion),t=js(e);e.multiply(Ga.setFromAxisAngle(Va,-(c-Ra))),Ms(e,t),a.quaternion.copy(Ls.copy(g.quaternion).invert().multiply(e))}Wa.copy(g.quaternion).multiply(a.quaternion);let l=9;for(let e of za)l=Math.min(l,g.position.y+r.y+Ba.copy(e).applyQuaternion(Wa).y);l<0&&(r.y-=l),(c>Ra||l<0)&&(o=this.reach(e,t,Ua.copy(r),p,Na))}o>.01&&n.mode===`lock`&&(n.mode=`step`,n.from.copy(n.p),n.e=0,n.dur=La.step[0],n.yawFrom=n.yaw)}}if(l&&_[0]&&_[1]&&r.lift<=1e-4){r.on=!1;for(let e of r.f)e.mode=`free`}return!0}reach(e,t,n,r=!1,i=!1){let a=this.m,o=a.thigh[e],s=a.shin[e],c=a.foot[e],l=V.thigh,u=V.shin;n.applyQuaternion(t);let d=Gs.copy(ts).applyQuaternion(c.quaternion).add(n),f=o.position,p=Ks.copy(d).sub(f),m=p.length();if(m<1e-5)return 0;p.divideScalar(m);let h=m;m=Math.max(Math.abs(l-u)+.001,Math.min(l+u-1e-4,m));let g=qs.copy(s.position).sub(f);if(g.addScaledVector(p,-g.dot(p)),g.lengthSq()<1e-8&&(g.set(0,0,-1).applyQuaternion(o.quaternion),g.addScaledVector(p,-g.dot(p))),this.great&&Eo.on){let e=g.length(),t=Bs.set(0,0,-1).applyQuaternion(c.quaternion);t.addScaledVector(p,-t.dot(p)),e<Eo.knee&&t.lengthSq()>1e-6&&g.normalize().lerp(t.normalize(),1-e/Eo.knee)}if(g.normalize(),r){let e=$s((zs.set(0,1,0).applyQuaternion(c.quaternion).y-.5)/.35),t=Bs.set(0,0,-1).applyQuaternion(c.quaternion);t.addScaledVector(p,-t.dot(p)),e>0&&t.lengthSq()>1e-6&&t.normalize().dot(g)>-.3&&g.lerp(t,e).normalize()}let _=(l*l-u*u+m*m)/(2*m),v=Math.sqrt(Math.max(0,l*l-_*_)),y=Js.copy(f).addScaledVector(p,_).addScaledVector(g,v);if(r||i){let e=Zs.copy(f).addScaledVector(p,m),t=Ys.copy(f).sub(y).normalize(),n=Xs.copy(g).addScaledVector(t,-g.dot(t)).normalize().negate();o.quaternion.setFromRotationMatrix(Hs.makeBasis(Vs.crossVectors(t,n),t,n));let r=Ys.copy(y).sub(e).normalize(),i=Xs.copy(g).addScaledVector(r,-g.dot(r)).normalize().negate();return s.quaternion.setFromRotationMatrix(Hs.makeBasis(Vs.crossVectors(r,i),r,i)),s.position.copy(y),c.position.copy(e).sub(G.copy(ts).applyQuaternion(c.quaternion)),h-m}Ys.set(0,-1,0).applyQuaternion(o.quaternion),o.quaternion.premultiply(Ko.setFromUnitVectors(Ys,Xs.copy(y).sub(f).normalize())),s.position.copy(y);let b=Zs.copy(f).addScaledVector(p,m);return Ys.set(0,-1,0).applyQuaternion(s.quaternion),s.quaternion.premultiply(Ko.setFromUnitVectors(Ys,Xs.copy(b).sub(y).normalize())),c.position.copy(b).sub(G.copy(ts).applyQuaternion(c.quaternion)),h-m}},rs={reach:.005,on:.052,low:.044,rise:.035,far:.1,step:.16,high:.03},is=new L,as=new L,os=new L,ss=new L,cs=new L,ls=new L,us=new L,ds=.05,fs=new L,ps=new L,ms=new L,hs=new L,gs=new L,_s=new L,vs=new L,ys=new H,bs=new H,xs=new L,Ss=new L,Cs=new L,ws=new L,Ts=new L,Es=new L,Ds=new L,Os=new L,ks=new H,As=new t,js=e=>{let t=Ps.set(0,0,-1).applyQuaternion(e),n=Fs.set(0,1,0).applyQuaternion(e),r=Math.max(-1,Math.min(1,-t.y*3));return Math.atan2(t.x+n.x*r,t.z+n.z*r)},Ms=(e,t)=>{e.premultiply(Ns.setFromAxisAngle(es,Qs(t-js(e))))},Ns=new H,Ps=new L,Fs=new L,Is=new H,Ls=new H,Rs=new H,zs=new L,Bs=new L,Vs=new L,Hs=new t,Us=new L,Ws=new L,Gs=new L,Ks=new L,qs=new L,Js=new L,Ys=new L,Xs=new L,Zs=new L,Qs=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2,$s=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),ec=Number(new URLSearchParams(globalThis.location?.search??``).get(`yuzeykapali`)??0),K=256,tc=255,nc=(e,t)=>(t&tc)<<8|e&tc;function rc(e){let t=e*2654435761>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ic(e,t,n){let r=rc(e),i=new Float32Array(t*n);for(let e=0;e<i.length;e++)i[e]=r();return(e,r)=>{let a=e*t,o=r*n,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c;l=l*l*(3-2*l),u=u*u*(3-2*u);let d=(s%t+t)%t,f=(d+1)%t,p=(c%n+n)%n*t,m=((c+1)%n+n)%n*t;return(i[p+d]*(1-l)+i[p+f]*l)*(1-u)+(i[m+d]*(1-l)+i[m+f]*l)*u}}function ac(e,t,n,r){let i=Array.from({length:r},(r,i)=>ic(e*31+i*17,t<<i,n<<i)),a=0;for(let e=0;e<r;e++)a+=.5**e;return(e,t)=>{let n=0;for(let a=0;a<r;a++)n+=i[a](e,t)*.5**a;return n/a}}var oc=()=>({h:new Float32Array(K*K),r:new Float32Array(K*K),a:new Float32Array(K*K).fill(1)});function sc(e,t){for(let n=0;n<K;n++)for(let r=0;r<K;r++){let[i,a,o]=t(r/K,n/K,r,n),s=nc(r,n);e.h[s]=i,e.r[s]=a,e.a[s]=o}return e}function cc(e,t,n,r){let i=Math.floor(e-n),a=Math.ceil(e+n),o=Math.floor(t-n),s=Math.ceil(t+n);for(let c=o;c<=s;c++)for(let o=i;o<=a;o++){let i=Math.hypot(o-e,c-t);i<=n&&r(nc(o,c),i)}}function lc(e,t,n,r,i){let a=Math.ceil(Math.hypot(n-e,r-t)*1.5),o=-1;for(let s=0;s<=a;s++){let c=nc(Math.round(e+(n-e)*s/a),Math.round(t+(r-t)*s/a));c!==o&&i(c),o=c}}function uc(e,t,n,r,i,a){let o=rc(t);for(let t=0;t<n;t++){let t=o()*K,n=o()*K,s=(o()-.5)*1.6+(o()<.3?1.57:0),c=8+o()*o()*70,l=.4+o()*.6;lc(t,n,t+Math.cos(s)*c,n+Math.sin(s)*c,t=>{e.r[t]+=r*l,e.a[t]*=1+(i-1)*l,e.h[t]-=a*l})}}function dc(e,t,n,r=1){let i=new Uint8Array(K*K*4),a=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let o=0;o<K;o++)for(let s=0;s<K;s++){let c=nc(s,o),l=c*4;i[l]=a(.5+(e[nc(s-1,o)]-e[nc(s+1,o)])*.25*r),i[l+1]=a(.5+(e[nc(s,o-1)]-e[nc(s,o+1)])*.25*r),i[l+2]=a(t[c]),i[l+3]=a(n[c])}let o=new Ft(i,K,K,P);return o.wrapS=o.wrapT=Ue,o.magFilter=_e,o.minFilter=y,o.generateMipmaps=!0,o.anisotropy=ec&2?1:4,o.needsUpdate=!0,o}var fc=(e,t=1)=>dc(e.h,e.r.map(e=>.5+e*.5),e.a.map(e=>e*.5),t);function pc(e,t){let n=ac(t,3,3,3),r=ac(t+1,4,4,4),i=ac(t+2,3,128,2),a=ac(t+3,48,48,2),o=sc(oc(),(t,o)=>{let s=i(t,o)-.5,c=r(t,o)-.5,l=e?Math.max(0,a(t,o)-.75)*3:0;return[n(t,o)*7+s*.25-l*2,s*.5+c*.7+l,1+c*.42+s*.14-l*.5]});if(uc(o,t+5,e?70:110,.45,1.22,.5),e)for(let e of[40,168]){for(let t=0;t<K;t++){for(let n=-3;n<=3;n++){let r=nc(t,e+n),i=1-Math.abs(n)/4;o.h[r]-=2.2*i,o.a[r]*=1-.55*i,o.r[r]+=.3*i}for(let n=4;n<=9;n++){let r=nc(t,e+n);o.h[r]+=1.2*(1-(n-4)/6),o.a[r]*=1.06}}for(let t=16;t<K;t+=32)cc(t,e-12,7.5,(e,t)=>{t<4.6?(o.h[e]+=3.2*Math.sqrt(1-(t/4.6)**2),o.a[e]*=1.12,o.r[e]-=.2):o.a[e]*=.72+.28*((t-4.6)/2.9)})}return o}function mc(){let e=ac(71,9,9,4),t=ac(72,4,4,4),n=ac(73,40,40,2),r=sc(oc(),(r,i)=>{let a=t(r,i),o=Math.max(0,n(r,i)-.6)*3;return[e(r,i)*7-o*2.5,.2+(a-.5)*.9+o*.5,.62+a*.8-o*.4]});return uc(r,74,50,.2,1.3,.6),r}function hc(){let e=oc();e.a.fill(.38),e.r.fill(.3);for(let t=0;t<K/8;t++)for(let n=0;n<K/16;n++){let r=n*16+t%2*8+8,i=t*8+4,a=t%2?1:-1;cc(r,i,9,(t,n)=>{let i=1-((n-6.2)/2.3)**2;if(i<=0)return;let o=(t&tc)-r,s=o>128?o-K:o<-128?o+K:o,c=i*2.6*(.7+.3*a*(s/6.2));c>e.h[t]&&(e.h[t]=c,e.a[t]=.5+.75*i,e.r[t]=.25-.5*i)})}return e}function gc(){let e=ac(91,6,6,3),t=rc(92),n=Array.from({length:16},()=>.9+t()*.2);return sc(oc(),(t,r,i,a)=>{let o=a>>6,s=a&63,c=i+o%2*32,l=c>>6&3,u=(c&63)-31.5,d=Math.abs(u),f=3.4*(1-s/64)+(1-(d/32)**2)*1.2,p=n[o*4+l]*(.92+e(t,r)*.16),m=(e(t,r)-.5)*.4;s<14&&d>18&&(d-18)**2+(14-s)**2>196&&(f=0,p=.5),d>30&&(f-=1.6,p*=.6),s<3&&(p*=1.18),s>54&&(p*=.55+.45*((63-s)/9));let h=s-44,g=Math.hypot(u-9,h),_=Math.hypot(u+9,h);return g<3||_<3?(f-=1.2,p*=.45):Math.abs(h)<1.6&&d<9&&(f+=.9,p*=1.25,m+=.3),[f,m,p]})}function _c(){let e=ac(11,28,28,3),t=ac(12,5,5,3),n=ac(13,5,5,4),r=sc(oc(),(r,i)=>{let a=1-Math.abs(2*e(r,i)-1),o=Math.abs(2*t(r,i)-1),s=o<.05?1-o/.05:0,c=n(r,i);return[a*1.3-s*.8,(c-.5)*.7+s*.2,(.78+c*.42)*(.9+.12*a)*(1-.12*s)]});uc(r,14,30,.2,1.2,.5);for(let e=0;e<K;e++){for(let t=-4;t<=4;t++){let n=nc(e,128+t),i=1-Math.abs(t)/5;r.h[n]-=1.1*i,r.a[n]*=1-.28*i}if(e%14<9)for(let t=-1;t<=1;t++){let n=nc(e,128+t);r.h[n]+=1.6,r.a[n]=1.4,r.r[n]+=.2}}return r}function vc(){let e=ac(21,3,2,2),t=ac(22,5,5,3),n=ac(23,6,96,2);return sc(oc(),(r,i,a,o)=>{let s=Math.cos(Math.PI*a/2)*Math.cos(Math.PI*o/2)+Math.cos(Math.PI*(a+1)/2)*Math.cos(Math.PI*(o+1)/2),c=Math.sin(2*Math.PI*(3*r+(e(r,i)-.5)*.7)),l=Math.sin(2*Math.PI*(7*r+e(i,r)*.9)),u=c*.7+l*.3,d=t(r,i),f=n(r,i)-.5;return[s*.4+u*3.4+f*.6,.1+s*.08,(.9+d*.2)*(1+s*.07+f*.14)*(.93+.1*u)]})}function yc(e){let t=ac(e?41:31,e?80:44,e?3:5,2),n=ac(e?42:32,e?12:7,2,3);return sc(oc(),(r,i)=>{let a=t(r,i),o=n(r,i);return[a*(e?2.4:3.6)+o*(e?3:6),.15+(a-.5)*.3,(e?.72:.66)+a*.4+(o-.5)*(e?.4:.6)]})}function bc(){let e=ac(35,64,22,2),t=ac(36,5,5,3),n=rc(37),r=Array.from({length:64},()=>n());return sc(oc(),(n,i,a,o)=>{let s=Math.floor(o/20),c=o-s*20,l=a+(Math.floor(r[s*5&63]*16)+s%2*8)&255,u=l>>4,d=(l&15)-7.5,f=r[s*16+u&63],p=e(n,i),m=t(n,i),h=20+f*12,g=c+(1-f)*5,_=Math.min(1,g/h),v=r[s*16+u+31&63],y=(6.5+v*4)*(.1+.9*_**.5),b=d-(v-.5)*7*(1-_),x,S;return Math.abs(b)<y?(x=1.6*(1-_)+(1-(b/y)**2)*.9+p*1.5,S=(.74+.4*(1-_))*(.9+f*.2)):(x=.2+p*1.1,S=.62),[x,.1+(p-.5)*.3,S*(.9+m*.2+(p-.5)*.3)]})}function xc(e){let t=ac(51,56,3,3),n=ac(52,2,3,2),r=rc(53),i=Array.from({length:4},()=>.84+r()*.3),a=sc(oc(),(r,a,o)=>{let s=t(r,a),c=Math.sin(2*Math.PI*(r*9+n(r,a)*2.2)),l=o&63,u=s*1.6+c*.3,d=(.8+s*.34+c*.07)*(e?i[o>>6]:1);return e&&(l<2||l>61)&&(u-=2.4,d*=.45),[u,(s-.5)*.5,d]});return uc(a,54,26,.2,1.25,.8),a}function Sc(){let e=ac(61,70,70,2),t=ac(62,5,5,3);return sc(oc(),(n,r)=>[e(n,r)*.7,(t(n,r)-.5)*.5,.94+t(n,r)*.12])}function Cc(){let e=ac(81,5,5,3),t=ac(82,6,6,4),n=ac(83,40,40,2);return sc(oc(),(r,i)=>{let a=Math.abs(2*e(r,i)-1),o=a<.035?1-a/.035:0,s=Math.max(0,n(r,i)-.66)*3;return[t(r,i)*2-o*2-s,.1+s*.4,(.84+t(r,i)*.3)*(1-.5*o)*(1-.3*s)]})}function wc(){let e=oc(),t=new Float32Array(K*K),n=new Float32Array(K*K),r=rc(7),i=ac(8,4,4,4),a=ac(9,30,30,2);for(let t=0;t<K*K;t++){let r=(t&tc)/K,o=(t>>8)/K,s=i(r,o);n[t]=Math.max(0,Math.min(1,(s-.36)/.3))*.85,e.h[t]=a(r,o)*1.5}for(let t=0;t<9;t++){let t=12+r()*20,i=4+r()*4;cc(r()*K,r()*K,t,(r,a)=>{let o=1-a/t;e.h[r]-=i*o*o*(3-2*o),n[r]=Math.min(1,n[r]+.5*o)})}for(let i=0;i<16;i++){let i=r()*K,a=r()*K,o=r()*6.283,s=30+r()*110,c=1.2+r()*1.6,l=Math.ceil(s);for(let r=0;r<=l;r++)cc(i+Math.cos(o)*r,a+Math.sin(o)*r,c+2,(i,a)=>{let o=Math.sin(Math.PI*r/l);a<c?(e.h[i]=Math.min(e.h[i],-3.5*o*(1-a/c)),t[i]=Math.max(t[i],o)):n[i]=Math.max(n[i],.5*o*(1-(a-c)/2))})}let o=rc(10);for(let n=0;n<150;n++){let n=o()*K,r=o()*K,i=o()*6.283,a=6+o()*40;lc(n,r,n+Math.cos(i)*a,r+Math.sin(i)*a,n=>{t[n]=Math.max(t[n],.65),e.h[n]-=.8})}return dc(e.h,t,n)}var Tc={plate:{make:()=>fc(pc(!0,1)),tile:2.1,bump:.75,rough:.34,tone:.9},steel:{make:()=>fc(pc(!1,4)),tile:2.6,bump:.6,rough:.3,tone:.8},enamel:{make:()=>fc(pc(!1,4)),tile:2.6,bump:.4,rough:.2,tone:.45},rough:{make:()=>fc(mc()),tile:3,bump:.9,rough:.5,tone:.9},mail:{make:()=>fc(hc()),tile:5.6,bump:1.1,rough:.6,tone:1},scale:{make:()=>fc(gc()),tile:4.4,bump:1.1,rough:.5,tone:1},leather:{make:()=>fc(_c()),tile:3.3,bump:.9,rough:.5,tone:1},cloth:{make:()=>fc(vc()),tile:3.1,bump:.8,rough:.5,tone:1},fur:{make:()=>fc(yc(!1)),tile:3.4,bump:1.1,rough:.5,tone:1},pelt:{make:()=>fc(bc()),tile:3.2,bump:1.1,rough:.5,tone:1},hair:{make:()=>fc(yc(!0)),tile:4.6,bump:1,rough:.5,tone:1},wood:{make:()=>fc(xc(!0)),tile:2.6,bump:.9,rough:.5,tone:1},paint:{make:()=>fc(xc(!0)),tile:2.6,bump:.8,rough:.4,tone:.55},skin:{make:()=>fc(Sc()),tile:4,bump:.5,rough:.5,tone:1},bone:{make:()=>fc(Cc()),tile:3.6,bump:.8,rough:.5,tone:1}},Ec=new Map;function Dc(e){let t=e===`enamel`?`steel`:e===`paint`?`wood`:e,n=Ec.get(t);return n||(n=Tc[e].make(),Ec.set(t,n)),n}var Oc=null,kc=null;function Ac(){return Oc||(Oc=new Ft(new Uint8Array([128,128,128,128]),1,1,P),Oc.needsUpdate=!0),Oc}var jc={uRim:{value:new Se(0,0,0,0)},uDamage:{value:null},uSkyTo:{value:new Se(1,1,1,0)}},Mc=new Set,Nc=null,Pc=1;function Fc(e,t,n,r=null){let i=!!e!=!!Nc;if(Nc=e,Pc=t,!r)jc.uSkyTo.value.set(1,1,1,0);else{let e=new I(r.colour),t=.2126*e.r+.7152*e.g+.0722*e.b;jc.uSkyTo.value.set(e.r/t,e.g/t,e.b/t,r.amount)}jc.uRim.value.set(n.r,n.g,n.b,1);for(let n of Mc)n.envMap=e,n.envMapIntensity=t*n.shine,i&&(n.needsUpdate=!0)}var Ic=`varying vec3 vGp; varying vec3 vGn; varying mat3 vGm;
#ifdef USE_GAO
attribute float _ao; varying float vAo;
#endif
#if defined( USE_SWAY ) || defined( USE_FLARE )
attribute float _sway; uniform vec4 uSway;
#endif
#ifdef USE_FADE
attribute float _fade; varying float vFade;
#endif
`,Lc=`
#ifdef USE_SWAY
// (a ripple across it, uSway.w its phase: never past where the spring is, only short of it)
transformed += uSway.xyz * ( pow( _sway, 1.5 ) * ( 0.8 + 0.2 * sin( transformed.x * 15.0 + transformed.y * 6.0 + uSway.w ) ) );
#endif
#ifdef USE_FLARE
{
  float sw = pow( _sway, 1.3 ), l = length( transformed.xz );
  vec2 r = l > 1e-4 ? transformed.xz / l : vec2( 0.0 );
  float o = ( max( 0.0, dot( r, uSway.xy ) ) + uSway.z ) * sw;
  transformed.xz += r * o; transformed.y += o * 0.35;
}
#endif
`,Rc=`
vGp = position; vGn = normal;
#ifdef USE_SKINNING
vGm = normalMatrix * mat3( skinMatrix );
#else
vGm = normalMatrix;
#endif
#ifdef USE_GAO
vAo = _ao;
#endif
#ifdef USE_FADE
vFade = _fade;
#endif
`,zc=`uniform sampler2D uGrain; uniform sampler2D uDamage; uniform vec4 uGrainP; uniform float uWear; uniform float uNick; uniform vec4 uRim; uniform vec4 uSkyTo;
varying vec3 vGp; varying vec3 vGn; varying mat3 vGm;
#ifdef USE_GAO
varying float vAo;
#endif
#ifdef USE_FADE
varying float vFade; uniform vec3 uFadeTo;
float fHash( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
float fNoise( vec3 x ) {
  vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( mix( fHash( i ), fHash( i + vec3( 1, 0, 0 ) ), f.x ), mix( fHash( i + vec3( 0, 1, 0 ) ), fHash( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
              mix( mix( fHash( i + vec3( 0, 0, 1 ) ), fHash( i + vec3( 1, 0, 1 ) ), f.x ), mix( fHash( i + vec3( 0, 1, 1 ) ), fHash( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z );
}
#endif
vec3 gSlope = vec3( 0.0 ); float gRough = 0.0;
void grainAt( sampler2D t, vec3 p, vec3 w, out vec4 c, out vec3 g ) {
  vec4 x = texture2D( t, p.zy ), y = texture2D( t, p.xz ), z = texture2D( t, p.xy );
  c = x * w.x + y * w.y + z * w.z;
  vec2 gx = x.rg * 2.0 - 1.0, gy = y.rg * 2.0 - 1.0, gz = z.rg * 2.0 - 1.0;
  g = ( vec3( 0.0, gx.y, gx.x ) * w.x + vec3( gy.x, 0.0, gy.y ) * w.y + vec3( gz.x, gz.y, 0.0 ) * w.z );
}
`,Bc=`
#ifndef NO_GRAIN
{
  vec3 w = abs( normalize( vGn ) ); w *= w; w *= w; w /= ( w.x + w.y + w.z );
  vec4 c; vec3 g;
  grainAt( uGrain, vGp * uGrainP.x, w, c, g );
  gSlope = g * uGrainP.y;
  gRough = ( c.b - 0.5 ) * 2.0 * uGrainP.z;
  diffuseColor.rgb *= mix( 1.0, c.a * 2.0, uGrainP.w );
  #ifndef NO_WEAR
  if ( uWear > 0.0 ) {
    grainAt( uDamage, vGp * 2.3 + 0.37, w, c, g );
    gSlope += g * ( uWear * 1.5 );
    gRough += uWear * ( 0.3 * c.a - 0.12 * c.b + 0.08 );
    diffuseColor.rgb *= 1.0 - uWear * 0.72 * c.a;
    diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 1.5 + 0.1, c.b * uWear );
  }
  // the marks of fights won: bright nicks and cuts where the surface is scratched bare, a little grime between them
  if ( uNick > 0.0 ) {
    grainAt( uDamage, vGp * 3.4 + 0.71, w, c, g );
    float nk = smoothstep( 0.3, 0.62, c.b ) * uNick;
    gSlope += g * ( uNick * 1.1 );
    gRough += nk * 0.2 + uNick * 0.06;
    diffuseColor.rgb *= 1.0 - uNick * 0.3 * c.a;
    diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 1.7 + 0.16, nk );
  }
  #endif
}
#endif
`,Vc=`
#ifdef USE_TORSO
{
  // metres from the middle of the waist, in the pose the body was built in (x right, y up, the chest faces -z)
  vec3 q = vGp - vec3( 0.0, 1.105, 0.0 ); vec3 n = normalize( vGn );
  float ax = abs( q.x ), front = smoothstep( 0.1, 0.6, -n.z ), back = smoothstep( 0.1, 0.6, n.z ), m = 0.0, lit = 0.0;
  // chest: the lower edge of each breast muscle and the line between them
  vec2 pc = vec2( ( ax - 0.088 ) / 0.092, ( q.y - 0.305 ) / 0.068 ); float pd = length( pc );
  m += exp( -pow( ( pd - 1.0 ) / 0.16, 2.0 ) ) * smoothstep( 0.25, -0.35, pc.y ) * 0.9;
  lit += smoothstep( 1.0, 0.2, pd ) * 0.5;
  m += exp( -pow( q.x / 0.008, 2.0 ) ) * smoothstep( 0.2, 0.24, q.y ) * smoothstep( 0.39, 0.34, q.y ) * 0.6;
  // belly: the middle line and three cross lines
  float belly = smoothstep( -0.03, 0.02, q.y ) * smoothstep( 0.225, 0.19, q.y );
  m += exp( -pow( q.x / 0.007, 2.0 ) ) * belly * 0.75;
  float rows = exp( -pow( ( q.y - 0.045 ) / 0.007, 2.0 ) ) + exp( -pow( ( q.y - 0.105 ) / 0.007, 2.0 ) ) + exp( -pow( ( q.y - 0.165 ) / 0.007, 2.0 ) );
  m += rows * smoothstep( 0.09, 0.065, ax ) * 0.6;
  m += exp( -pow( ( ax - 0.088 - q.y * 0.08 ) / 0.008, 2.0 ) ) * belly * 0.4;
  lit += belly * smoothstep( 0.085, 0.03, ax ) * ( 1.0 - min( 1.0, rows ) ) * 0.3;
  m *= front; lit *= front;
  // back: the spine and the shoulder blades
  float bm = exp( -pow( q.x / 0.011, 2.0 ) ) * smoothstep( -0.02, 0.05, q.y ) * smoothstep( 0.42, 0.34, q.y ) * 0.8;
  vec2 sb = vec2( ( ax - 0.1 ) / 0.075, ( q.y - 0.3 ) / 0.085 );
  bm += exp( -pow( ( length( sb ) - 1.0 ) / 0.2, 2.0 ) ) * smoothstep( 0.3, -0.3, sb.y ) * smoothstep( 0.9, 0.0, sb.x ) * 0.6;
  m += bm * back;
  diffuseColor.rgb *= ( 1.0 - 0.42 * min( m, 1.0 ) ) * ( 1.0 + 0.07 * lit );
  // old scars: pale raised lines across the chest and the back
  vec2 a = vec2( -0.12, 0.35 ), b = vec2( 0.03, 0.22 ), pa = q.xy - a, ba = b - a;
  float s1 = length( pa - ba * clamp( dot( pa, ba ) / dot( ba, ba ), 0.0, 1.0 ) );
  a = vec2( 0.05, 0.13 ); b = vec2( 0.13, 0.07 ); pa = q.xy - a; ba = b - a;
  float s2 = length( pa - ba * clamp( dot( pa, ba ) / dot( ba, ba ), 0.0, 1.0 ) );
  a = vec2( -0.02, 0.33 ); b = vec2( 0.14, 0.2 ); pa = q.xy - a; ba = b - a;
  float s3 = length( pa - ba * clamp( dot( pa, ba ) / dot( ba, ba ), 0.0, 1.0 ) );
  float scar = ( smoothstep( 0.0065, 0.003, s1 ) + smoothstep( 0.0055, 0.0025, s2 ) ) * front + smoothstep( 0.007, 0.003, s3 ) * back;
  diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 1.12, 0.78, 0.76 ) + vec3( 0.05, 0.0, 0.0 ), min( scar, 1.0 ) * 0.8 );
}
#endif
`,Hc=`
#ifdef USE_FADE
{
  vec3 q = vGp * 420.0;
  float n = fNoise( q ) * 0.65 + fNoise( q * 2.3 + 7.1 ) * 0.35;
  // (SAKAL KENARI 3) a coarser noise (cells of about a centimetre) moves the edge itself in and out, only inside the band
  // where the beard already turns to skin: the edge wanders unevenly instead of running along one straight line
  float nb = fNoise( vGp * 95.0 + 3.7 ) - 0.5;
  float e = smoothstep( 0.18, 0.92, vFade + ( n - 0.5 ) * 0.75 + nb * 0.7 * smoothstep( 0.05, 0.4, vFade ) );
  diffuseColor.rgb = mix( diffuseColor.rgb, uFadeTo * mix( 0.8, 0.94, n ), e );
  gRough = mix( gRough, -0.12, e );
}
#endif
`,Uc=`
roughnessFactor = clamp( roughnessFactor + gRough, 0.05, 1.0 );
`,Wc=`
normal = normalize( normal + vGm * gSlope );
`,Gc=`
// (YÜZ RENGİ) the soft light from the sky (hemisphere light and the mirrored sky) takes uSkyTo.w of the colour uSkyTo.rgb,
// keeping its brightness: under the village's purple evening sky the faces in shade were purple; w 0 (every other
// arena) changes nothing
reflectedLight.indirectDiffuse = mix( reflectedLight.indirectDiffuse, uSkyTo.rgb * dot( reflectedLight.indirectDiffuse, vec3( 0.2126, 0.7152, 0.0722 ) ), uSkyTo.w );
#ifdef USE_GAO
{
  float ao = vAo * vAo;
  reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= mix( 1.0, ao, 0.8 ); reflectedLight.directDiffuse *= mix( 1.0, ao, 0.35 );
}
#endif
`,Kc=`
{
  float rim = 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) );
  rim = rim * rim * rim * ( 0.45 + 0.55 * saturate( normal.y * 0.7 + 0.5 ) );
  #ifdef USE_GAO
  rim *= vAo;
  #endif
  outgoingLight += uRim.rgb * rim * ( 0.3 + 0.7 * diffuseColor.rgb );
}
`,qc=class extends xt{u={uGrain:{value:Ac()},uGrainP:{value:new Se(1,0,0,0)},uWear:{value:0},uNick:{value:0}};shine=1;grain=`none`;constructor(e){super(e),kc||=wc(),jc.uDamage.value=kc,this.envMap=Nc,this.envMapIntensity=Pc,ec&1&&(this.defines={...this.defines,NO_WEAR:``}),ec&4&&(this.defines={...this.defines,NO_GRAIN:``}),Mc.add(this),this.addEventListener(`dispose`,()=>Mc.delete(this))}setGrain(e,t=1){if(this.grain=e,e===`none`)return this.u.uGrain.value=Ac(),this.u.uGrainP.value.set(1,0,0,0),this;let n=Tc[e];return this.u.uGrain.value=Dc(e),this.u.uGrainP.value.set(n.tile,n.bump*t,n.rough*t,n.tone*t),this}set wear(e){this.u.uWear.value=e}get wear(){return this.u.uWear.value}set nick(e){this.u.uNick.value=e}get nick(){return this.u.uNick.value}useAo(e){return e&&(this.defines={...this.defines,USE_GAO:``}),this}asFade(e){return this.u.uFadeTo=e,this.defines={...this.defines,USE_FADE:``},this}asTorso(){return this.defines={...this.defines,USE_TORSO:``},this}asSway(e,t){return this.u.uSway=t,this.defines={...this.defines,[e===`back`?`USE_SWAY`:`USE_FLARE`]:``},this}setShine(e){return this.shine=e,this.envMapIntensity=Pc*e,this}onBeforeCompile(e){Object.assign(e.uniforms,this.u,jc);let t=(e,t,n,r=!1)=>(e.includes(t)||console.warn(`surface: shader mark missing`,t),e.replace(t,r?n+t:t+n)),n=e.vertexShader,r=e.fragmentShader;n=t(n,`#include <common>`,`
`+Ic),n=t(n,`#include <defaultnormal_vertex>`,Rc),this.u.uSway&&(n=t(n,`#include <begin_vertex>`,Lc)),r=t(r,`#include <common>`,`
`+zc),r=t(r,`#include <color_fragment>`,Bc+Hc+Vc),r=t(r,`#include <roughnessmap_fragment>`,Uc),r=t(r,`#include <normal_fragment_maps>`,Wc),r=t(r,`#include <lights_fragment_end>`,Gc),r=t(r,`#include <opaque_fragment>`,Kc,!0),e.vertexShader=n,e.fragmentShader=r}customProgramCacheKey(){return`arena-surface-2`}copy(e){super.copy(e);let t=e;return t.u&&this.u&&(this.u.uGrain.value=t.u.uGrain.value,this.u.uGrainP.value.copy(t.u.uGrainP.value),this.u.uWear.value=t.u.uWear.value,this.u.uNick.value=t.u.uNick.value,t.u.uSway?this.u.uSway=t.u.uSway:delete this.u.uSway,this.shine=t.shine,this.grain=t.grain,this.defines={...this.defines,...t.defines}),this}};function Jc(e,t){let n=new Ie;n.add(new Je(new N(10,32,16),new Yt({side:1,uniforms:{uZ:{value:t.zenith},uH:{value:t.horizon},uG:{value:t.ground},uS:{value:t.sun},uD:{value:t.sunDir.clone().normalize()}},vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`uniform vec3 uZ, uH, uG, uS, uD; varying vec3 vD;
void main() {
  vec3 d = normalize( vD );
  vec3 sky = mix( uH * 1.5, uZ, pow( clamp( d.y, 0.0, 1.0 ), 0.42 ) );
  // the arena wall: a darker band between the sky and the floor, the line a polished helmet shows
  vec3 low = mix( uG * 0.2, uG * 0.6, smoothstep( -0.08, -0.6, d.y ) );
  vec3 c = mix( low, sky, smoothstep( 0.1, 0.16, d.y ) );
  float sd = max( dot( d, uD ), 0.0 );
  c += uS * ( pow( sd, 16.0 ) * 1.1 + pow( sd, 300.0 ) * 22.0 ) * step( 0.0, d.y + 0.2 );
  gl_FragColor = vec4( c, 1.0 );
}`})));let r=new Dn(e),i=r.fromScene(n,0,.1,100).texture;return r.dispose(),i}var Yc=null;function Xc(){if(!Yc){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.min(1,Math.hypot(n-31.5,t-31.5)/31.5),i=(1-r)*(1-r)*(3-2*(1-r));e.set([0,0,0,Math.round(255*i*i)],(t*64+n)*4)}Yc=new Ft(e,64,64,P),Yc.magFilter=Yc.minFilter=_e,Yc.needsUpdate=!0}let e=new Je(new $e(1,1).rotateX(-Math.PI/2),new Bt({map:Yc,color:1708556,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return e.renderOrder=1,e.visible=!(ec&8),e}var Zc=`kole`,Qc={barbar:1,deri:2,gladyator:3,kuzeyli:4,zincir:5,lamel:6,hacli:7,plaka:8,kara:9,altin:10,hurda:1.5,agci:3.5,bozkir:5.5,parali:7.5,aslan:9.5,kole:0},$c={kole:{id:`kole`,under:5916212,sandals:!0,openChest:!0,name:`Rags`,durability:.25,weight:3,speed:1.12,shield:`pasli`,steel:[8800556,.78,.45],steel2:[3811872,.9,0],trim:[14077366,.7,0],grain:[`rough`,`cloth`,`cloth`]},barbar:{id:`barbar`,under:5916212,sandals:!0,openChest:!0,name:`Pit Fighter`,durability:.7,weight:6,speed:1.12,shield:`pasli`,steel:[8800556,.78,.45],steel2:[3811872,.9,0],trim:[14077366,.7,0],grain:[`rough`,`fur`,`bone`]},gladyator:{id:`gladyator`,under:7032888,sandals:!0,openChest:!0,name:`Gladiator`,durability:.85,weight:22,speed:1,shield:`skutum`,steel:[11960892,.34,.85],steel2:[6896164,.8,0],trim:[13610588,.3,.9],grain:[`steel`,`leather`,`steel`]},kuzeyli:{id:`kuzeyli`,under:11574398,sandals:!0,openChest:!0,name:`Northman`,durability:.95,weight:14,speed:1.03,shield:`tahta`,steel:[3877664,.95,0],steel2:[5913122,.72,0],trim:[2971030,.75,0],grain:[`pelt`,`leather`,`cloth`]},lamel:{id:`lamel`,under:4864814,gloves:!0,padded:!0,name:`Lamellar`,durability:1.1,weight:8,speed:1.06,shield:`hasir`,sleeve:4076588,steel:[7092772,.42,.35],steel2:[5381401,.5,.3],trim:[11831358,.3,.9],grain:[`scale`,`scale`,`steel`]},hacli:{id:`hacli`,under:13814452,gloves:!0,padded:!0,name:`Crusader`,durability:1.2,weight:24,speed:.93,shield:`utu`,sleeve:9077876,steel:[10857137,.4,.85],steel2:[14670022,.9,0],trim:[13018192,.3,.9],grain:[`plate`,`cloth`,`steel`]},kara:{id:`kara`,under:2039586,gloves:!0,padded:!0,name:`Black Knight`,durability:1.42,weight:30,speed:.86,shield:`dikenli`,sleeve:2434344,boots:2827559,steel:[5659492,.34,.8],steel2:[2895154,.5,.6],trim:[9051935,.36,.55],grain:[`plate`,`plate`,`steel`]},altin:{id:`altin`,under:6037019,gloves:!0,padded:!0,name:`Golden Champion`,durability:1.5,weight:9,speed:1.02,shield:`gunes`,sleeve:6037019,steel:[14067516,.26,.95],steel2:[14867400,.4,.15],trim:[14992488,.25,.9],grain:[`plate`,`enamel`,`steel`]},deri:{id:`deri`,under:8268322,sandals:!0,name:`Leather`,durability:.75,weight:13,speed:1.06,shield:`kucuk`,steel:[9067056,.62,0],steel2:[3810326,.72,0],trim:[12093244,.3,.9],grain:[`leather`,`leather`,`steel`]},zincir:{id:`zincir`,under:4540236,gloves:!0,padded:!0,name:`Chain`,durability:1,weight:16,speed:1,shield:`ucurtma`,sleeve:3685186,steel:[10726326,.36,.85],steel2:[5660007,.55,.7],trim:[8818071,.4,.85],grain:[`plate`,`mail`,`steel`]},plaka:{id:`plaka`,under:3553082,gloves:!0,padded:!0,name:`Plate`,durability:1.2,weight:17,speed:.96,shield:`kule`,sleeve:3947840,steel:[14541028,.24,.9],steel2:[11778238,.3,.9],trim:[13018192,.3,.9],grain:[`plate`,`plate`,`steel`]},hurda:{id:`hurda`,under:6052696,name:`Scrap Iron`,durability:.7,weight:21,speed:.97,shield:`pasli`,steel:[8028038,.55,.75],steel2:[7037007,.95,0],trim:[9209724,.85,0],grain:[`rough`,`cloth`,`cloth`]},agci:{id:`agci`,under:13813930,sandals:!0,openChest:!0,name:`Net Fighter`,durability:.9,weight:7,speed:1.09,shield:`kucuk`,steel:[11369276,.34,.85],steel2:[10260332,.85,0],trim:[14472376,.85,0],grain:[`steel`,`cloth`,`cloth`]},bozkir:{id:`bozkir`,under:5653554,gloves:!0,padded:!0,name:`Steppe Rider`,durability:1.05,weight:21,speed:.96,shield:`hasir`,sleeve:6170144,steel:[11576460,.9,0],steel2:[3351836,.95,0],trim:[9404258,.5,.1],grain:[`cloth`,`fur`,`scale`]},parali:{id:`parali`,under:3946034,gloves:!0,padded:!0,name:`Sellsword`,durability:1.2,weight:10,speed:1.04,shield:`yuvarlak`,sleeve:3812390,steel:[3482654,.74,0],steel2:[9936035,.38,.85],trim:[13675092,.24,.95],grain:[`leather`,`plate`,`steel`]},aslan:{id:`aslan`,under:6967344,gloves:!0,padded:!0,name:`Lionskin`,durability:1.45,weight:15,speed:1,shield:`gunes`,sleeve:6967344,steel:[11698740,.4,.88],steel2:[12624234,.95,0],trim:[5714968,.95,0],grain:[`mail`,`fur`,`fur`]}},el=[`barbar`,`deri`,`gladyator`,`kuzeyli`,`zincir`,`lamel`,`hacli`,`plaka`,`kara`,`altin`],tl=[`hurda`,`agci`,`bozkir`,`parali`,`aslan`],nl=el,rl=[...el,...tl].sort((e,t)=>Qc[e]-Qc[t]),il=e=>Math.ceil(Qc[e]/2),al={pair:!1,twoHanded:!1,grip:`shield`,at:0},ol={pair:!1,twoHanded:!0},sl={pair:!0,twoHanded:!1,grip:`pair`,at:0},cl={kilic:{id:`kilic`,name:`Arming sword`,...al,from:.16,to:.87,dmg:1,reach:0,time:1,crush:1,swing:0},pala:{id:`pala`,name:`Sabre`,...al,from:.16,to:.8,dmg:.92,reach:-.05,time:.9,crush:1,swing:0},nacak:{id:`nacak`,name:`Hand axe`,...al,from:.36,to:.56,dmg:1.15,reach:-.2,time:1.08,crush:1.5,swing:2,model:`balta`},hancer:{id:`hancer`,name:`Twin daggers`,...sl,from:.08,to:.46,dmg:.86,reach:-.4,time:.72,crush:.6,swing:0},topuz:{id:`topuz`,name:`Mace`,...al,from:.44,to:.68,dmg:1.28,reach:-.22,time:1.18,crush:1.9,swing:3},mizrak:{id:`mizrak`,name:`Spear`,...ol,grip:`pole`,at:.34,from:1.15,to:1.56,dmg:1.08,reach:.45,time:1.05,crush:.8,swing:2},balta:{id:`balta`,name:`Twin axes`,...sl,from:.36,to:.56,dmg:1.1,reach:-.2,time:.92,crush:1.4,swing:2},yaba:{id:`yaba`,name:`Trident`,...ol,grip:`pole`,at:.34,from:1.18,to:1.56,dmg:1.2,reach:.4,time:1.14,crush:1,swing:3},agirkilic:{id:`agirkilic`,name:`Great sword`,...ol,grip:`two`,book:`great`,at:-.14,from:.2,to:1.3,dmg:1.42,reach:.3,time:1.26,crush:1.3,swing:4},teber:{id:`teber`,name:`Halberd`,...ol,grip:`two`,at:.38,from:1,to:1.62,dmg:1.5,reach:.5,time:1.38,crush:1.6,swing:5},cekic:{id:`cekic`,name:`War hammer`,...ol,grip:`two`,at:.36,from:.86,to:1.1,dmg:1.68,reach:.1,time:1.42,crush:2.2,swing:6}},ll=Object.keys(cl),ul=[`yuvarlak`,`kucuk`,`ucurtma`,`kule`,`pasli`,`skutum`,`tahta`,`hasir`,`utu`,`dikenli`,`gunes`,`yok`],dl=[`helmet`,`chest`,`pauldrons`,`legs`],fl={helmet:.3,chest:.35,pauldrons:.2,legs:.15},pl=e=>({helmet:e,chest:e,pauldrons:e,legs:e}),ml=.15,hl=e=>e.parts??pl(e.set),gl=e=>dl.every(t=>e[t]===e.chest);function _l(e){return e===`helmet`?`helmet`:e===`cuirass`||e.startsWith(`rim`)?`chest`:e.startsWith(`pauldron`)||e.startsWith(`upper`)||e.startsWith(`fore`)?`pauldrons`:`legs`}function vl(e){return Math.round(dl.reduce((t,n)=>t+$c[e[n]].weight*fl[n],0)*10)/10}function yl(e){return dl.reduce((t,n)=>t+$c[e[n]].speed*fl[n],0)}function bl(e,t){let n=t===`helmet`?e.helmet:t===`pauldrons`?e.pauldrons:e.chest,r=$c[n].durability;return n===`kole`&&(t===`helmet`||t===`pauldrons`)?0:t===`shield`?r:n===e.legs?r*Sl(n):r*Sl(n)*.85+$c[e.legs].durability*Sl(e.legs)*ml}var xl=e=>Xt($c[e].weight),Sl=e=>je[xl(e)].guard,Cl=e=>ne(e,Qc,vl(e),gl(e)),wl=[15778976,14263420,11828308,8343346],Tl=[5913122,2761504,12620618,10242598,10131087],El={hair:`dalgali`,beard:`sakal`,skin:0,colour:0},Dl={barbar:{hair:`mohawk`,beard:`uzunsakal`,skin:2,colour:3},deri:{hair:`kisa`,beard:`biyik`,skin:1,colour:1},gladyator:{hair:`kel`,beard:`keci`,skin:3,colour:1},kuzeyli:{hair:`uzun`,beard:`uzunsakal`,skin:0,colour:2},zincir:{hair:`kisa`,beard:`sakal`,skin:1,colour:0},lamel:{hair:`topuz`,beard:`biyik`,skin:1,colour:1},hacli:{hair:`dalgali`,beard:`sakal`,skin:0,colour:2},plaka:{hair:`kisa`,beard:`yok`,skin:2,colour:1},kara:{hair:`uzun`,beard:`keci`,skin:0,colour:1},altin:{hair:`dalgali`,beard:`uzunsakal`,skin:1,colour:4},hurda:{hair:`kel`,beard:`sakal`,skin:1,colour:3},agci:{hair:`kisa`,beard:`yok`,skin:2,colour:1},bozkir:{hair:`topuz`,beard:`keci`,skin:1,colour:1},parali:{hair:`dalgali`,beard:`biyik`,skin:0,colour:0},aslan:{hair:`uzun`,beard:`sakal`,skin:2,colour:2},kole:{hair:`dalgali`,beard:`sakal`,skin:0,colour:0}},Ol=e=>Dl[e];function kl(e){return Dl[el[(Math.max(1,Math.floor(e))-1)%el.length]]}function Al(e=`zincir`,t=`kilic`,n){let r=cl[t];return{set:e,weapon:t,shield:r.pair||r.twoHanded?`yok`:n??$c[e].shield}}var jl=Al();function Ml(e,t=``){let n=(n,r)=>{let i=e.get(t+n);return i&&r.includes(i)?i:void 0},r=Al(n(`set`,rl),n(`silah`,ll),n(`kalkan`,ul)),i={helmet:n(`migfer`,rl)??r.set,chest:n(`gogus`,rl)??r.set,pauldrons:n(`omuz`,rl)??r.set,legs:n(`bacak`,rl)??r.set};return gl(i)&&i.chest===r.set?r:{...r,set:i.chest,parts:i}}var Nl=[[`nacak`,`hancer`,`yaba`,`balta`,`kilic`,`mizrak`,`topuz`,`agirkilic`,`teber`,`pala`],[`kilic`,`pala`,`mizrak`,`hancer`,`nacak`,`yaba`,`balta`,`teber`,`agirkilic`,`cekic`]];function Pl(e){let t=Math.max(1,Math.floor(e))-1,n=Math.floor(t/el.length),r=t%el.length,i=el[r];return Al(i,Nl[n%2][r],$c[i].shield)}function Fl(e,t){let n=hl(t);for(let t of e)t.hp=t.max=Math.round(t.max*bl(n,t.id))}var Il={"title.a":`SLAVE\xA0TO`,"title.b":`CHAMPION`,you:`YOU`,vs:`vs`,rival:`RIVAL`,back:`‹ Back`,level:`Level {n}`,"level.short":`LV {n}`,xp:`{a} / {b} XP`,"xp.max":`Highest level`,"school.train":`Training ground`,"school.smith":`Smith`,"school.barracks":`Barracks`,"school.gate":`Arena gate`,"school.train.sub":`Attributes and skills`,"school.smith.sub":`Armour, weapons, shields`,"school.barracks.sub":`Your fighter`,"school.gate.sub":`The ladder`,"school.points":`{n} to spend`,"school.next":`Next: {name}`,"school.purse":`Purse`,"school.fight":`FIGHT`,"school.settings":`Settings`,"carried.title":`YOUR FIGHTER CAME ALONG`,"carried.text":`Fighters now grow: levels, attributes and feats. For the fights you have already fought, yours starts at level {level}.`,"carried.points":`{attr} are waiting at the training ground.`,"n.attr.one":`1 attribute point`,"n.attr":`{n} attribute points`,"n.skill.one":`1 skill point`,"n.skill":`{n} skill points`,"carried.kept":`Your gold, your gear and your place on the ladder are untouched.`,"carried.go":`TO THE TRAINING GROUND`,"carried.later":`Later`,"train.title":`TRAINING GROUND`,"train.title.short":`TRAINING`,"train.attrs":`Attributes`,"train.skills":`Feats`,"train.weapon":`Weapon`,"mastery.title":`Weapon mastery`,"mastery.rule":`Every blow you land in the arena teaches the weapon in your hand.`,"mastery.tier":`Tier {n} of 5`,"mastery.none":`Not learned yet`,"mastery.blows":`{a} blows landed, next tier at {b}`,"mastery.blows.max":`{a} blows landed, mastered`,"mastery.left":`{a} / {b} blows`,"mastery.t1":`Signature move: {name} · +{n}% damage`,"mastery.t2":`Heavy blows and the signature move cost {n}% less stamina`,"mastery.t3":`+{n}% damage again`,"mastery.t4":`A mark of honour on the weapon: a gilded band and a red tassel`,"mastery.t5":`Title: {title}`,"stat.mastery":`Mastery`,"sig.known":`SIGNATURE MOVE KNOWN`,"sig.locked":`Signature move opens at tier {n}`,"sig.how":`Press E, or hold the attack while stepping forward ({n} stamina).`,"sig.how.t":`Tap the weapon button over ATTACK ({n} stamina).`,"say.mastery":`{name}: TIER {n}`,"sig.kilic.name":`Twin Cut`,"sig.kilic.what":`Up from the knee and down again from over the shoulder: two cuts before the rival has drawn breath.`,"sig.pala.name":`The Reaper`,"sig.pala.what":`Two wide cuts, one from each side, walking into the rival.`,"sig.nacak.name":`Hook and Hew`,"sig.nacak.what":`The beard of the axe drags at his guard, the next blow falls from behind the shoulder.`,"sig.hancer.name":`Three Stings`,"sig.hancer.what":`The right point, the left point, then both together: three quick wounds in one breath.`,"sig.topuz.name":`Bell Ringer`,"sig.topuz.what":`Two heavy blows on the same spot, the second from higher up.`,"sig.mizrak.name":`Long Lunge`,"sig.mizrak.what":`The whole length of the spear with a deep step behind it, from further away than any other blow.`,"sig.balta.name":`Falling Axes`,"sig.balta.what":`Both axes from the side, then both from above.`,"sig.yaba.name":`The Pin`,"sig.yaba.what":`A thrust that takes the legs from under the rival: if it lands, he goes down.`,"sig.agirkilic.name":`The Mill`,"sig.agirkilic.what":`Once round with the blade held out, and the same turn carried into a blow from above.`,"sig.teber.name":`Reaping Hook`,"sig.teber.what":`A sweep with the hook of the halberd that takes the rival off his feet.`,"sig.cekic.name":`Earthshaker`,"sig.cekic.what":`The hammer comes down and whoever stands near, on any side, is thrown to the ground.`,"title.kilic":`Swordmaster`,"title.pala":`Sabre Dancer`,"title.nacak":`Axe Hand`,"title.hancer":`Twin Fang`,"title.topuz":`Bonebreaker`,"title.mizrak":`Long Arm`,"title.balta":`Storm of Axes`,"title.yaba":`Fisher of Men`,"title.agirkilic":`Great Blade`,"title.teber":`Halberdier`,"title.cekic":`Hammerlord`,"train.attr.points":`Attribute points`,"train.skill.points":`Skill points`,"train.attr.rule":`One point for every level.`,"train.skill.rule":`One point for every second level.`,"train.add":`Add a point to {name}`,"train.reset":`TAKE ALL BACK`,"train.reset.sure":`REALLY? {gold}`,"train.reset.note":`Every attribute point comes back to be spent again.`,"train.learn":`LEARN`,"train.known":`LEARNED`,"train.need.prev":`Learn {name} first`,"train.need.level":`Needs level {n}`,"train.need.points":`No skill point left`,"feat.rule":`Four tiers. In each, choose one of three; change it here whenever you like.`,"feat.rule.short":`choose 1 of 3 in each`,"feat.tier.on":`always on`,"feat.tier.3":`press · crowd ½`,"feat.tier.4":`press · crowd full`,"feat.tier.lock":`LV {n} · locked`,"feat.tag.on":`ALWAYS ON`,"feat.tag.press":`PRESS`,"feat.tag.3":`CROWD ½ · {s} S`,"feat.tag.4":`CROWD FULL · ONCE`,"feat.how.on":`Works by itself, from the first moment of every fight.`,"feat.how.3":`or the feat button · ready when the crowd bar is half full · once every {s} s`,"feat.how.4":`or the feat button · ready when the crowd bar is full · once a fight`,"feat.how.3t":`The round feat button · ready when the crowd bar is half full · once every {s} s`,"feat.how.4t":`The round feat button · ready when the crowd bar is full · once a fight`,"feat.before":`BEFORE`,"feat.after":`AFTER`,"feat.try":`TRY IT`,"feat.chosen":`CHOSEN ✓`,"feat.choose":`CHOOSE`,"feat.locked":`LEVEL {n}`,"feat.live":`LIVE PREVIEW`,"feat.trying":`TRYING IT`,"feat.ready":`{name} ready`,"feat.ready.k":`press R`,"feat.ready.t":`tap the gold button`,"feat.btn.ready":`{t} · ready`,"feat.btn.wait":`{t} · crowd`,"feat.btn.used":`IV · used`,"skill.fourth.name":`Fourth Cut`,"skill.fourth.sub":`a 4th, harder cut`,"skill.fourth.what":`Three quick cuts are not the end of it: keep tapping and a fourth, heavier cut follows.`,"skill.stance.name":`Iron Stance`,"skill.stance.sub":`blocks cost nothing`,"skill.stance.what":`A blow caught on your shield costs no stamina and does not wear the shield: gold sparks fly off it instead.`,"skill.roll.name":`Long Roll`,"skill.roll.sub":`dodge far, cheap`,"skill.roll.what":`Your dodge carries {a}% further and costs {b} stamina instead of 25, with a trail of dust behind it.`,"skill.wind.name":`Second Wind`,"skill.wind.sub":`rise once from death`,"skill.wind.what":`Once a fight, the blow that would finish you only throws you down: you rise in a gold flash with {a}% of your health.`,"skill.firm.name":`Unshakeable`,"skill.firm.sub":`never stopped`,"skill.firm.what":`A light blow no longer stops your attack: it shakes off you in a gold shiver and your own blow goes on.`,"skill.blood.name":`Bloodlust`,"skill.blood.sub":`each hit harder`,"skill.blood.what":`Every blow landed in a row hits {a}% harder, up to {b}%, and your weapon glows redder with each. Being hit cools it.`,"skill.split.name":`Shield Split`,"skill.split.sub":`knocks him flat`,"skill.split.what":`He hides behind his shield. Press it: your shield smashes his guard and he lands flat on his back for {a} seconds.`,"skill.cry.name":`War Cry`,"skill.cry.sub":`faster, he reels`,"skill.cry.what":`Press it: you roar, he reels for {c} second, and for {b} seconds every move of yours is {a}% quicker.`,"skill.dare.name":`Challenge`,"skill.dare.sub":`crowd +{a}%`,"skill.dare.what":`Press it: you call him on before the stands. The crowd bar jumps {a}%, and he rushes in blind: any raised guard turns his first blow.`,"skill.quake.name":`Earthshaker`,"skill.quake.sub":`all near fall`,"skill.quake.what":`Press it: your weapon comes down on the ground and everyone near you is thrown off his feet, both rivals in a fight against two.`,"skill.wall.name":`Iron Wall`,"skill.wall.sub":`{a} s of parries`,"skill.wall.what":`Press it: for {a} seconds every blow that reaches you is turned aside by itself, your shield glowing gold.`,"skill.verdict.name":`Crowd's Verdict`,"skill.verdict.sub":`he kneels: finish`,"skill.verdict.what":`His health under {a}%? Press it: the crowd gives its verdict, he kneels and the fight is yours, with the crowd's gold ×{b}.`,"show.without":`Without it`,"show.with":`With it`,"show.stance":`Stamina lost: 0`,"show.plainblock":`Stamina lost`,"show.down":`Down for {a} s`,"show.quake":`All near go down`,"show.cry":`+{a}% speed`,"show.wall":`Turned aside`,"show.verdict":`He kneels`,"show.blood":`+{n}% damage`,"show.dare":`Crowd +{a}%`,"branch.attack":`Attack`,"branch.defence":`Defence`,"branch.show":`Show`,"attr.str.name":`Strength`,"attr.agi.name":`Agility`,"attr.sta.name":`Endurance`,"attr.def.name":`Defence`,"attr.show.name":`Showmanship`,"attr.str.per":`Each point: damage +2%, and +2% more to a raised shield.`,"attr.agi.per":`Each point: strikes and recovery 1% quicker, dodge 1.5% longer.`,"attr.sta.per":`Each point: stamina +4, it returns 2% faster, health +1.5%.`,"attr.def.per":`Each point: parry window +2%, the shield takes 2% less from a blocked blow.`,"attr.show.per":`Each point: gold from a fight +1.5%.`,"attr.str.now":`Damage +{a}% · to a raised shield +{b}%`,"attr.agi.now":`Strikes {a}% quicker · dodge +{b}%`,"attr.sta.now":`Stamina {a} · returns +{b}% · health +{c}%`,"attr.def.now":`Parry window +{a}% · blocked blows −{b}%`,"attr.show.now":`Gold from a fight +{a}%`,"show.momentum":`+{n}% damage`,"show.broken":`Armour broken!`,"show.rage":`+{a}% speed`,"show.window":`Parry moment +{a}%`,"show.steady":`Stamina lost: 0`,"show.ground":`+{a}% on the fallen`,"show.wind.blow":`The blow that ends it…`,"show.wind":`Up again: {a}% health`,"show.roar":`+{a} stamina`,"show.purse":`Swift victory ×2`,"show.daunt":`He hesitates…`,"barracks.title":`BARRACKS`,"barracks.record":`Record`,"barracks.won":`Fights won`,"barracks.lost":`Fights lost`,"barracks.beaten":`Rivals beaten`,"barracks.season":`Season`,"barracks.earned":`Gold earned`,"barracks.attrs":`Attributes`,"barracks.skills":`Feats`,"barracks.noskills":`None yet. The first tier of feats opens at level 3.`,"barracks.wears":`Wears`,"barracks.tab.quarters":`Quarters`,"barracks.tab.fighter":`Fighter`,"barracks.tab.trophies":`Trophies`,"quarters.furnish":`Furnish this room`,"quarters.furnish.locked":`What it can hold`,"quarters.next":`Next room: earned, not bought`,"quarters.top":`The best room of the school is yours.`,"room.cell":`Slave cell`,"room.ward":`Shared ward`,"room.own":`A room of your own`,"room.champ":`Champion's chamber`,"room.cell.short":`Slave cell`,"room.ward.short":`Shared ward`,"room.own.short":`Own room`,"room.champ.short":`Champion's`,"room.yours":`Your quarters`,"room.moved":`You have moved in`,"room.left":`Left behind`,"room.locked":`Not earned yet`,"room.new":`New quarters!`,"room.cell.earned":`Where every slave starts`,"room.ward.earned":`Earned: Palm of the Fair`,"room.own.earned":`Earned: a season won`,"room.champ.earned":`Earned: two seasons won`,"room.cell.how":`Where every slave starts`,"room.ward.how":`Win the Village fair pit's crown`,"room.own.how":`Win a season: beat the Golden Champion`,"room.champ.how":`Win a second season`,"room.cell.say":`Straw, a chain and a barred window.`,"room.ward.say":`A roof shared with the men who fight.`,"room.own.say":`A door that shuts, and a window.`,"room.champ.say":`The room the whole school looks up at.`,"room.cell.none":`Nothing is sold for a cell. Win the Village fair pit and leave it.`,"furn.bunk":`Bunk`,"furn.table":`Common table`,"furn.rack":`Weapon rack`,"furn.stand":`Armour stand`,"furn.bed":`Champion's bed`,"furn.wall":`Trophy wall`,"furn.bunk.does":`Health +{hp}%`,"furn.table.does":`Stamina +{sta}`,"furn.rack.does":`Carry a second weapon`,"furn.stand.does":`Repairs {n}% cheaper`,"furn.bed.does":`Health +{hp}%, stamina +{sta} in all`,"furn.wall.does":`The crowd starts {n}% yours`,"furn.bunk.say":`A straw sack off the floor.`,"furn.table.say":`Meat twice a week.`,"furn.rack.say":`Pick it at the arena gate.`,"furn.stand.say":`Armour kept oiled is quicker to mend.`,"furn.bed.say":`In place of the bunk and the table.`,"furn.wall.say":`They know your name before you walk in.`,"furn.yours":`YOURS`,"furn.soon":`SOON`,"furn.room":`Earn the room first`,"furn.over":`The champion's bed does more`,"gate.title":`ARENA GATE`,"road.title":`THE ROAD TO THE TOP`,"road.title.short":`THE ROAD`,"road.start":`The cells`,"school.road":`The road to the top: where you stand`,chapter:`Chapter {n}`,"chapter.sand-pit":`The Pit`,"chapter.village-pit":`The Fair`,"chapter.amphitheatre":`The Great Arena`,"chapter.champion":`Chapter champion`,"style.brawler":`Brawler`,"style.trickster":`Trickster`,"style.ranger":`Ranger`,"style.berserker":`Berserker`,"style.wall":`Wall`,"style.skirmisher":`Skirmisher`,"style.crusher":`Crusher`,"style.giant":`Giant`,"style.duellist":`Duellist`,"style.champion":`Champion`,"card.weapon":`Weapon`,"card.style":`Style`,"card.arena":`Arena`,"card.rumour":`They say: {style}`,"card.beaten":`BEATEN`,"card.ahead":`Beat the men before him first.`,"card.close":`Close`,rank:`Rank`,"rank.slave":`Slave`,"rank.novice":`Novice`,"rank.fighter":`Fighter`,"rank.favourite":`Favourite`,"rank.champion":`Champion`,"rank.next":`Next: {name}, at {n} rivals beaten`,"rank.top":`The highest rank there is`,"rank.new":`NEW RANK`,"rite.done":`CHAPTER {n} COMPLETE`,"rite.rank":`You rise to`,"rite.rank.same":`You remain`,"rite.arena":`NEW ARENA`,"rite.ahead":`{chapter}: {n} rivals wait there. Its champion: {name}.`,"rite.season.title":`SEASON {n} BEGINS`,"rite.season":`Season {n} is yours. The same men come again, tougher, for richer purses.`,"rite.end.title":`CHAMPION OF THE ARENAS`,"rite.end":`Four seasons, four Golden Champions: the slave is the champion. The arenas stay open: fight on for gold and glory.`,"rite.on":`ONWARD`,"res.rite":`THE CEREMONY`,"rite.say.slave":``,"rite.say.novice":`The first blood is yours.`,"rite.say.fighter":`The pit is behind you. From now on you fight before a paying crowd.`,"rite.say.favourite":`The crowd shouts your name. The great arena knows it now.`,"rite.say.champion":`A slave no more. No one stands above you.`,"gate.season":`Season {n}`,"gate.champion":`The champion`,"gate.rival":`Rival {n} of {of}`,"gate.rematch":`Rematch`,"gate.pip":`Rival {n}: {name}`,"gate.purse":`Purse`,"gate.purse.rematch":`Rematch purse`,"gate.bonuses":`+ bonuses for armour kept, health left, parries, a swift win`,"gate.fight":`FIGHT`,"gate.fight.rematch":`REMATCH`,"side.name":`{name} with the {weapon}`,"side.short":`Side fight`,"side.kind":`Side fight`,"side.stop":`Side fight: {name}`,"side.fight":`SIDE FIGHT`,"side.again":`FIGHT AGAIN`,"side.road":`THE ROAD`,"side.won":`Won here`,"side.won.n":`×{n}`,"side.won.none":`Not yet`,"side.note":`Off the road and easier than its fights: a small purse and some experience. Counts for the chapter gate.`,"side.note.again":`Fight it as often as you like: every win pays a little less.`,"side.ahead":`Opens when the road comes to {name}.`,"pay.side":`Side purse`,"res.sub.side":`Side fight won: {name}`,"res.sub.side.lost":`Side fight lost: {name}`,"gate.wins":`Chapter gate: {have} of {need} wins`,"gate.open":`The gate is open.`,"gate.shut":`Chapter gate · {have} of {need} wins`,"gate.shut.do":`Win a side fight of this chapter first.`,"gate.rule":`He fights only those who beat the {n} before him and won {m} side fight here.`,"gate.locked":`GATE SHUT`,"shop.title":`SMITH`,"shop.sets":`Armour`,"shop.weapons":`Weapons`,"shop.shields":`Shields`,"shop.tier":`Tier {n}`,"shop.pair":`One in each hand`,"shop.two":`Two hands`,"shop.one":`One hand`,"shop.shield":`Shield {n}`,"wall.on":`ON YOU`,"wall.on.n":`ON YOU {n}/4`,"wall.yours":`YOURS`,"wall.soon":`SOON`,"wall.next":`NEXT STEP`,"wall.save":`SAVE FOR`,"wall.with":`WITH IT ON`,"wall.now":`ON YOU NOW`,"wall.buy":`BUY {part}`,"wall.wear":`WEAR {part}`,"wall.all":`ALL {n}`,"wall.short":`{n} short`,"wall.worn":`{n}/4 worn`,"wall.class":`With this on you fight as {to}, not {from}.`,"wall.next.none":`You wear the best there is.`,"wall.next.wear":`yours: put it on`,"wall.next.short":`{n} short`,"wall.reach":`reaches {n} parts on the {road} shelf`,"wall.reach.one":`reaches 1 part on the {road} shelf`,"wall.reach.none":`reaches nothing on the {road} shelf yet`,"zone.at":`AT THE SMITH`,"zone.cheap":`cheapest first`,"zone.sets":`SETS`,"zone.sets.note":`all four parts of one set on you: its set feature`,"zone.yours.n":`{n}/4 yours`,"zone.set":`{set} set`,"zone.back":`Back to the parts`,"bare.helmet":`Bare head`,"bare.chest":`Bare chest`,"bare.pauldrons":`Bare shoulders`,"bare.legs":`Bare legs`,"bare.note":`Nothing worn here`,"class.light":`Light`,"class.medium":`Medium`,"class.heavy":`Heavy`,"class.note.light":` Light armour: stamina comes back {a}% faster and a dodge carries {b}% further, but each part takes {c}% less.`,"class.note.medium":` Medium armour: nothing added, nothing taken.`,"class.note.heavy":` Heavy armour: each part takes {c}% more, but stamina comes back {a}% slower and a dodge carries {b}% less far.`,"job.helmet":`broken guard: reeling −{n}%`,"job.pauldrons":`parry window +{n}%`,"job.legs":`knocked down: up {n}% sooner`,"job.chest":`takes the most blows`,"feat.title":`Set feature`,"feat.none":`None: wear all four parts of one set`,"feat.barbar":`Pit Fury`,"feat.barbar.text":`+{n}% damage for every piece of your armour broken off.`,"feat.deri":`Light Feet`,"feat.deri.text":`The first attack within {secs} s of a dodge does +{n}% damage.`,"feat.gladyator":`Crowd's Darling`,"feat.gladyator.text":`The crowd warms to you {n}% faster.`,"feat.kuzeyli":`Berserker`,"feat.kuzeyli.text":`Under {under}% health your blows do +{n}% damage.`,"feat.zincir":`Close Weave`,"feat.zincir.text":`Blocked blows take {n}% less off your shield.`,"feat.lamel":`Second Breath`,"feat.lamel.text":`Once a fight: when stamina falls under {under}, {n} of it comes back at once.`,"feat.hacli":`Vow`,"feat.hacli.text":`Once a fight: under {under}% health, {n}% of your health comes back.`,"feat.plaka":`Juggernaut`,"feat.plaka.text":`Heavy blows and signature moves cost {n}% less stamina.`,"feat.kara":`Shieldbreaker`,"feat.kara.text":`Your blows take {n}% more off a shield.`,"feat.altin":`Champion's Poise`,"feat.altin.text":`+{n} stamina.`,"barracks.armour":`Armour`,"barracks.class":`Weight`,"barracks.regen":`Stamina comes back`,"barracks.dodge":`Dodge carries`,"barracks.same":`as it is`,"shop.worn":`WORN`,"shop.owned":`OWNED`,"shop.wear":`WEAR`,"shop.buy":`BUY`,"shop.short":`SHORT`,"shop.trying":`trying on`,"shop.info":`What it does`,"slot.helmet":`Helmet`,"slot.chest":`Chest`,"slot.pauldrons":`Shoulders`,"slot.legs":`Legs`,"piece.name":`{set}: {part}`,"shop.set.wear":`WEAR SET`,"forge.label":`Forge`,"forge.do":`FORGE +{n}`,"forge.max":`FINEST WORK`,"forge.note.weapon":` Each step of the smith's work: +{n}% damage.`,"forge.note.shield":` Each step of the smith's work: +{n}% shield.`,"forge.each":`+{n}% a step`,"stat.armour":`Armour`,"stat.speed":`Speed`,"stat.weight":`Weight`,"stat.shield":`Shield`,"stat.damage":`Damage`,"stat.reach":`Reach`,"unit.kg":`{n} kg`,"unit.m":`{n} m`,"unit.cm":`{n} cm`,"shop.note.shield":`The shield takes the first blows, and blocked ones cost it little.`,"shop.note.noshield":`Not carried with the {name}: that takes both hands.`,"shop.blade":`The blade alone`,"shop.note.blade":`Without a shield the blade is the guard: hold it to the side the blow comes from and it holds, turn it there just as the blow lands and it is turned aside; the wrong side and the blow gets through. {n}% quicker on the feet.`,"shop.note.pair":`One in each hand`,"shop.note.two":`Both hands`,"shop.note.one":`One hand, with a shield`,"shop.note.fast":`: no shield, but +{n}% on your feet.`,"shop.note.wreck":` Wrecks a raised shield.`,"shop.note.weak":` Weak against a raised shield.`,"shop.note.swing":` Every swing costs {n} stamina.`,"set.title":`SETTINGS`,"set.sound":`Sound`,"set.on":`ON`,"set.off":`OFF`,"set.volume":`Volume`,"set.shake":`Camera shake`,"set.cue":`Sign of the coming blow`,"set.fps":`Show FPS`,"set.tips":`First-fight tips`,"set.tips.again":`SHOW AGAIN`,"set.lang":`Language`,"set.lang.auto":`Automatic`,"set.finisher":`Finisher slow-motion`,"fin.title":`Finisher!`,"fin.sub":`{name} falls`,"set.record":`{w} won · {l} lost`,"set.erase":`ERASE PROGRESS`,"set.erase.sure":`REALLY ERASE?`,"key.move":`Move`,"key.strike":`Strike`,"key.block":`Block`,"key.bash":`Shield blow`,"key.dodge":`Dodge`,"key.look":`Look`,"key.lock":`Lock on / off`,"key.pause":`Pause`,"key.move.m":`W A S D`,"key.strike.m":`Click (+ direction; hold: heavy blow)`,"key.block.m":`Hold right click + W A D S (or push the mouse) toward his blow`,"key.bash.m":`Block + click`,"key.dodge.m":`Space`,"key.lock.m":`F`,"key.pause.m":`Esc`,"key.move.t":`Left thumb`,"key.strike.t":`Attack (hold: heavy blow)`,"key.block.t":`Hold BLOCK, slide toward his blow`,"key.dodge.t":`Dodge`,"key.look.t":`Drag on the right`,"res.champion":`CHAMPION!`,"res.victory":`VICTORY`,"res.defeated":`DEFEATED`,"res.sub.champion":`Season {n} is yours. A new season begins: the same ten, tougher, for richer purses.`,"res.sub.won":`{name} yields`,"res.sub.fell":`{name} is down`,"res.sub.fell.n":`{name} is down · {n} of {of} beaten`,"res.sub.won.n":`{name} yields · {n} of {of} beaten`,"res.sub.lost":`{name} stands. Tougher armour saves your health.`,"res.winnings":`Winnings`,"res.consolation":`Consolation`,"res.purse":`Your purse`,"res.afford.set":`You can afford the {name} armour.`,"res.afford":`You can afford the {name}.`,"res.next":`NEXT RIVAL`,"res.again":`TRY AGAIN`,"res.school":`SCHOOL`,"res.train":`TRAIN`,"res.smith":`SMITH`,"res.xp":`+{n} XP`,"res.levelup":`LEVEL UP!`,"res.worked":`FEATS AT WORK`,"res.worked.n":`× {n}`,"res.gain.attr":`+{n} attribute point`,"res.gain.attrs":`+{n} attribute points`,"res.gain.tier":`New feat tier!`,"pay.purse":`Purse`,"pay.rematch":`Rematch purse`,"pay.champion":`Champion's purse`,"pay.crown":`Crown purse`,"pay.kept":`Armour kept ×{n}`,"pay.crowd":`The crowd liked it ({n}%)`,"pay.health":`Health left {n}%`,"pay.parries":`Parries ×{n}`,"pay.swift":`Swift victory`,"pay.title":`Champion of the arena`,"pay.show":`For a good show`,"pay.broken":`Armour broken ×{n}`,"pay.showmanship":`Showmanship +{n}%`,"lock.crown":`Win a village crown`,"lock.great":`Enter the Great Amphitheatre`,"lock.season":`Win a season`,"lock.short.crown":`Village crown`,"lock.short.great":`Great arena`,"lock.short.season":`Win a season`,"fight.leave":`Leave the fight`,"hud.round":`ROUND {n}`,"hud.click":`CLICK TO FIGHT`,"hud.tap":`TAP TO FIGHT`,"hud.paused.click":`PAUSED · CLICK TO FIGHT`,"hud.paused.tap":`PAUSED · TAP TO FIGHT`,"hud.hint":`WASD move · Click attack (+ direction) · Hold: heavy · Right click + W/A/D/S (or push the mouse): block that side · Block + click: shield · Space dodge · E signature · R feat`,"say.fight":`FIGHT!`,"say.victory":`VICTORY`,"say.defeated":`DEFEATED`,"say.bash":`SHIELD BASH`,"say.knockdown":`KNOCKDOWN`,"say.knocked":`KNOCKED DOWN`,"say.parry":`PARRY!`,"say.parried":`PARRIED!`,"say.guardbreak":`GUARD BREAK`,"say.rage":`RAGE!`,"say.wind":`SECOND WIND`,"say.disarm":`DISARMED HIM!`,"say.disarmed":`YOUR WEAPON!`,"say.winded":`OUT OF BREATH`,"say.surge":`LAST EFFORT!`,"say.surge.rival":`HE RALLIES`,"say.ovation":`THE CROWD ROARS!`,"say.scar.leg":`HIS LEG IS HURT`,"say.scar.arm":`HIS ARM IS HURT`,"say.scar.body":`HE IS WINDED FOR GOOD`,"say.scar.head":`A BLOW TO THE HEAD`,"say.scarred.leg":`YOUR LEG IS HURT`,"say.scarred.arm":`YOUR ARM IS HURT`,"say.scarred.body":`YOUR RIBS ARE HURT`,"say.scarred.head":`YOUR HEAD RINGS`,"wound.leg":`LEG`,"wound.arm":`ARM`,"wound.body":`RIBS`,"wound.head":`HEAD`,"hud.crowd":`CROWD`,"touch.target":`TARGET`,"hud.duo":`TWO RIVALS`,"hud.hint.duo":` · Q other rival`,"say.flank":`LOOK OUT`,"say.behind":`BEHIND YOU`,"say.onedown":`ONE DOWN`,"gate.duo":`Two rivals at once`,"pay.duo":`Purse for two`,"touch.attack":`ATTACK`,"touch.block":`BLOCK`,"touch.dodge":`DODGE`,"tip.skip":`Skip`,"tip.count":`{n} / {of} · T skips`,"tip.new":`NEW SKILL: {name}`,"tip.move":`MOVE`,"tip.move.m":`Walk with W A S D. You always face your rival.`,"tip.move.t":`Walk with your left thumb. You always face your rival.`,"tip.strike":`STRIKE`,"tip.strike.m":`Click to cut. Click again for a series of three.`,"tip.strike.t":`Tap ATTACK to cut. Tap again for a series of three.`,"tip.heavy":`HEAVY BLOW`,"tip.heavy.m":`Hold the click, then let go: slower, hits hard, breaks a raised shield.`,"tip.heavy.t":`Hold ATTACK: slower, hits hard, breaks a raised shield.`,"tip.block":`BLOCK`,"tip.block.m":`He attacks now. Hold the right mouse button to raise your shield.`,"tip.block.t":`He attacks now. Hold BLOCK to raise your shield.`,"tip.parry":`PARRY`,"tip.parry.m":`Hold the right mouse button and press to the side his blow comes from (W, A, D; S for a thrust), or push the mouse that way, just as his blade flashes: he reels, and your next blow is free.`,"tip.parry.t":`Hold BLOCK and slide your finger to the side his blow comes from just as his blade flashes: he reels, and your next blow is free.`,"tip.dodge":`DODGE`,"tip.dodge.m":`Space leaps out of the way (it costs stamina, the yellow bar).`,"tip.dodge.t":`DODGE leaps out of the way (it costs stamina, the yellow bar).`,"tip.win":`NOW WIN`,"tip.win.m":`Armour soaks up most of a blow. Break it off, then empty his health: the red bar.`,"tip.win.t":`Armour soaks up most of a blow. Break it off, then empty his health: the red bar.`,"armour.barbar":`Pit Fighter`,"armour.deri":`Leather`,"armour.gladyator":`Gladiator`,"armour.kuzeyli":`Northman`,"armour.zincir":`Chain`,"armour.lamel":`Lamellar`,"armour.hacli":`Crusader`,"armour.plaka":`Plate`,"armour.kara":`Black Knight`,"armour.altin":`Golden Champion`,"weapon.kilic":`Arming sword`,"weapon.pala":`Sabre`,"weapon.nacak":`Hand axe`,"weapon.hancer":`Twin daggers`,"weapon.topuz":`Mace`,"weapon.mizrak":`Spear`,"weapon.balta":`Twin axes`,"weapon.yaba":`Trident`,"weapon.agirkilic":`Great sword`,"weapon.teber":`Halberd`,"weapon.cekic":`War hammer`,"shield.pasli":`Rusty round shield`,"shield.kucuk":`Buckler`,"shield.skutum":`Scutum`,"shield.yuvarlak":`Round shield`,"shield.tahta":`Plank shield`,"shield.ucurtma":`Kite shield`,"shield.hasir":`Wicker shield`,"shield.utu":`Heater shield`,"shield.kule":`Tower shield`,"shield.dikenli":`Spiked shield`,"shield.gunes":`Sun shield`,"shield.yok":`No shield`,"rival.barbar":`Pit Fighter`,"rival.deri":`Poacher`,"rival.gladyator":`Gladiator`,"rival.kuzeyli":`Northman`,"rival.zincir":`Sergeant`,"rival.lamel":`Steppe Rider`,"rival.hacli":`Crusader`,"rival.plaka":`Iron Knight`,"rival.kara":`Black Knight`,"rival.altin":`Golden Champion`,"arena.sand-pit":`Sand pit`,"arena.village-pit":`Village fair pit`,"arena.amphitheatre":`Great amphitheatre`,"arena.amphitheatre.short":`Amphitheatre`,"arena.school":`The school`,"say.shake.off":`CAMERA SHAKE OFF`,"say.shake.on":`CAMERA SHAKE ON`,"say.cue.off":`BLOW SIGN OFF`,"say.cue.on":`BLOW SIGN ON`,"say.parry.n":`PARRY ×{n}`,"say.open":`WIDE OPEN!`,"say.answer":`BIG COUNTER!`,"tip.aim":`PARRY`,"tip.aim.m":`A sign shows where his blow comes from. Hold the right mouse button and press that way (W, A, D; S for a thrust) just before it lands: he reels, and your next blow is free.`,"tip.aim.t":`A sign shows where his blow comes from. Hold BLOCK and slide your finger that way just before it lands: he reels, and your next blow is free.`,"armour.hurda":`Scrap Iron`,"armour.agci":`Net Fighter`,"armour.bozkir":`Steppe Rider`,"armour.parali":`Sellsword`,"armour.aslan":`Lionskin`,"armour.kole":`Rags`,"rival.hurda":`Tinker`,"rival.agci":`Net Fighter`,"rival.bozkir":`Horse Archer`,"rival.parali":`Sellsword`,"rival.aslan":`Lion Hunter`,"rival.kole":`Slave`,"rival.s1b":`Cutpurse`,"rival.s3b":`Duellist`,"rival.f1b":`Raider`,"rival.f3b":`Watchman`,"rival.a2b":`Lancer`,"rival.a4b":`Hammer Knight`,"feat.hurda":`Scrapper`,"feat.hurda.text":`+{n}% damage to a rival lying on the ground.`,"feat.agci":`Tightening Net`,"feat.agci.text":`Every blow landed in a row adds +{n}% damage to the next (up to {under} blows).`,"feat.bozkir":`Rider's Charge`,"feat.bozkir.text":`The cut made out of a run does +{n}% damage.`,"feat.parali":`Paid in Full`,"feat.parali.text":`Every fight pays {n}% more gold.`,"feat.aslan":`Lion's Roar`,"feat.aslan.text":`Breaking a piece of the rival's armour gives {n} stamina back.`,"pay.paid":`Paid in full +{n}%`,"say.bind":`LOCKED! HAMMER ATTACK`,"say.bind.won":`THROWN BACK! HE IS OPEN`,"say.bind.down":`THROWN DOWN!`,"say.bind.lost":`HE THROWS YOU BACK`,"say.bind.fell":`HE THROWS YOU DOWN`,"say.shun":`HE SLIPS AWAY`,"rule.missio":`Fill the crowd. If you fall, they may spare you.`,"rule.mud":`The mud spreads. Fight on hard ground.`,"rule.sword":`No sword. Reach it. He will cut you off.`,"rule.mitte":`MITTE!`,"rule.mitte.sub":`The crowd spares you. Fight again.`,"say.mud":`MUD! YOU ARE SLOW`,"say.sun":`THE SUN IS IN YOUR EYES`,"say.stakes":`INTO THE STAKES!`,"say.stakes.you":`YOU HIT THE STAKES`,"say.wall":`INTO THE WALL!`,"say.wall.you":`YOU HIT THE WALL`,"say.burn":`INTO THE FIRE!`,"say.burn.you":`YOU ARE BURNING`,"hud.hint.touch":`Left thumb: move · ATTACK: tap to cut, hold for a heavy blow · BLOCK and slide: block that side · DODGE: leap away`,"card.new":`NEW MOVE`,"card.kick":`THE KICK`,"card.kick.m":`Two cuts caught on his shield, and the third click is a kick that knocks it open.`,"card.kick.t":`Two cuts caught on his shield, and the third tap is a kick that knocks it open.`,"card.branch":`CHOP AND SWEEP`,"card.branch.m":`Click, then HOLD the second click: a chop from above. Click, click, HOLD: a sweep all the way round.`,"card.branch.t":`Tap, then HOLD ATTACK: a chop from above. Tap, tap, HOLD: a sweep all the way round.`,"card.ram":`THE SHOULDER`,"card.ram.m":`W + click while his shield is up: your shoulder breaks his guard and drives him back. Drive him into the stakes.`,"card.ram.t":`Forward + ATTACK while his shield is up: your shoulder breaks his guard and drives him back. Drive him into the stakes.`,"card.bind":`WEAPONS LOCKED`,"card.bind.m":`When your blow and his meet, the blades lock. Hammer the click to throw him back.`,"card.bind.t":`When your blow and his meet, the blades lock. Hammer ATTACK to throw him back.`,"card.gkick":`KICK FROM THE GROUND`,"card.gkick.m":`Knocked down with him standing over you? Click: a kick that throws him off.`,"card.gkick.t":`Knocked down with him standing over you? Tap ATTACK: a kick that throws him off.`,"say.kick":`KICK! GUARD OPEN`,"say.kick.open":`KICK!`,"say.ram":`SHOULDER! GUARD BROKEN`,"say.ram.open":`SHOULDER!`,"say.stumble":`MISSED!`,"say.cut":`CUT SHORT!`,"say.spare":`HONOUR! THE CROWD ROARS`,"tip.kick":`OPEN HIS GUARD`,"tip.kick.m":`His shield is up. Click three times: after two cuts on the shield the third is a kick that knocks it open.`,"tip.kick.t":`His shield is up. Tap ATTACK three times: after two cuts on the shield the third is a kick that knocks it open.`,"kit.notch.1":`Battle-nicked`,"kit.notch.2":`Veteran`,"kit.wins":`{n} fights won in it`,"kit.dented":`Dented`,"kit.dented.text":`Takes {n}% less until it is mended.`,"kit.repair":`Repair`,"kit.repair.all":`Repair all worn`,"kit.paint.tunic":`Tunic`,"kit.paint.plume":`Crest and plume`,"kit.paint.arms":`Arms of the shield`,"kit.paint.own":`As it comes`,"trophy.laurel":`Laurel Helm`,"trophy.laurel.job":`The crowd warms to you {n}% faster.`,"trophy.jade":`Jade Heart`,"trophy.jade.job":`Stamina comes back {n}% faster.`,"trophy.sun":`Mantle of the Sun`,"trophy.sun.job":`+{n} stamina.`,"care.btn":`Care`,"care.title":`ARMOUR CARE`,"care.repair":`Repair`,"care.paint":`Paint`,"care.trophies":`Trophies`,"care.dents":`{n} dented parts: each takes {p}% less until repaired.`,"care.dents.one":`1 dented part: it takes {p}% less until repaired.`,"care.armour":`Armour {a} of {b}`,"care.worn":`worn`,"care.kept":`not worn`,"care.sound":`Nothing is dented. Your armour is sound.`,"care.rule":`A helmet, chest or shoulders broken off or beaten below a third in a fight comes out dented.`,"care.paint.note":`Paint is free. It shows on your fighter at once.`,"care.paint.noshield":`Your weapon leaves no hand for a shield: the arms show when you carry one.`,"care.trophies.n":`Armour trophies won: {n}`,"care.trophy.on":`At work`,"care.trophy.off":`Wear {part} to use it.`,"care.trophy.away":`Put away: it looks and works as the bought part.`,"care.trophy.wear":`Wear it`,"care.trophy.plain":`Put away`,"care.yard":`{n} parts dented: repair`,"care.yard.one":`Armour dented: repair`,"care.barracks":`Armour trophies {n}`,"news.title":`YOUR ARMOUR`,"news.dent":`Your {part} got dented: repair it at the smith.`,"news.notch.1":`New notches: your {set} armour is battle-nicked.`,"news.notch.2":`Your {set} armour is a veteran's now.`,"show.finisher":`The last cut +{a}%`,"show.shieldwork":`The shield takes {a}% less`,"show.applause":`Favour +{a}%`,"show.darling":`The crowd's purse +{a}%`,"barracks.trophies":`Trophies`,"barracks.titles":`Titles`,"barracks.notitles":`None yet. Beat the champion of a chapter and they will have a name for you.`,"cup.next":`{a} of {b}`,"cup.top":`All three won`,"cup.pit":`Cup of the Pit`,"cup.fair":`Palm of the Fair`,"cup.arena":`The Golden Champion's cup`,"cup.seasons":`Seasons won`,"cup.sides":`Side fights`,"cup.wins":`Fights won`,"cup.gold":`Gold earned`,"cup.sets":`Whole armours`,"cup.master":`Weapons mastered`,"title.of.champion":`Champion of the Arena`,"title.of.fair":`Champion of the Fair`,"title.of.pit":`Champion of the Pit`,"title.of.roads":`Man of the Back Roads`,"title.of.veteran":`Veteran of the Sand`,"title.of.collector":`Keeper of Armours`,"title.of.rich":`The Golden Purse`,"title.of.blade":`Master of Arms`,"chip.long":`Long reach`,"chip.close":`Close in`,"chip.quick":`Quick`,"chip.slow":`Slow`,"chip.heavy":`Heavy blows`,"chip.wreck":`Breaks shields`,"chip.weak":`Weak on shields`,"chip.cross":`Crossed guard`,"style.reach":`Keep away`,"style.reach.what":`Blows at the very tip hit harder and throw him back; up close the spear is weak. Stay at its length.`,"style.bleed":`Bleed`,"style.bleed.what":`Every sting opens a cut that bleeds through his armour. Stay on him: with no new cut the wounds close.`,"style.crush":`Crush the guard`,"style.crush.what":`Every blow on his guard wears it down until it gives way. A mace turns blows aside badly.`,"style.riposte":`Parry and answer`,"style.riposte.what":`Easier to parry, and the quick answer after a parry cuts much deeper.`,"perk.reach.2":`The tip reaches closer in`,"perk.reach.3":`The tip hits harder`,"perk.bleed.2":`Up to 7 bleeding cuts`,"perk.bleed.3":`A sting on a bleeding man gives breath back`,"perk.crush.2":`His guard wears down faster`,"perk.crush.3":`A broken guard leaves him open longer`,"perk.riposte.2":`An even longer moment to parry`,"perk.riposte.3":`Every parry gives breath back`,"trait.daze":`Stuns`,"trait.wide":`Too wide to parry`,"trait.hook":`Hooks the guard`,"trait.quick":`Fastest`,"trait.through":`Hurts through the guard`,"trait.push":`Throws him back`,"trait.down":`Knocks down`,"trait.round":`Hits all round`,"say.hook":`GUARD HOOKED!`,"say.hooked":`YOUR GUARD IS HOOKED`,"say.daze":`STUNNED!`,"say.dazed":`YOU ARE STUNNED`,"say.crushed":`GUARD CRUSHED!`,"say.bleed":`HE BLEEDS`,"wcard.sig":`Signature`,"wcard.sig.locked":`Signature move: land {n} blows`,"wcard.good":`Good against him`,"wcard.bad":`Hard against him`,"touch.sig":`SKILL`,"arenas.title":`THE ARENAS`,"arenas.village":`THE VILLAGE SIDE`,"arenas.village.sub":`open to every fighter: grow here first`,"arenas.great":`THE GREAT ARENA`,"arenas.great.sub":`a level and an entry fee, paid once`,"arenas.season":`Season {n} of {m}: the same men, tougher, for richer purses`,"arenas.season.free":`Season {n}: free play. You are the champion of the arenas`,"arenas.rung":`Rung {n}`,"arenas.two":`Two at once`,"arenas.champion":`Arena champion`,"arenas.locked":`LOCKED`,"arenas.needs":`needs both:`,"arenas.inside":`Inside: {n} rivals`,"arenas.open":`OPEN THE GATE`,"arenas.gate":`THE GATE`,"arenas.crown":`Crown won`,"arenas.half":`Rematches pay half`,"arenas.next":`Next:`,"arenas.again":`Rematch:`,"arenas.beaten":`{n} of {of} beaten`,"arenas.paid":`Fee paid`,"arenas.enter":`ENTER`,"arenas.rematch":`REMATCH`,"diff.easy":`EASY`,"diff.medium":`MEDIUM`,"diff.hard":`HARD`,"hazard.mud":`mud`,"hazard.stakes":`stakes`,"hazard.braziers":`braziers`,"hazard.sun":`low sun`,"door.title":`THE GATE`,"door.level":`Level {n}`,"door.you":`You are LV {n}`,"door.fee":`Entry fee`,"door.fee.short":`Fee`,"door.have":`You have {n}`,"door.have.left":`You have {n} · {m} left after paying`,"door.have.short":`You have {n} · {m} short`,"door.still":`Still needed:`,"door.levels":`{n} levels`,"door.levels.one":`1 level`,"door.gold":`{n} gold`,"door.ready":`Both are yours: the gate can open`,"door.inside":`WHO WAITS INSIDE`,"door.purses":`purses {n}`,"door.yours":`THE GATE IS YOURS TO OPEN`,"door.shut":`THE GATE IS SHUT`,"door.asks":`The gatekeeper of a great arena asks two things of a fighter from the village pits.`,"door.note.ok":`Paid once. The arena stays open for good, and its fights can be fought in any order with the others.`,"door.note.level":`Win in the village pits to grow: {n} more levels. The fee is paid once, and the arena stays open for good.`,"door.note.gold":`Paid once, the arena stays open for good. Earn the missing {n} gold in the village: the {name} pays {m}, rematches pay half.`,"door.pay":`PAY`,"door.pay.enter":`& ENTER`,"door.later":`NOT NOW`,"door.back":`BACK TO THE VILLAGE`,"champ.title":`THE CHAMPION'S GATE`,"champ.rule":`The Golden Champion fights only a fighter who wears the great arena's crown and a crown of the village.`,"champ.open":`Two crowns are yours: the Golden Champion waits.`,"champ.crowns":`{n} of 3 crowns`,"champ.fight":`FIGHT`,"champ.shut":`GATE SHUT`,"crite.crown":`THE CROWN OF THE {name}`,"crite.final":`THE GOLDEN CHAMPION HAS FALLEN`,"crite.next":`WHAT NOW`,"crite.door":`Its gate asks level {n} and {m} gold, paid once.`,"crite.great":`Win its crown: with a village crown it opens the champion's gate.`,"crite.village":`One crown of the village more opens the champion's gate.`,"crite.gate":`THE CHAMPION'S GATE IS OPEN`,"crite.gate.say":`The Golden Champion waits for you.`,"intro.dream":`One day, you will stand here.`,"intro.but":`But first…`,"intro.where":`Thracia · AD 107`,"intro.bought":`Bought for thirty coins.`,"intro.sister":`His village burned. His sister sold.`,"intro.lanista":`“Fight, slave. Or die in the mud.”`,"intro.lanista.who":`— Orbilius, the lanista`,"intro.win":`Win, and Rome will know your name.`,"intro.title":`Slave to Champion`,"intro.first":`Your first fight`,"intro.skip":`SKIP`,"set.film":`Opening film`,"set.film.play":`WATCH`,"hint.close":`CLOSE IN`,"hint.strike":`CLICK: STRIKE`,"hint.strike.t":`TAP: STRIKE`,"hint.block":`HOLD: BLOCK`,"hint.block.t":`HOLD: BLOCK`,"hint.heavy":`HOLD: HEAVY BLOW`,"hint.heavy.t":`HOLD: HEAVY BLOW`,"hint.kick":`3RD CLICK: KICK`,"hint.kick.t":`3RD TAP: KICK`,"hint.aim":`BLOCK TOWARD HIS BLOW`,"hint.aim.t":`SLIDE TOWARD HIS BLOW`,"hint.dodge":`DODGE`,"hint.dodge.t":`DODGE`,"hint.armour":`BREAK HIS ARMOUR`,"ri.weak":`Weak spot`,"ri.weak.noshield":`No shield`,"ri.weak.slow":`Slow with the {w}`,"ri.weak.brittle":`Armour cracks fast`,"ri.weak.heavy":`Heavy on his feet`,"ri.weak.short":`Short reach`,"ri.weak.long":`Get inside his reach`,"ri.weak.light":`Light blows`,"ri.weak.none":`Few weak spots`,"ri.champion":`{arena} champion`,"ri.ranked":`Emperor’s Games · {rank}`,"ri.with":`and {name}, {epithet}`,"ri.skip":`CLICK TO FIGHT`,"ri.skip.t":`TAP TO FIGHT`,"set.rintro":`Rival intros`},Ll=[{id:`en`,name:`English`},{id:`tr`,name:`Türkçe`},{id:`es`,name:`Español`},{id:`pt`,name:`Português`},{id:`ru`,name:`Русский`},{id:`de`,name:`Deutsch`},{id:`fr`,name:`Français`},{id:`it`,name:`Italiano`},{id:`pl`,name:`Polski`},{id:`id`,name:`Bahasa Indonesia`},{id:`vi`,name:`Tiếng Việt`},{id:`th`,name:`ไทย`},{id:`hi`,name:`हिन्दी`},{id:`ar`,name:`العربية`},{id:`zh`,name:`简体中文`},{id:`zh-TW`,name:`繁體中文`},{id:`ja`,name:`日本語`},{id:`ko`,name:`한국어`}],Rl=new Set([`ar`]),zl={en:Il},Bl=e=>Ll.some(t=>t.id===e),Vl=()=>Ll.map(e=>e.id).filter(e=>zl[e]),Hl={be:`ru`,kk:`ru`,uk:`ru`,uz:`ru`,ms:`id`,in:`id`};function Ul(e){if(typeof e!=`string`||!e)return null;let t=e.trim().replace(/_/g,`-`).toLowerCase();if(/^zh\b/.test(t))return/-hans\b/.test(t)?`zh`:/-(hant|tw|hk|mo)\b/.test(t)?`zh-TW`:`zh`;if(/^yue\b/.test(t))return`zh-TW`;let n=t.split(`-`)[0],r=Hl[n]??n;return Bl(r)&&r!==`zh-TW`?r:null}function Wl(){try{return Ul(new URLSearchParams(location.search).get(`lang`))}catch{return null}}function Gl(){try{for(let e of navigator.languages?.length?navigator.languages:[navigator.language]){let t=Ul(e);if(t)return t}}catch{}return null}function Kl(e,t=null){let n=Ul(t),r=Gl();return Wl()??Ul(e)??(n===`zh`&&r===`zh-TW`?r:n)??r??`en`}var ql=`en`,Jl=Il,Yl=()=>ql;function Xl(e){ql=zl[e]?e:`en`,Jl=zl[ql]??Il;try{document.documentElement.lang=ql,document.documentElement.classList.toggle(`rtl`,Rl.has(ql))}catch{}}function Zl(e,t){let n=Jl[e]??Il[e]??e;return t?n.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):e):n}var Ql=(e,t)=>Zl(e,t),$l=[`hip`,`hipRot`,`chest`,`head`,`rh`,`blade`,`lh`,`shield`,`off`,`homeL`,`homeR`,`rElb`,`lElb`,`kick`],eu=[`rh`,`lh`],tu=[`blade`,`shield`,`off`,`rElb`,`lElb`],q={hip:[0,-.08,0],hipRot:[.3,.06,0],chest:[.12,.05,0],head:[0,0,0],rh:[.1,-.3,.2],blade:[-.3,.8,.5],lh:[.16,-.17,.33],shield:[-.42,.05,.9],off:[.28,.8,.52],homeL:[-.17,.24,-.15],homeR:[.2,-.22,.55],rElb:[.5,-.6,-.6],lElb:[-.7,-.6,-.2],kick:[0,0,0]},J=(e,t=q)=>({...t,...e}),nu=J({hip:[0,-.03,0],hipRot:[.05,.2,0],chest:[.05,.1,0],rh:[.14,-.36,-.02],blade:[.2,-.55,-.8],lh:[.1,-.24,.22],shield:[-.8,0,.6],homeL:[-.11,0,0],homeR:[.11,0,0]}),ru=J({hip:[0,-.12,-.02],hipRot:[.35,.1,0],chest:[.15,.1,0],head:[0,.1,0],lh:[.2,0,.38],shield:[-.5,.1,.86],rh:[.14,-.34,-.02],blade:[-.1,.55,.8],homeL:[-.16,.26,-.15],homeR:[.18,-.24,.6]}),iu=J({hip:[0,-.1,.08],hipRot:[.05,.14,0],chest:[-.3,.12,0],lh:[0,.06,.55],shield:[-.8,.12,.6],rh:[.16,-.3,-.06],blade:[.1,.6,.6]},ru),au=J({hip:[0,-.07,-.12],hipRot:[.3,-.14,.04],chest:[.1,-.36,.14],head:[.15,-.3,.1],rh:[.3,-.26,.04],blade:[.5,.65,.3],lh:[-.14,-.26,.14],shield:[-.85,.1,.5]}),ou=J({hip:[0,-.1,-.1],hipRot:[.1,-.1,0],chest:[0,-.22,.12],head:[.2,-.25,.2],rh:[.32,-.3,0],blade:[.72,-.25,.5],lh:[-.25,-.3,.05],shield:[-.9,-.2,.3],homeL:[-.2,.08,-.3],homeR:[.2,-.16,.5]}),su=J({hip:[0,-.24,0],hipRot:[.2,.2,0],chest:[.1,.2,0],rh:[.14,-.32,0],blade:[.3,.3,-.6],lh:[.14,-.14,.3]}),cu=J({hip:[0,-.1,0],hipRot:[.2,.12,0],chest:[.1,.14,0],head:[0,-.1,0],rh:[.2,-.26,-.08],blade:[.4,.2,-.7],lh:[.1,-.1,.26],homeL:[-.12,.08,-.2],homeR:[.13,-.08,.3]}),lu=J({hip:[0,-.3,0],hipRot:[.25,.22,0],chest:[.12,.2,0],rh:[.14,-.32,.04],blade:[.2,.4,-.5],lh:[.16,-.12,.34],homeL:[-.2,.2,-.2],homeR:[.22,-.2,.5]}),uu=J({hip:[0,.035,0],hipRot:[.1,-.05,0],chest:[0,-.15,0],head:[0,-.25,0],rh:[.1,.5,.1],blade:[.05,1,.05],lh:[-.25,-.12,.2],shield:[-.8,.1,.5],homeL:[-.17,.06,-.25],homeR:[.17,.03,.25],rElb:[.8,-.2,-.3]}),du=J({hip:[0,-.5,-.02],hipRot:[0,.15,0],chest:[0,.3,0],head:[0,.45,0],rh:[.1,-.12,.36],blade:[0,-.9,.4],lh:[-.05,-.36,.12],shield:[-.9,0,.4],homeL:[-.14,.3,0],homeR:[.14,-.42,.1]});J({hip:[0,.04,0],hipRot:[0,0,0],chest:[0,0,0],rh:[.16,-.42,.08],blade:[.25,-.2,.95],lh:[-.16,-.36,.1],shield:[-.96,.05,.3],homeL:[-.14,.06,-.2],homeR:[.14,.04,.2],rElb:[.8,-.3,-.5],lElb:[-.8,-.3,-.5]});var fu=J({hip:[.02,-.06,-.05],hipRot:[.62,0,0],chest:[.58,-.04,-.05],rh:[.34,.1,-.12],blade:[.72,.34,-.6],lh:[.2,-.12,.36],homeL:[-.15,.36,-.1]}),pu=J({hip:[0,-.1,.12],hipRot:[0,.1,0],chest:[-.15,.18,.05],rh:[.05,.02,.52],blade:[-.3,.25,.92],lh:[.08,-.18,.28],homeL:[-.15,.36,-.1]}),mu=J({hip:[-.02,-.14,.16],hipRot:[-.35,.14,0],chest:[-.5,.25,.08],rh:[-.3,-.34,.26],blade:[-.55,-.45,.7],lh:[-.02,-.2,.2],shield:[-.7,.05,.7],homeL:[-.15,.36,-.1]}),hu=J({hip:[-.02,-.12,.1],hipRot:[-.4,.08,0],chest:[-.55,.12,0],rh:[-.34,-.05,.22],blade:[-.75,.35,-.25],lh:[-.05,-.25,.15],shield:[-.8,0,.6],homeL:[-.15,.36,-.1]}),gu=J({hip:[0,-.12,.13],hipRot:[.05,.1,0],chest:[0,.15,0],rh:[.1,-.02,.52],blade:[-.45,.1,.9],lh:[-.02,-.22,.2],shield:[-.7,0,.7],homeL:[-.15,.36,-.1],homeR:[.17,-.1,.45]}),_u=J({hip:[.03,-.1,.14],hipRot:[.45,.08,0],chest:[.45,.1,-.04],rh:[.42,-.02,.2],blade:[.85,.15,.4],lh:[.1,-.2,.3],homeL:[-.15,.36,-.1],homeR:[.17,-.1,.45]}),vu=J({hip:[0,-.14,-.08],hipRot:[.6,.05,0],chest:[.4,0,0],rh:[.12,-.22,-.16],blade:[-.2,.08,.97],lh:[.22,-.1,.42],rElb:[.3,-.2,-1],homeL:[-.15,.3,-.1]}),yu=J({hip:[0,-.2,.26],hipRot:[-.3,.22,0],chest:[-.35,.22,0],rh:[-.02,.05,.56],blade:[-.05,.4,.92],lh:[-.05,-.22,.1],shield:[-.85,0,.5],homeL:[-.15,.5,-.05],homeR:[.17,-.25,.6]}),bu=J({hip:[0,-.06,-.06],hipRot:[.4,-.04,0],chest:[.3,-.1,0],rh:[.2,.1,-.06],blade:[.3,.9,-.2],lh:[.22,-.06,.4]}),xu=J({hip:[.02,-.12,-.15],hipRot:[.55,-.1,0],chest:[.4,-.2,0],head:[0,-.05,0],rh:[.1,.42,-.1],blade:[.15,.72,-.68],lh:[.25,0,.42],shield:[-.4,.2,.9],homeL:[-.15,.3,-.1],rElb:[.9,-.1,-.3]}),Su=J({hip:[0,-.12,.12],hipRot:[.05,.12,0],chest:[0,.12,0],rh:[0,.25,.48],blade:[-.1,.8,.6],lh:[.1,-.15,.3],homeL:[-.15,.42,-.1]}),Cu=J({hip:[0,-.34,.28],hipRot:[-.35,.36,0],chest:[-.3,.5,0],head:[0,-.2,0],rh:[-.12,-.38,.4],blade:[-.15,-.55,.82],lh:[-.08,-.25,.05],shield:[-.85,0,.5],homeL:[-.15,.42,-.1]}),wu=J({hip:[.03,-.16,-.15],hipRot:[.75,.02,0],chest:[.5,-.05,0],rh:[.18,-.05,-.22],blade:[-.93,0,.36],lh:[.2,-.08,.44],shield:[-.3,.05,.95],rElb:[.6,.3,-1],homeL:[-.15,.3,-.1],homeR:[.2,-.3,.6]}),Tu=J({hip:[-.03,-.24,.34],hipRot:[-.55,.3,0],chest:[-.5,.2,0],rh:[-.08,.02,.56],blade:[.82,.02,.57],lh:[-.15,-.25,-.05],shield:[-.95,0,.2],homeL:[-.15,.62,-.05],homeR:[.18,-.34,.7]}),Eu=J({hip:[.07,-.14,-.06],hipRot:[.8,0,.05],chest:[.6,-.05,-.08],rh:[.46,-.05,-.12],blade:[.85,.1,-.5],lh:[.2,-.14,.36],rElb:[.6,-.3,-.8],homeL:[-.2,.3,-.1],homeR:[.24,-.22,.5]}),Du=J({hip:[0,-.2,.1],hipRot:[.05,.12,0],chest:[-.05,.14,0],rh:[.12,-.08,.54],blade:[.1,0,1],lh:[.05,-.2,.25],homeL:[-.24,.34,-.1],homeR:[.24,-.22,.5]}),Ou=J({hip:[-.09,-.2,.12],hipRot:[-.7,.14,-.04],chest:[-.7,.18,.06],rh:[-.42,-.1,.22],blade:[-.95,0,.2],lh:[-.1,-.24,.1],shield:[-.9,0,.4],homeL:[-.26,.34,-.1],homeR:[.22,-.2,.45]}),ku=J({hip:[-.07,-.14,-.04],hipRot:[-.6,.05,0],chest:[-.75,.1,0],rh:[-.4,0,.16],blade:[-.9,.15,-.35],lh:[-.08,-.26,.12],shield:[-.9,0,.4],homeL:[-.22,.3,-.1],homeR:[.22,-.2,.5]}),Au=J({hip:[0,-.2,.1],hipRot:[0,.12,0],chest:[0,.14,0],rh:[.08,-.06,.55],blade:[-.15,0,1],lh:[-.04,-.24,.16],shield:[-.8,0,.6],homeL:[-.22,.32,-.1],homeR:[.24,-.2,.5]}),ju=J({hip:[.09,-.2,.1],hipRot:[.7,.1,.04],chest:[.65,.1,-.06],rh:[.5,-.04,.1],blade:[.95,.05,.25],lh:[.14,-.2,.3],homeL:[-.2,.32,-.1],homeR:[.26,-.2,.45]}),Mu=J({hip:[0,-.06,-.1],hipRot:[.45,-.1,0],chest:[.35,-.15,0],rh:[.22,.3,0],blade:[.3,.9,-.3],lh:[.18,-.1,.4],homeL:[-.17,.1,-.15],homeR:[.2,-.4,.55]}),Nu=J({hip:[0,-.14,-.22],hipRot:[.1,-.14,0],chest:[-.25,.05,0],rh:[-.1,-.2,.5],blade:[-.3,-.2,.95],lh:[.12,-.12,.4],shield:[-.4,.1,.9],homeL:[-.17,.05,-.15],homeR:[.2,-.46,.55]}),Pu=J({hip:[0,0,.05],hipRot:[.5,.25,0],chest:[.5,.1,-.1],rh:[.3,.3,-.12],blade:[.6,.5,-.65],lh:[.1,-.1,.4],shield:[-.6,0,.8],homeL:[-.12,.4,0],homeR:[.14,-.4,.2]}),Fu=J({hip:[0,-.32,.3],hipRot:[-.6,.4,0],chest:[-.6,.35,.1],rh:[-.3,-.3,.3],blade:[-.7,-.5,.5],lh:[-.15,-.25,0],shield:[-.95,0,.3],homeL:[-.16,.7,-.05],homeR:[.18,-.4,.6]}),Iu=J({hip:[0,-.3,0],hipRot:[-.5,.3,0],chest:[-.5,.3,0],rh:[-.3,-.4,.15],blade:[-.6,-.7,.3],lh:[0,-.2,.2],shield:[-.9,0,.4],homeL:[-.2,.2,-.2],homeR:[.22,-.2,.5]}),Lu=J({hip:[0,-.16,.12],hipRot:[0,.1,0],chest:[.05,.05,0],rh:[.05,-.1,.54],blade:[0,.3,.95],lh:[.05,-.2,.25],homeL:[-.18,.4,-.1]}),Ru=J({hip:[.03,-.04,.16],hipRot:[.5,-.08,0],chest:[.5,-.15,-.05],rh:[.36,.36,.2],blade:[.6,.8,.1],lh:[.12,-.16,.32],rElb:[.9,-.2,-.2],homeL:[-.18,.4,-.1]}),zu=J({hip:[0,-.16,-.1],hipRot:[-.35,.1,0],chest:[-.3,.1,0],lh:[.16,-.05,.12],shield:[-.3,.1,.95],rh:[.2,-.3,-.1],blade:[.3,.5,-.6],homeL:[-.16,.2,-.15],homeR:[.2,-.26,.55]},ru),Bu=J({hip:[0,-.18,.3],hipRot:[.75,.25,0],chest:[.55,.15,0],lh:[.1,.05,.56],shield:[0,.1,1],rh:[.24,-.3,-.2],blade:[.4,.3,-.8],homeL:[-.14,.66,0],homeR:[.2,-.3,.6],lElb:[-.7,-.5,-.3]},ru),Vu=J({hip:[.04,-.2,-.04],hipRot:[.9,.05,0],chest:[.7,0,0],rh:[.4,.05,-.2],blade:[.7,.2,-.7],lh:[.1,-.1,.3],shield:[-.7,0,.7],rElb:[.6,-.2,-.8]}),Hu=J({hip:[0,-.05,.05],hipRot:[.1,.05,0],chest:[-.1,.05,0],rh:[.4,.02,.38],blade:[.75,0,.65],lh:[-.2,-.1,.1],shield:[-1,0,.1],homeL:[-.12,.05,-.1],homeR:[.12,-.05,.2]}),Uu=J({hip:[-.04,-.26,.16],hipRot:[-.6,.2,0],chest:[-.6,.25,.05],rh:[-.36,-.2,.28],blade:[-.9,-.2,.35],lh:[-.1,-.25,.1],shield:[-.9,0,.4],homeL:[-.2,.4,-.1],homeR:[.22,-.24,.5]}),Wu=J({hip:[0,-.12,-.04],hipRot:[.5,.08,0],chest:[.3,.05,0],lh:[.1,.02,.44],shield:[-.6,.1,.8],rh:[.16,.12,-.16],blade:[-.15,.1,1],rElb:[.7,.4,-.8]},ru),Gu=J({hip:[0,-.16,.26],hipRot:[-.4,.22,0],chest:[-.4,.12,0],lh:[.02,-.06,.36],shield:[-.8,.1,.6],rh:[-.04,.2,.52],blade:[0,-.08,1],homeL:[-.15,.56,-.05],homeR:[.18,-.3,.65]},ru),Ku=J({hip:[-.03,-.02,-.12],hipRot:[-.5,-.12,0],chest:[-.6,-.2,.05],head:[0,-.1,0],rh:[-.24,.42,.02],blade:[-.55,.65,-.55],lh:[-.06,-.2,.2],shield:[-.9,0,.4],rElb:[.5,.6,-.3],homeL:[-.16,.16,-.15],homeR:[.2,-.3,.5]}),qu=J({hip:[0,-.14,.14],hipRot:[.1,.16,0],chest:[0,.2,0],rh:[.04,.16,.52],blade:[-.1,.6,.8],lh:[.02,-.24,.2],shield:[-.8,0,.6],homeL:[-.16,.5,-.1]}),Ju=J({hip:[.04,-.4,.3],hipRot:[.65,.4,.05],chest:[.5,.5,0],head:[0,-.25,0],rh:[.34,-.38,.28],blade:[.5,-.7,.5],lh:[.14,-.2,.3],shield:[-.5,.1,.85],homeL:[-.16,.56,-.1],homeR:[.22,-.34,.6]}),Yu=J({hip:[0,-.26,-.08],hipRot:[-.2,.2,0],chest:[-.2,.2,0],lh:[.14,-.1,.16],shield:[-.2,-.1,.97],rh:[.26,-.3,-.12],blade:[.5,.2,-.8]},ru),Xu=J({hip:[0,-.06,.42],hipRot:[.85,.32,0],chest:[.6,.1,0],head:[0,-.1,0],lh:[.06,.16,.54],shield:[.05,.35,.93],rh:[.3,-.26,-.26],blade:[.5,.1,-.85],homeL:[-.14,.72,0],homeR:[.2,-.2,.6],lElb:[-.7,-.5,-.3]},ru),Zu=J({hip:[.02,-.16,-.04],hipRot:[.6,.1,0],chest:[.35,.1,0],rh:[.34,-.3,-.1],blade:[.8,-.1,-.6]},ru),Qu=J({hip:[-.02,-.2,.12],hipRot:[-.2,.16,0],chest:[-.4,.16,0],lh:[.16,-.04,.34],shield:[-.7,.1,.7],rh:[-.22,-.3,.42],blade:[-.85,-.15,.5],homeL:[-.16,.4,-.12]},ru),$u=J({hip:[0,-.62,-.3],hipRot:[0,-.55,0],chest:[0,-.35,0],head:[0,.3,0],rh:[.4,-.3,-.1],blade:[.9,-.1,.2],lh:[-.35,-.35,-.05],shield:[-.6,.7,.2],homeL:[-.2,.45,-.2],homeR:[.2,.5,.2]}),ed=J({hip:[-.02,-.16,.02],hipRot:[-.4,.1,0],chest:[-.2,.1,0],rh:[-.13,-.3,.42],blade:[-.66,-.7,.26]}),td=J({hip:[0,-.14,.12],hipRot:[0,.1,0],chest:[0,.12,0],rh:[.02,-.05,.52],blade:[-.35,-.15,.92]}),nd=J({hip:[.03,-.08,.14],hipRot:[.45,.05,0],chest:[.45,0,0],rh:[.36,.3,.2],blade:[.6,.75,.2]}),rd=J({hip:[.02,-.04,0],hipRot:[.6,0,0],chest:[.5,-.1,0],rh:[.2,.34,-.12],blade:[.35,.6,-.7]}),id=J({hip:[0,-.12,.14],hipRot:[.1,.1,0],chest:[0,.1,0],rh:[.04,.1,.5],blade:[-.25,.45,.85]}),ad=J({hip:[-.02,-.22,.22],hipRot:[-.4,.2,0],chest:[-.3,.2,0],rh:[-.13,-.3,.42],blade:[-.45,-.55,.7],homeR:[.18,-.3,.65],homeL:[-.15,.5,-.05]}),od=J({hip:[0,-.1,.14],hipRot:[-.2,.12,0],chest:[-.2,.15,0],rh:[.05,.2,.46],blade:[-.2,.5,.84]}),sd=J({hip:[0,-.12,.1],hipRot:[0,.1,0],chest:[.05,.12,0],rh:[-.05,.02,.52],blade:[-.4,-.3,.86]}),cd=J({hip:[.02,-.14,-.06],hipRot:[.5,0,0],chest:[.5,-.05,0],rh:[.2,-.28,.1],blade:[-.3,.2,.93]}),ld=J({hip:[.02,0,-.04],hipRot:[.5,-.08,0],chest:[.4,-.18,0],head:[0,-.1,0],rh:[.14,.42,-.14],blade:[.1,.55,-.83]}),ud=J({hip:[0,-.1,.12],hipRot:[.1,.1,0],chest:[0,.1,0],rh:[.02,.22,.46],blade:[-.1,.6,.8]}),dd=J({hip:[0,-.22,.2],hipRot:[-.25,.22,0],chest:[-.3,.3,0],rh:[-.02,-.2,.46],blade:[-.2,-.32,.92],homeR:[.18,-.3,.62],homeL:[-.15,.5,-.05]}),fd=J({hip:[.02,-.1,-.04],hipRot:[.7,.05,0],chest:[.6,0,0],rh:[.42,.12,-.08],blade:[.75,.2,-.63]}),pd=J({hip:[0,-.14,.12],hipRot:[.1,.1,0],chest:[.05,.1,0],rh:[.2,.05,.5],blade:[-.5,.05,.86]}),md=J({hip:[-.02,-.16,.16],hipRot:[-.5,.14,0],chest:[-.5,.12,0],rh:[-.06,-.08,.48],blade:[-.95,-.1,.2],homeR:[.18,-.3,.6],homeL:[-.15,.5,-.05]}),hd=J({hip:[-.02,-.08,.02],hipRot:[-.6,.05,0],chest:[-.55,0,0],rh:[-.14,.18,.4],blade:[-.85,.3,-.43]}),gd=J({hip:[0,-.14,.14],hipRot:[-.05,.1,0],chest:[-.05,.1,0],rh:[0,.08,.52],blade:[.4,.05,.9]}),_d=J({hip:[.02,-.2,.22],hipRot:[.5,.18,0],chest:[.5,.15,0],rh:[.4,-.1,.26],blade:[.9,-.15,.4],homeR:[.18,-.3,.62],homeL:[-.15,.5,-.05]}),vd=J({hip:[0,-.06,0],hipRot:[.3,0,0],chest:[.3,-.05,0],rh:[.3,.3,.05],blade:[.25,.9,-.35]}),yd=J({hip:[0,-.1,.1],hipRot:[.05,.08,0],chest:[0,.08,0],rh:[.12,.3,.44],blade:[-.05,.75,.66]}),bd=J({hip:[0,-.14,.16],hipRot:[-.15,.14,0],chest:[-.2,.15,0],rh:[.06,.12,.5],blade:[-.1,.05,.99]}),xd=J({hip:[0,.03,-.04],hipRot:[.2,-.08,0],chest:[.15,-.2,0],head:[0,-.1,0],rh:[.2,.46,.02],blade:[.1,.8,-.6]}),Sd=J({hip:[0,-.1,.12],hipRot:[0,.1,0],chest:[0,.1,0],rh:[.08,.34,.44],blade:[-.05,.7,.7]}),Cd=J({hip:[0,-.28,.24],hipRot:[-.15,.3,0],chest:[-.2,.38,0],head:[0,-.2,0],rh:[.04,-.2,.48],blade:[-.08,-.4,.91],homeR:[.18,-.3,.64],homeL:[-.15,.5,-.05]}),wd={sg_pala:{keys:[[0,q],[1,fd,`out`],[1.5,pd,`in`],[2,md,`lin`],[2.4,md,`out`],[3,q,`io`]]},sg_pala2:{keys:[[0,md],[1,hd,`out`],[1.5,gd,`in`],[2,_d,`lin`],[2.5,_d,`out`],[3,q,`io`]]},sg_topuz:{keys:[[0,q],[1,vd,`out`],[1.5,yd,`in`],[2,bd,`lin`],[2.3,bd,`out`],[3,q,`io`]]},sg_topuz2:{keys:[[0,bd],[1,xd,`out`],[1.5,Sd,`in`],[2,Cd,`lin`],[2.6,Cd,`out`],[3,q,`io`]]},sg_kilic:{keys:[[0,q],[1,ed,`out`],[1.5,td,`in`],[2,nd,`lin`],[2.4,nd,`out`],[3,q,`io`]]},sg_kilic2:{keys:[[0,nd],[1,rd,`out`],[1.5,id,`in`],[2,ad,`lin`],[2.5,ad,`out`],[3,q,`io`]]},sg_nacak:{keys:[[0,q],[1,od,`out`],[1.4,sd,`in`],[2,cd,`lin`],[2.4,cd,`out`],[3,q,`io`]]},sg_nacak2:{keys:[[0,cd],[1,ld,`out`],[1.5,ud,`in`],[2,dd,`lin`],[2.6,dd,`out`],[3,q,`io`]]},riposte:{keys:[[0,iu],[1,Wu,`out`],[1.6,Gu,`in`],[2.35,Gu,`out`],[3,q,`io`]]},crusher:{keys:[[0,q],[1,Ku,`out`],[1.5,qu,`in`],[2,Ju,`lin`],[2.6,Ju,`out`],[3,q,`io`]]},shove:{keys:[[0,ru],[1,Yu,`out`],[1.6,Xu,`in`],[2.4,Xu,`out`],[3,q,`io`]]},counter:{keys:[[0,ru],[1,Zu,`out`],[2,Qu,`in`],[2.4,Qu,`out`],[3,q,`io`]]},down:{keys:[[0,ou],[.2,$u,`in`],[.6,$u,`lin`],[.82,du,`io`],[1,q,`io`]]},stab:{keys:[[0,q],[1,wu,`out`],[1.65,Tu,`in`],[2.4,Tu,`out`],[3,q,`io`]]},sweepL:{keys:[[0,q],[1,Eu,`out`],[1.45,Du,`in`],[2,Ou,`lin`],[2.4,Ou,`out`],[3,q,`io`]]},sweepR:{keys:[[0,q],[1,ku,`out`],[1.45,Au,`in`],[2,ju,`lin`],[2.4,ju,`out`],[3,q,`io`]]},backcut:{keys:[[0,q],[1,Mu,`out`],[2,Nu,`in`],[2.4,Nu,`out`],[3,q,`io`]]},runcut:{keys:[[0,nu],[1,Pu,`out`],[2,Fu,`in`],[2.5,Fu,`out`],[3,q,`io`]]},rollcut:{keys:[[0,lu],[1,Iu,`out`],[1.5,Lu,`in`],[2,Ru,`lin`],[2.4,Ru,`out`],[3,q,`io`]]},bash:{keys:[[0,ru],[1,zu,`out`],[1.6,Bu,`in`],[2.3,Bu,`out`],[3,q,`io`]]},spin:{keys:[[0,q],[.45,bu,`io`],[1,Vu,`out`],[1.2,Hu,`out`],[1.75,Hu,`lin`],[2,Uu,`in`],[2.5,Uu,`out`],[3,q,`io`]]},l1:{keys:[[0,q],[.4,fu,`out`],[1,fu,`lin`],[1.55,pu,`in`],[2,mu,`lin`],[2.35,mu,`out`],[3,q,`io`]]},l2:{keys:[[0,mu],[1,hu,`out`],[1.5,gu,`in`],[2,_u,`lin`],[2.35,_u,`out`],[3,q,`io`]]},l3:{keys:[[0,_u],[1,vu,`out`],[1.7,yu,`in`],[2.4,yu,`out`],[3,q,`io`]]},heavy:{keys:[[0,q],[.22,bu,`out`],[1,xu,`io`],[1.5,Su,`in`],[2,Cu,`lin`],[2.6,Cu,`out`],[3,q,`io`]]},hit:{keys:[[0,q],[.28,au,`out`],[1,q,`io`]]},dodge:{keys:[[0,q],[.12,su,`out`],[.3,cu,`out`],[.58,cu,`lin`],[.72,lu,`in`],[1,q,`io`]]},kneel:{keys:[[0,au],[1,du,`io`]]},victory:{keys:[[0,q],[1,uu,`io`]]}},Td=J({hip:[.03,-.07,-.12],hipRot:[.1,-.14,-.05],chest:[-.3,-.3,-.16],head:[-.2,-.28,-.12],rh:[.2,-.3,.1],blade:[.2,.8,.4],lh:[.02,-.3,.2],shield:[-.6,.1,.75]}),Ed=J({hip:[0,-.16,-.24],hipRot:[.25,-.26,.03],chest:[.05,-.5,.08],head:[.05,-.5,.05],rh:[.42,-.12,-.04],blade:[.8,.5,.1],lh:[-.3,-.14,.02],shield:[-.95,.2,.2],homeL:[-.19,.1,-.2],homeR:[.22,-.34,.5]}),Dd=J({hip:[.03,-.05,-.06],hipRot:[.38,-.05,.05],chest:[.24,-.13,.14],head:[.2,-.12,.12],rh:[.34,-.24,.06],blade:[.6,.6,.3],lh:[.02,-.2,.2],shield:[-.5,.1,.8],homeL:[-.15,.22,-.15],homeR:[.27,-.24,.5]}),Od=J({hip:[-.03,-.05,-.06],hipRot:[.12,-.05,-.05],chest:[-.24,-.13,-.14],head:[-.2,-.12,-.12],rh:[.12,-.3,.14],blade:[-.1,.8,.45],lh:[-.2,-.24,.08],shield:[-.9,.1,.4],homeL:[-.25,.2,-.15],homeR:[.17,-.24,.5]}),kd=J({hip:[0,-.07,-.05],hipRot:[.3,.1,0],chest:[.1,.18,0],head:[0,.26,.06],rh:[.2,-.16,.16],blade:[.3,.75,.5],lh:[.02,-.08,.26],shield:[-.5,.45,.7],homeL:[-.2,.22,-.15],homeR:[.24,-.26,.55]}),Ad=J({hip:[0,-.1,-.22],hipRot:[.3,.2,0],chest:[.05,.3,0],head:[0,-.2,0],rh:[.16,-.22,.24],blade:[.35,.5,.7],lh:[-.02,-.2,.3],shield:[-.6,-.1,.75],homeL:[-.18,.12,-.15],homeR:[.2,-.34,.55]}),jd=J({hip:[.09,-.14,-.18],hipRot:[.55,-.14,.1],chest:[.42,-.26,.26],head:[.36,-.26,.24],homeL:[-.12,.12,-.2],homeR:[.34,-.3,.5]},Ed),Md=J({hip:[-.09,-.14,-.18],hipRot:[-.05,-.14,-.1],chest:[-.42,-.26,-.26],head:[-.36,-.26,-.24],rh:[.2,-.2,.06],blade:[.1,.8,.3],homeL:[-.32,.1,-.2],homeR:[.14,-.3,.5]},Ed),Nd=J({hip:[0,-.09,-.1],hipRot:[.3,.06,0],chest:[.1,.2,.06],head:[0,.34,.1],rh:[.26,-.1,.12],lh:[-.06,-.04,.2],homeL:[-.22,.14,-.2],homeR:[.26,-.3,.5]},Ed),Pd=J({hip:[0,-.18,-.34],hipRot:[.3,.44,0],chest:[.05,.5,0],head:[0,-.3,0],rh:[.2,-.2,.22],blade:[.5,.4,.6],lh:[-.08,-.2,.26],homeL:[-.19,.02,-.2],homeR:[.22,-.42,.5]},Ed),Fd=J({hip:[0,-.04,.05],hipRot:[0,.02,0],chest:[-.25,-.02,0],head:[0,-.08,0],rh:[-.02,.06,.54],blade:[-.05,.12,1],lh:[.12,-.22,.24],shield:[-.7,0,.7]}),Id=J({hip:[0,.01,0],hipRot:[.15,-.04,0],chest:[.05,-.14,0],head:[0,-.2,0],rh:[.12,.48,.08],blade:[0,1,.1],lh:[.14,-.14,.34],rElb:[.8,-.2,-.3]});Object.assign(wd,{hitR:{keys:[[0,q],[.28,Td,`out`],[1,q,`io`]]},hitHard:{keys:[[0,q],[.22,Ed,`out`],[.5,Ed,`lin`],[1,q,`io`]]},hit_left:{keys:[[0,q],[.26,Dd,`out`],[1,q,`io`]]},hit_right:{keys:[[0,q],[.26,Od,`out`],[1,q,`io`]]},hit_high:{keys:[[0,q],[.24,kd,`out`],[1,q,`io`]]},hit_thrust:{keys:[[0,q],[.26,Ad,`out`],[1,q,`io`]]},hitHard_left:{keys:[[0,q],[.22,jd,`out`],[.5,jd,`lin`],[1,q,`io`]]},hitHard_right:{keys:[[0,q],[.22,Md,`out`],[.5,Md,`lin`],[1,q,`io`]]},hitHard_high:{keys:[[0,q],[.2,Nd,`out`],[.5,Nd,`lin`],[1,q,`io`]]},hitHard_thrust:{keys:[[0,q],[.22,Pd,`out`],[.5,Pd,`lin`],[1,q,`io`]]},dare:{keys:[[0,q],[.22,Fd,`io`],[.42,Fd,`lin`],[.62,Id,`io`],[.82,Id,`lin`],[1,q,`io`]]},kneel2:{keys:[[0,au],[.2,Ed,`out`],[.42,ou,`io`],[.62,ou,`lin`],[1,du,`in`]]}});var Ld=J({hip:[0,-.1,0],hipRot:[.3,.1,0],chest:[.1,.1,0],head:[0,.05,0],rh:[-.04,-.08,.26],blade:[0,1,.15],lh:[.08,-.02,.36],off:[0,1,.15],rElb:[.5,-.8,-.2],lElb:[-.5,-.8,-.2]}),Rd=J({hip:[0,-.16,-.04],chest:[.05,.2,0],head:[0,.25,0],rh:[-.12,.08,.3],lh:[.14,.1,.32]},Ld),zd=J({hip:[0,-.12,-.03],hipRot:[.2,.08,0],chest:[.05,.08,0],head:[0,.08,0],rh:[.02,.02,.42],blade:[-.9,.42,.1],lh:[.02,-.16,.3],shield:[-.7,0,.7],rElb:[.7,-.5,-.3]}),Bd=J({hipRot:[-.1,.08,0],chest:[-.3,.06,0],lh:[.02,-.08,.12],rh:[-.02,-.06,.3]},Ld),Vd=J({hip:[0,-.12,.1],hipRot:[.5,.14,0],chest:[.45,.16,0],lh:[.14,.02,.62],rh:[0,-.1,.2],homeL:[-.16,.38,-.1]},Ld),Hd=J({hipRot:[.5,.06,0],chest:[.35,.04,0],rh:[.1,-.1,.06],lh:[.1,0,.34]},Ld),Ud=J({hip:[0,-.12,.12],hipRot:[-.2,.14,0],chest:[-.45,.18,0],rh:[-.12,.02,.62],lh:[.04,-.06,.22],homeL:[-.16,.38,-.1]},Ld),Wd=J({hip:[.02,-.14,-.06],hipRot:[.7,0,0],chest:[.6,-.06,0],rh:[.36,-.06,-.12],lh:[.12,0,.36],rElb:[1,-.1,-.4]},Ld),Gd=J({hip:[0,-.12,.12],hipRot:[0,.12,0],chest:[-.2,.14,0],rh:[.12,.06,.52],lh:[.06,-.06,.24],homeL:[-.16,.38,-.1]},Ld),Kd=J({hip:[-.02,-.14,.14],hipRot:[-.5,.16,0],chest:[-.65,.2,.06],rh:[-.34,.02,.3],lh:[.02,-.1,.18],homeL:[-.16,.38,-.1]},Ld),qd=J({hip:[0,-.5,.08],hipRot:[.1,.5,0],chest:[0,.55,0],head:[0,.2,0],rh:[.02,-.6,.34],blade:[.5,.1,.85],lh:[.04,-.3,.22],shield:[-.8,.2,.5],homeL:[-.14,.32,0],homeR:[.14,-.4,.1]}),Jd=J({hip:[0,-.16,-.08],hipRot:[0,.4,0],chest:[0,.42,0],head:[0,.3,0],rh:[.02,-.5,.16],blade:[.3,-.4,.85],lh:[.02,-.48,.16],shield:[-.9,0,.4],homeL:[-.2,.08,-.2],homeR:[.2,.04,.2]}),Yd=J({hip:[0,-.2,-.1],chest:[0,.56,0],head:[0,.4,0]},Jd),Xd=J({hip:[0,-.74,-.42],hipRot:[0,-1.05,0],chest:[0,-.3,0],head:[0,-.3,.2],rh:[.5,-.1,-.2],blade:[.95,-.2,.1],lh:[-.5,-.12,-.2],shield:[-.4,.9,0],homeL:[-.22,.5,-.25],homeR:[.22,.56,.25]}),Zd=J({hip:[-.1,-.02,-.1],hipRot:[-.25,-.3,-.15],chest:[.1,-.06,-.1],head:[.2,.25,0],rh:[.4,-.16,-.1],blade:[.55,.7,-.25],homeL:[-.14,.1,-.25],kick:[.46,.8,.25]}),Qd=J({hip:[-.2,-.02,.06],hipRot:[-.5,-.55,-.36],chest:[.2,-.1,-.15],head:[.3,.4,.2],rh:[.46,-.08,-.2],blade:[.75,.55,-.35],lh:[0,-.2,.25],homeL:[-.14,.1,-.3],kick:[.44,1,1]}),$d=J({hip:[0,-.12,.04],hipRot:[.25,.1,0],chest:[.1,.08,0],rh:[-.04,.1,.48],blade:[-.6,.76,.25],lh:[.2,-.12,.3],rElb:[.7,-.5,-.4],homeL:[-.16,.5,-.1],homeR:[.2,-.3,.6]}),ef=J({hip:[0,-.24,-.06],hipRot:[.55,.3,0],chest:[.3,.26,0],head:[-.3,.1,0],lh:[.1,-.2,.18],shield:[-.7,.1,.7],rh:[.2,-.32,-.1],blade:[.3,.4,-.7],homeL:[-.16,.3,-.15],homeR:[.2,-.3,.55]}),tf=J({hip:[-.04,-.2,.44],hipRot:[1,.42,-.08],chest:[.42,.3,-.1],head:[-.7,.05,0],lh:[.16,-.22,.1],shield:[-.9,.1,.4],rh:[.26,-.3,-.24],blade:[.4,.2,-.85],homeL:[-.14,.74,0],homeR:[.2,-.3,.6],lElb:[-.8,-.4,.2]}),nf=J({hip:[0,-.76,-.4],hipRot:[0,-1.12,0],chest:[0,-.22,0],head:[0,.35,0],rh:[.5,-.1,-.2],blade:[.95,-.2,.1],lh:[-.5,-.12,-.2],shield:[-.4,.9,0],homeL:[-.22,.2,-.25],homeR:[.22,.34,.25]}),rf=J({hip:[0,-.5,.06],hipRot:[0,.72,0],chest:[0,.5,0],head:[0,-.55,0],rh:[.12,-.12,.52],blade:[.5,.05,.86],lh:[-.1,-.12,.52],shield:[-.5,.8,.3],homeL:[-.16,-.46,0],homeR:[.16,-.54,.1],rElb:[.8,-.3,-.4],lElb:[-.8,-.3,-.4]}),af=J({hip:[0,-.34,0],hipRot:[0,.4,0],chest:[0,.34,0],head:[0,.3,0],rh:[.2,-.3,.3],blade:[.5,-.4,.7],lh:[-.2,-.3,.3],shield:[-.7,.4,.5],homeL:[-.16,-.3,0],homeR:[.16,-.4,.1]}),of=J({hip:[0,-.3,.06],hipRot:[0,.5,0],chest:[0,.3,0],head:[0,-.35,0],rh:[.14,-.2,.3],blade:[.2,.4,.8],lh:[-.02,-.4,.3],shield:[-.8,.3,.5]},du),sf=typeof location>`u`||new URLSearchParams(location.search).get(`kalkis`)!==`0`,cf=J({hip:[0,-.62,-.3],hipRot:[0,-.6,0],chest:[0,-.1,0],head:[0,.4,0],kick:[.3,.62,.15]},nf),lf=J({hip:[0,-.6,-.24],hipRot:[-.3,-.8,-.2],chest:[0,-.16,0],head:[0,.45,0],kick:[.4,.95,.9]},nf),uf={on:typeof location>`u`||new URLSearchParams(location.search).get(`tekme`)!==`0`},df=.45,ff=.95,pf=J({hip:[0,-.05,-.04],hipRot:[-.12,-.22,-.04],chest:[.1,-.06,-.1],head:[.2,.25,0],rh:[.4,-.16,-.1],blade:[.55,.7,-.25],homeL:[-.12,.08,-.05],kick:[.12,.45,df]}),mf=J({hip:[-.03,-.04,.1],hipRot:[-.14,-.42,-.06],chest:[.2,-.1,-.15],head:[.3,.4,.2],rh:[.46,-.08,-.2],blade:[.75,.55,-.35],lh:[0,-.2,.25],homeL:[-.12,.08,-.12],kick:[.1,1,ff]}),hf=J({hip:[0,-.62,-.12],hipRot:[0,-.8,0],chest:[0,-.1,0],head:[0,.4,0],kick:[.1,.5,df]},nf),gf=J({hip:[0,-.62,.02],hipRot:[0,-.86,0],chest:[0,-.16,0],head:[0,.45,0],kick:[.1,.65,ff]},nf);Object.assign(wd,{kick:uf.on?{keys:[[0,q],[1,pf,`out`],[1.3,mf,`in`],[2.5,mf,`lin`],[2.78,pf,`io`],[3,q,`io`]]}:{keys:[[0,q],[1,Zd,`out`],[1.3,Qd,`in`],[2.55,Qd,`lin`],[2.8,Zd,`io`],[3,q,`io`]]},bind:{keys:[[0,$d]]},shoulder:{keys:[[0,nu],[1,ef,`out`],[1.6,tf,`in`],[2.4,tf,`out`],[3,q,`io`]]},gkick:uf.on?{keys:[[0,nf],[1,hf,`out`],[1.3,gf,`in`],[2.25,gf,`lin`],[2.45,hf,`io`],[2.7,du,`io`],[3,q,`io`]]}:{keys:[[0,nf],[1,cf,`out`],[1.3,lf,`in`],[2.3,lf,`lin`],[2.6,du,`io`],[3,q,`io`]]},down:sf?{keys:[[0,ou],[.1,$u,`in`],[.2,nf,`out`],[.5,nf,`lin`],[.62,$u,`io`],[.75,du,`io`],[.88,of,`io`],[1,q,`io`]]}:{keys:[[0,ou],[.12,$u,`in`],[.24,nf,`out`],[.58,nf,`lin`],[.72,$u,`io`],[.86,du,`io`],[1,q,`io`]]},downKnee:sf?{keys:[[0,Ed],[.1,af,`in`],[.2,rf,`out`],[.5,rf,`lin`],[.7,du,`io`],[.86,of,`io`],[1,q,`io`]]}:{keys:[[0,Ed],[.12,af,`in`],[.24,rf,`out`],[.6,rf,`lin`],[.8,du,`io`],[1,q,`io`]]}});var _f=typeof location>`u`||new URLSearchParams(location.search).get(`dusus`)!==`0`,vf=J({...nf,rh:[.46,-.06,-.12],blade:[.86,.14,.48],shield:[-.45,.85,.15],..._f?{homeL:[-.22,.5,-.25],homeR:[.22,.5,.25]}:{}}),yf=J({...rf,hip:[0,-.4,.06]}),bf=J({...du,hip:[0,-.43,-.02],rh:[.16,-.12,.38],blade:[.3,.55,.78],lh:[-.06,-.26,.3],shield:[-.8,.3,.5],head:[0,.2,0]}),xf=J({...Ed,hip:[0,-.08,0],chest:[.05,-.28,.08],head:[.05,-.3,.05],homeL:bf.homeL,homeR:bf.homeR}),Sf=J({...bf,hip:[0,-.39,-.02],hipRot:[0,.22,0],chest:[0,.18,0],head:[0,.05,0]}),Cf=J({...of,hip:[-.05,-.24,.16],head:[0,-.1,0],homeL:[bf.homeL[0],.22,bf.homeL[2]],homeR:[bf.homeR[0],-.6,bf.homeR[2]]});Object.assign(wd,{buckle:{keys:[[0,xf],[.3,Sf,`in`],[.55,Sf,`lin`],[.8,Cf,`io`],[1,q,`io`]]}}),Object.assign(wd,{downM:{keys:[[0,ou],[.12,$u,`in`],[.22,vf,`out`],[.5,vf,`lin`],[.62,$u,`io`],[.75,bf,`io`],[.88,of,`io`],[1,q,`io`]]},downKneeM:{keys:[[0,Ed],[.12,af,`in`],[.22,yf,`out`],[.5,yf,`lin`],[.7,bf,`io`],[.86,of,`io`],[1,q,`io`]]}});var wf=J({hip:hf.hip,hipRot:hf.hipRot,chest:hf.chest,head:hf.head,kick:hf.kick},vf),Tf=J({hip:gf.hip,hipRot:gf.hipRot,chest:gf.chest,head:gf.head,kick:gf.kick},vf);Object.assign(wd,{riseM:{keys:[[0,vf],[.22,$u,`io`],[.45,bf,`io`],[.72,of,`io`],[1,q,`io`]]},gkickM:{keys:[[0,vf],[1,wf,`out`],[1.3,Tf,`in`],[2.1,Tf,`lin`],[2.26,wf,`io`],[2.45,$u,`io`],[2.66,bf,`io`],[2.84,of,`io`],[3,q,`io`]]}});var Ef=(e,t)=>{let n={};for(let r in e)n[`wg_`+r]={keys:[[0,e[r][0]]]},n[`wd_`+r]={keys:[[0,e[r][0]],[.4,e[r][1],`out`],[1,t,`io`]]};return n},Df=(e,t)=>{let n={};for(let r in e)n[`rp_`+r]=t(e[r][1],r);return n},Of=(e,t,n,r)=>({keys:[[0,e],[1,t,`out`],[1.6,n,`in`],[2.35,n,`out`],[3,r,`io`]]}),kf={high:[J({rh:[-.02,.36,.34],blade:[-.95,.12,.25],head:[0,-.1,0],rElb:[.9,-.2,-.2]},zd),J({chest:[.25,.08,0],rh:[.1,.38,.3],blade:[-.8,-.45,.35],rElb:[.9,-.2,-.2]},zd)],left:[J({chest:[-.25,.08,0],rh:[-.36,-.02,.36],blade:[-.12,.97,.2]},zd),J({chest:[-.4,.08,0],rh:[-.36,0,.46],blade:[-.3,.85,.43]},zd)],right:[J({chest:[.15,.08,0],rh:[-.2,-.3,.42],blade:[.12,.97,.18]},zd),J({chest:[.5,.08,0],rh:[.2,-.02,.36],blade:[.55,.8,.2]},zd)],thrust:[J({rh:[-.13,-.3,.35],blade:[-.75,-.25,.6]},zd),J({chest:[-.3,.08,0],rh:[-.25,-.3,.36],blade:[-.92,-.2,.33]},zd)]},Af=J({hip:[0,-.14,-.04],hipRot:[.2,.1,0],chest:[.08,.08,0],rh:[0,.1,.44],blade:[0,.6,.8],rElb:[.7,-.5,-.4]},zd),jf=J({hip:[0,-.12,-.04],hipRot:[.5,.08,0],chest:[.3,.05,0],rh:[.16,.12,-.16],blade:[-.15,.1,1],rElb:[.7,.4,-.8]},zd),Mf=J({hip:[0,-.16,.26],hipRot:[-.4,.22,0],chest:[-.4,.12,0],rh:[-.04,.2,.52],blade:[0,-.08,1],homeL:[-.15,.56,-.05],homeR:[.18,-.3,.65]},zd);Object.assign(wd,{...Ef(kf,zd),...Df(kf,e=>Of(e,jf,Mf,q)),fists:{keys:[[0,Ld]]},cover:{keys:[[0,Rd]]},wblock:{keys:[[0,zd]]},fbind:{keys:[[0,Af]]},punchL:{keys:[[0,Ld],[1,Bd,`out`],[1.7,Vd,`in`],[2.3,Vd,`out`],[3,Ld,`io`]]},punchR:{keys:[[0,Ld],[1,Hd,`out`],[1.7,Ud,`in`],[2.3,Ud,`out`],[3,Ld,`io`]]},hook:{keys:[[0,Ld],[1,Wd,`out`],[1.5,Gd,`in`],[2,Kd,`lin`],[2.5,Kd,`out`],[3,Ld,`io`]]},pickup:{keys:[[0,Ld],[.45,qd,`io`],[.7,qd,`lin`],[1,q,`io`]]},pant:{keys:[[0,q],[.2,Jd,`io`],[.4,Yd,`io`],[.6,Jd,`io`],[.8,Yd,`io`],[1,q,`io`]]},rise:sf?{keys:[[0,nf],[.3,$u,`io`],[.5,su,`io`],[.68,cu,`out`],[.86,lu,`in`],[1,q,`io`]]}:{keys:[[0,$u],[.25,su,`io`],[.5,cu,`out`],[.75,lu,`in`],[1,q,`io`]]},fall:{keys:[[0,Ed],[.45,$u,`in`],[1,Xd,`out`]]},finish_shield:{keys:[[0,q],[.2,Bu,`out`],[.45,xu,`io`],[.62,Cu,`in`],[.8,Cu,`lin`],[1,uu,`io`]]},finish_pair:{keys:[[0,q],[.18,Eu,`out`],[.36,Ou,`in`],[.5,ku,`out`],[.68,ju,`in`],[.82,ju,`lin`],[1,uu,`io`]]},finish_two:{keys:[[0,q],[.22,Vu,`out`],[.4,Hu,`out`],[.55,Ku,`io`],[.7,Ju,`in`],[.84,Ju,`lin`],[1,uu,`io`]]},finish_pole:{keys:[[0,q],[.2,wu,`out`],[.36,Tu,`in`],[.5,vu,`out`],[.66,yu,`in`],[.82,yu,`lin`],[1,uu,`io`]]}});var Nf=e=>[-e[0],e[1],e[2]],Pf=(e,t=.3)=>({...e,lh:Nf(e.rh),off:Nf(e.blade),lElb:Nf(e.rElb),hipRot:[e.hipRot[0]*t,e.hipRot[1],e.hipRot[2]],chest:[e.chest[0]*t,e.chest[1],e.chest[2]*t]}),Ff=e=>({...e,rh:Nf(e.lh),blade:Nf(e.off),rElb:Nf(e.lElb),lh:Nf(e.rh),off:Nf(e.blade),lElb:Nf(e.rElb),hip:[-e.hip[0],e.hip[1],e.hip[2]],hipRot:[.3-(e.hipRot[0]-.3)*.6,e.hipRot[1],-e.hipRot[2]],chest:[-e.chest[0],e.chest[1],-e.chest[2]]});function If(e,t,n){let r=new Map([[q,e.guard],[nu,e.run],[ru,e.block],[iu,e.parry]]),i=e=>{let n=r.get(e);return n||r.set(e,n=t(e)),n},a={};for(let e in wd)a[e]={keys:wd[e].keys.map(([e,t,n])=>[e,i(t),n])};return{...e,stagger:i(ou),clips:{...a,...n(i)}}}var Lf={lh:[-.1,-.24,.3],off:[-.4,.8,.42],lElb:[-.6,-.6,-.4]},Rf=new Set([du,$u,ou,au,Td,Ed,Dd,Od,kd,Ad,jd,Md,Nd,Pd,cu,su,lu,Ld,Rd,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd,Yd,Xd,nf,rf,af,cf,lf,Zd,Qd,pf,mf,hf,gf,ef,tf]),zf=J({rh:[.12,-.3,.2],blade:[-.02,.86,.5],...Lf}),Bf=e=>Rf.has(e)?{...e,off:e===du?[.1,-.9,.4]:[-.5,.6,.6]}:{...e,...Lf},Vf=J({lh:[-.14,-.36,.02],off:[-.2,-.5,-.8]},nu),Hf=J({chest:[-.12,.1,0],rh:[-.15,.04,.38],blade:[-.55,.8,.22],lh:[.15,0,.42],off:[.55,.8,.22],rElb:[.7,-.6,-.3],lElb:[-.7,-.6,-.3]},ru),Uf=J({lh:[.12,.1,.5],off:[.75,.6,.25],rh:[.1,-.24,.12],blade:[-.2,.8,.5]},iu),Wf=Pf(J({hip:[0,-.1,-.1],hipRot:[.3,-.08,0],chest:[0,-.2,0],rh:[.1,.4,-.06],blade:[.2,.75,-.62],rElb:[.9,-.1,-.3],homeL:[-.15,.3,-.1]}),.5),Gf=Pf(J({hip:[0,-.12,.12],hipRot:[.1,.12,0],chest:[0,.12,0],rh:[.02,.22,.48],blade:[-.1,.8,.6],homeL:[-.15,.42,-.1]})),Kf=Pf(J({hip:[0,-.3,.26],hipRot:[.1,.34,0],chest:[0,.48,0],head:[0,-.2,0],rh:[-.02,-.34,.42],blade:[-.12,-.5,.86],homeL:[-.15,.42,-.1]})),qf=Pf(uu,1),Jf=J({chest:[0,-.1,0],head:[0,-.15,0],rh:[-.12,.34,.3],blade:[-.6,.75,.2],lh:[.12,.34,.3],off:[.6,.75,.2],rElb:[.8,-.3,-.3],lElb:[-.8,-.3,-.3]}),Yf=J({chest:[0,-.16,0],head:[0,-.2,0],rh:[.3,.3,.1],blade:[.5,.85,.1],lh:[-.3,.3,.1],off:[-.5,.85,.1],rElb:[.8,-.3,-.3],lElb:[-.8,-.3,-.3]}),Xf={rh:[.2,-.3,.12],blade:[.05,.35,.94]},Zf={lh:[-.2,-.3,.12],off:[-.05,.35,.94]},Qf={cross:[J({head:[0,-.1,0],rh:[-.12,.34,.34],blade:[-.7,.62,.3],lh:[.12,.34,.34],off:[.7,.62,.3]},Hf),J({rh:[-.02,.3,.3],blade:[-.5,.8,.3],lh:[.02,.3,.3],off:[.5,.8,.3]},Hf)],high:[J({head:[0,-.1,0],rh:[-.02,.36,.34],blade:[-.95,.12,.25],...Zf},Hf),J({rh:[.1,.38,.3],blade:[-.8,-.45,.35],...Zf},Hf)],left:[J({chest:[-.3,.1,0],lh:[-.1,0,.4],off:[-.12,.97,.2],...Xf},Hf),J({chest:[-.4,.1,0],lh:[-.14,.02,.48],off:[-.3,.85,.43],...Xf},Hf)],right:[J({chest:[.15,.1,0],rh:[-.2,-.3,.42],blade:[.12,.97,.18],...Zf},Hf),J({chest:[.5,.1,0],rh:[.2,-.02,.36],blade:[.55,.8,.2],...Zf},Hf)],thrust:[J({lh:[.2,-.28,.42],off:[.3,.7,.65],...Xf},Hf),J({chest:[-.2,.1,0],lh:[-.05,-.2,.46],off:[-.2,.75,.63],...Xf},Hf)]},$f=J({hip:[0,-.14,-.04],hipRot:[.35,.08,0],chest:[.4,.1,0],rh:[.15,-.3,-.05],blade:[-.68,.05,.73],lh:[-.2,-.1,.3],off:[-.3,.8,.5]},zf),ep=J({hip:[0,-.2,.24],hipRot:[-.3,.18,0],chest:[-.45,.15,0],rh:[.2,-.12,.45],blade:[.68,-.05,.73],lh:[-.15,-.28,-.05],off:[.5,.1,.86],homeR:[.18,-.3,.62],homeL:[-.15,.5,-.05]},zf),tp=J({hip:[0,-.16,.26],hipRot:[.3,.18,0],chest:[.45,.12,0],lh:[-.3,.05,.4],off:[-.68,0,.73],rh:[.15,-.3,0],blade:[-.6,.15,.78],homeR:[.18,-.3,.62],homeL:[-.15,.5,-.05]},zf),np=J({hip:[0,-.2,-.12],hipRot:[0,.1,0],chest:[0,.18,0],rh:[.08,-.3,-.02],blade:[-.1,.1,.99],lh:[-.08,-.3,-.02],off:[.1,.1,.99]},zf),rp=J({hip:[0,-.26,.34],hipRot:[0,.3,0],chest:[0,.3,0],head:[0,-.15,0],rh:[-.14,-.02,.5],blade:[-.08,-.1,.99],lh:[.14,-.02,.5],off:[.08,-.1,.99],homeR:[.18,-.3,.66],homeL:[-.15,.5,-.05]},zf),ip=J({hip:[.02,-.08,-.04],hipRot:[.7,.04,0],chest:[.6,0,0],rh:[.4,.1,-.05],blade:[.7,.4,-.6],lh:[.02,-.05,.36],off:[.6,.5,.6]},zf),ap=J({hip:[0,-.14,.12],hipRot:[.1,.1,0],chest:[.05,.1,0],rh:[.22,.02,.5],blade:[-.45,.1,.89],lh:[-.05,-.05,.48],off:[-.5,.2,.84]},zf),op=J({hip:[-.02,-.2,.2],hipRot:[-.5,.18,0],chest:[-.5,.15,0],rh:[-.1,-.1,.44],blade:[-.9,-.1,.42],lh:[-.4,-.14,.24],off:[-.9,-.05,-.43],homeR:[.18,-.3,.62],homeL:[-.15,.5,-.05]},zf),sp=J({hip:[0,.02,-.08],hipRot:[0,-.08,0],chest:[0,-.2,0],head:[0,-.1,0],rh:[.32,.42,0],blade:[.3,.85,-.43],lh:[-.32,.42,0],off:[-.3,.85,-.43],homeL:[-.15,.3,-.1]},zf),cp=J({hip:[0,-.12,.12],hipRot:[0,.12,0],chest:[0,.12,0],rh:[.2,.3,.4],blade:[0,.6,.8],lh:[-.2,.3,.4],off:[0,.6,.8],homeL:[-.15,.42,-.1]},zf),lp=J({hip:[0,-.3,.26],hipRot:[0,.34,0],chest:[0,.45,0],head:[0,-.2,0],rh:[.08,-.14,.5],blade:[-.25,-.35,.9],lh:[-.08,-.14,.5],off:[.25,-.35,.9],homeR:[.18,-.3,.62],homeL:[-.15,.46,-.08]},zf),up=If({guard:zf,run:Vf,block:Hf,parry:Uf},Bf,e=>{let t=e=>({...e,off:[.3,.9,.3]}),n=[e(fu),e(pu),e(mu)].map(Ff);return{...Ef(Qf,Hf),...Df(Qf,(e,t)=>{let n=t===`left`||t===`thrust`;return Of(e,n?{...e,rh:[.2,-.24,-.04],blade:[-.1,.2,.97]}:{...e,lh:[-.2,-.24,-.04],off:[.1,.2,.97]},n?{...e,hip:[0,-.16,.26],chest:[-.4,.12,0],rh:[-.04,.2,.52],blade:[0,-.08,1]}:{...e,hip:[0,-.16,.26],chest:[.4,.12,0],lh:[.04,.2,.52],off:[0,-.08,1]},zf)}),l2:{keys:[[0,e(mu)],[1,n[0],`out`],[1.55,n[1],`in`],[2,n[2],`lin`],[2.35,n[2],`out`],[3,zf,`io`]]},l3:{keys:[[0,n[2]],[1,Wf,`out`],[1.6,Gf,`in`],[2,Kf,`lin`],[2.4,Kf,`out`],[3,zf,`io`]]},heavy:{keys:[[0,zf],[.45,Pf(bu,.6),`io`],[1,Wf,`out`],[1.5,Gf,`in`],[2,Kf,`lin`],[2.6,Kf,`out`],[3,zf,`io`]]},sg_balta:{keys:[[0,zf],[1,ip,`out`],[1.5,ap,`in`],[2,op,`lin`],[2.4,op,`out`],[3,zf,`io`]]},sg_balta2:{keys:[[0,op],[1,sp,`out`],[1.5,cp,`in`],[2,lp,`lin`],[2.6,lp,`out`],[3,zf,`io`]]},sg_hancer:{keys:[[0,zf],[1,$f,`out`],[1.6,ep,`in`],[2.3,ep,`out`],[3,zf,`io`]]},sg_hancer2:{keys:[[0,ep],[1,ep,`out`],[1.6,tp,`in`],[2.3,tp,`out`],[3,zf,`io`]]},sg_hancer3:{keys:[[0,tp],[1,np,`out`],[1.6,rp,`in`],[2.5,rp,`out`],[3,zf,`io`]]},crusher:{keys:[[0,zf],[1,Wf,`out`],[1.5,Gf,`in`],[2,Kf,`lin`],[2.6,Kf,`out`],[3,zf,`io`]]},bash:{keys:[[0,Hf],[1,t(zu),`out`],[1.6,t(Bu),`in`],[2.3,t(Bu),`out`],[3,zf,`io`]]},shove:{keys:[[0,Hf],[1,t(Yu),`out`],[1.6,t(Xu),`in`],[2.4,t(Xu),`out`],[3,zf,`io`]]},victory:{keys:[[0,zf],[1,qf,`io`]]},dare:{keys:[[0,zf],[.2,Yf,`io`],[.36,Jf,`in`],[.5,Yf,`out`],[.64,Jf,`in`],[.8,Yf,`out`],[1,zf,`io`]]}}}),dp=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},fp=(e,t,n={},r=q)=>J({rh:[e[0]-.23,e[1],e[2]],blade:dp(t),rElb:[.7,-.6,-.3],lElb:[-.8,-.4,.3],...n},r),pp=e=>({...e,rh:[e.rh[0]*.6-.12,e.rh[1],e.rh[1]<.12?Math.max(e.rh[2],.3):e.rh[2]]}),mp=J({rh:[.08,-.3,.2],blade:[-.62,.7,.35],rElb:[.8,-.4,-.5],lElb:[-.7,-.5,.4]}),hp=J({rh:[.08,-.3,.22],blade:[-.58,.72,.36],rElb:[.8,-.4,-.5],lElb:[-.7,-.5,.4]},nu),gp=J({rh:[.02,-.2,.36],blade:[-.7,.68,.2]},ru),_p=J({rh:[-.2,-.08,.36],blade:[-.38,.9,.16]},ru),vp=J({rh:[-.1,0,.46],blade:[-.7,.68,.1]},iu),yp=J({hip:[0,-.2,-.1],hipRot:[0,.16,0],chest:[0,.14,0],rh:[.02,-.12,.14],blade:[-.95,.3,.05]},ru),bp=J({hip:[0,-.12,.34],hipRot:[.2,.26,0],chest:[.1,.12,0],rh:[-.02,.02,.5],blade:[-.95,.3,.1],homeL:[-.14,.68,0],homeR:[.2,-.26,.6]},ru),xp=J({rh:[-.02,.22,.42],blade:[-1,.1,0],rElb:[.8,-.5,.2],lElb:[-.8,-.5,.2]},uu),Sp=J({hip:[0,-.06,.04],chest:[-.1,0,0],rh:[-.02,-.1,.34],blade:[-1,.1,0]}),Cp={homeL:[-.15,.3,-.1]},wp={homeL:[-.15,.46,-.08],homeR:[.19,-.26,.58]},Tp=e=>({right:t=>[fp(e?[.06-.06*t,.02,.38]:[.05-.08*t,-.24,.4],e?[.3+.4*t,.94-.3*t,-.1]:[.25+.12*t,.92-.2*t,-.12],{hip:[.02,-.1,-.14],hipRot:[.6,-.06,0],chest:[.45,-.08,0],...Cp}),fp(e?[.04,-.08,.42]:[.27,-.24,.22],[-.6,(e?.5:.45)-.4*t,.6],{hip:[0,-.12,.12],hipRot:[.5,.08,0],chest:[.45,.08,0],...wp}),fp(e?[0,-.22,.4]:[.24,-.3,.16],e?[-.85,-.3+.22*t,.45]:[-.82,-.12+.15*t,.55],{hip:[0,-.2+.08*t,.22],hipRot:[.4,.15,0],chest:[.5,.15,0],head:[0,-.1,0],...wp})],left:t=>[fp(e?[0,.02,.4]:[.02,-.1,.4],e?[-.4-.3*t,.9-.4*t,-.05]:[-.45-.3*t,.85-.45*t,0],{hip:[-.02,-.1,-.1],hipRot:[.1,-.04,0],chest:[-.2,-.06,0],...Cp}),fp(e?[0,-.1,.42]:[.27,-.26,.22],[-.75,.25-.2*t,e?.6:.58],{hip:[0,-.12,.12],hipRot:[.5,.08,0],chest:[.4,.08,0],...wp}),fp(e?[0,-.2,.42]:[.24,-.3,.16],e?[-.88,-.3+.25*t,.4]:[-.72,-.12+.15*t,.6],{hip:[.02,-.2+.08*t,.2],hipRot:e?[.6,.15,0]:[.7,.15,0],chest:e?[.5,.15,0]:[.6,.15,0],head:[-.5,-.1,0],...wp})]}),Ep=Tp(!1),Dp=Tp(!0),Op=fp([.06,-.24,.42],[.25,.93,.05],{hip:[0,-.06,-.06],hipRot:[.4,-.04,0],chest:[.3,-.08,0]}),[,kp,Ap]=Ep.right(0),jp=Ep.right(.25)[0],[Mp,Np,Pp]=Ep.right(.25),[Fp,Ip,Lp]=Ep.left(.35),[Rp,zp,Bp]=Ep.right(.6),[Vp,Hp,Up]=Ep.left(1),Wp=fp([.22,-.26,.22],[-.85,.06,.5],{hip:[0,-.06,.05],hipRot:[.5,.05,0],chest:[.45,.04,0],homeL:[-.12,.05,-.1],homeR:[.12,-.05,.2]}),Gp={high:[fp([.2,.36,.3],[-1,.08,.05],{head:[0,-.1,0]},gp),fp([.22,.3,.3],[-.85,-.45,.25],{},gp)],left:[fp([0,-.2,.4],[-.4,.9,-.15],{chest:[-.2,.08,0]},gp),fp([-.06,-.2,.4],[-.65,.75,-.1],{chest:[-.4,.08,0]},gp)],right:[fp([.08,-.3,.42],[-.45,.89,-.1],{chest:[.3,.08,0]},gp),fp([.2,-.34,.4],[-.2,.97,-.12],{chest:[.6,.08,0]},gp)],thrust:[fp([.2,-.32,.32],[-.82,-.14,.55],{},gp),fp([.2,-.3,.32],[-.95,-.12,.28],{chest:[-.25,.08,0]},gp)]},Kp={high:[fp([-.04,.2,.38],[.95,.25,.15],{head:[0,-.1,0]},_p),fp([-.04,.16,.4],[.8,-.5,.3],{},_p)],left:[fp([-.06,-.04,.4],[-.15,.97,.15],{chest:[-.3,.08,0]},_p),fp([-.06,-.02,.48],[-.3,.85,.43],{chest:[-.4,.08,0]},_p)],right:[fp([.05,-.22,.42],[-.35,-.85,.4],{chest:[.2,.08,0]},_p),fp([.1,-.22,.42],[.1,-.92,.38],{chest:[.55,.08,0]},_p)],thrust:[fp([.02,-.2,.44],[-.4,-.82,.4],{},_p),fp([.01,-.2,.44],[-.62,-.71,.33],{chest:[-.25,.08,0]},_p)]},qp={rh:[0,-.14,.36],blade:[-.9,.35,.1]},Jp=(e,t,n=qp)=>If(e,e=>Rf.has(e)&&e!==$u?{...e,...n}:pp(e),n=>({heavy:{keys:[[0,e.guard],[.45,Op,`io`],[1,jp,`out`],[1.5,kp,`in`],[2,Ap,`lin`],[2.6,Ap,`out`],[3,e.guard,`io`]]},crusher:{keys:[[0,e.guard],[1,jp,`out`],[1.5,kp,`in`],[2,Ap,`lin`],[2.6,Ap,`out`],[3,e.guard,`io`]]},sweepL:{keys:[[0,e.guard],[1,Rp,`out`],[1.45,zp,`in`],[2,Bp,`lin`],[2.4,Bp,`out`],[3,e.guard,`io`]]},sweepR:{keys:[[0,e.guard],[1,Vp,`out`],[1.45,Hp,`in`],[2,Up,`lin`],[2.4,Up,`out`],[3,e.guard,`io`]]},spin:{keys:[[0,e.guard],[.45,Op,`io`],[1,Rp,`out`],[1.2,Wp,`out`],[1.75,Wp,`lin`],[2,Bp,`in`],[2.5,Bp,`out`],[3,e.guard,`io`]]},bash:{keys:[[0,e.block],[1,yp,`out`],[1.6,bp,`in`],[2.3,bp,`out`],[3,e.guard,`io`]]},shove:{keys:[[0,e.block],[1,yp,`out`],[1.6,bp,`in`],[2.4,bp,`out`],[3,e.guard,`io`]]},victory:{keys:[[0,e.guard],[1,xp,`io`]]},dare:{keys:[[0,e.guard],[.22,Sp,`io`],[.42,Sp,`lin`],[.62,xp,`io`],[.82,xp,`lin`],[1,e.guard,`io`]]},...Ef(Gp,e.block),...Df(Gp,t=>am($p,em,t,e.guard)),...t(n)})),Yp=J({hipRot:[.55,.06,0],chest:[.5,0,0],rh:[-.03,-.33,.24],blade:[-.85,.1,.5],rElb:[.6,-.5,-.6],lElb:[-.8,-.5,-.2]}),Xp=J({rh:[.04,-.04,.3],blade:[-.9,.42,.1]},ru),Zp=J({rh:[0,.06,.4],blade:[-.8,.6,0]},iu),Qp=(e,t,n,r,i=q)=>J({hipRot:[.55,.06,0],chest:[.5,0,0],rh:[-.03-.87*e,-.33+t+.1*e,.24+.5*e],blade:[-.87,.1+n,.5],rElb:[.6,-.5,-.6],lElb:[-.8,-.5,-.2],...r},i),$p=Qp(-.2,0,0,{hip:[.02,-.12,-.1],homeL:[-.15,.3,-.1]}),em=Qp(.25,0,0,{hip:[-.02,-.16,.2],hipRot:[.45,.2,0],homeL:[-.15,.48,-.05],homeR:[.18,-.26,.6]}),tm=Qp(-.2,.1,.08,{hip:[.02,-.1,-.12],homeL:[-.15,.3,-.1]}),nm=Qp(.25,.1,.12,{hip:[-.02,-.18,.22],hipRot:[.45,.22,0],homeL:[-.15,.5,-.05],homeR:[.18,-.28,.62]}),rm=Qp(-.22,0,0,{},wu),im=Qp(.25,.04,0,{},Tu),am=(e,t,n=Yp,r=Yp)=>({keys:[[0,n],[1,e,`out`],[1.6,t,`in`],[2.35,t,`out`],[3,r,`io`]]}),om=Qp(-.1,.12,.06,{hip:[.01,-.06,-.04]}),sm=Qp(-.3,-.02,.04,{hip:[.03,-.24,-.2],hipRot:[.7,.05,0],homeL:[-.16,.28,-.12],homeR:[.2,-.32,.55]},wu),cm=Qp(.28,.12,.1,{hip:[-.03,-.26,.42],hipRot:[.35,.22,0],chest:[.4,.02,0],homeL:[-.15,.7,-.05],homeR:[.18,-.4,.75]},Tu),lm=Qp(-.1,.14,-.12,{hip:[.01,-.04,-.04]}),um=Qp(-.28,.06,-.14,{hip:[.03,-.14,-.18],hipRot:[.7,.05,0],homeL:[-.16,.28,-.12],homeR:[.2,-.32,.55]},wu),dm=Qp(.26,-.02,-.24,{hip:[-.03,-.34,.38],hipRot:[.35,.3,0],chest:[.4,.14,0],homeL:[-.15,.68,-.05],homeR:[.18,-.4,.74]},Tu),fm=Qp(.12,.14,.22,{hip:[-.02,-.16,.26],hipRot:[.45,.1,0],chest:[.45,-.05,0],homeL:[-.15,.6,-.05],homeR:[.18,-.36,.7]},Tu),pm=Jp({guard:Yp,run:hp,block:Xp,parry:Zp},()=>({l1:{keys:[[0,Yp],[1,$p,`out`],[1.6,em,`in`],[2.35,em,`out`],[3,Yp,`io`]]},l2:{keys:[[0,em],[1,tm,`out`],[1.6,nm,`in`],[2.35,nm,`out`],[3,Yp,`io`]]},l3:{keys:[[0,nm],[1,rm,`out`],[1.65,im,`in`],[2.4,im,`out`],[3,Yp,`io`]]},stab:am(rm,im),riposte:am($p,em),counter:am(tm,nm),sg_yaba:{keys:[[0,Yp],[.55,lm,`io`],[1,um,`out`],[1.6,dm,`in`],[2,dm,`lin`],[2.5,fm,`out`],[3,Yp,`io`]]},sg_mizrak:{keys:[[0,Yp],[.6,om,`io`],[1,sm,`out`],[1.65,cm,`in`],[2.5,cm,`out`],[3,Yp,`io`]]},runcut:am(rm,im),rollcut:am($p,em),backcut:am(tm,nm)})),mm=(e,[t,n,r],i)=>({keys:[[0,e],[1,t,`out`],[1.5,n,`in`],[2,r,`lin`],[2.4,r,`out`],[3,i,`io`]]}),hm=(e,[t,n,r],i)=>({keys:[[0,e],[.4,t,`out`],[1,t,`lin`],[1.5,n,`in`],[2,r,`lin`],[2.4,r,`out`],[3,i,`io`]]}),gm=Rp,_m=fp([.03,-.22,.42],[.28,.9,-.1],{hip:[.02,.02,-.14],hipRot:[.6,-.06,0],chest:[.45,-.08,0],head:[0,-.12,0],...Cp}),vm=kp,ym=fp([.2,-.38,.3],[-.72,-.5,.48],{hip:[0,-.36,.24],hipRot:[.4,.1,0],chest:[.5,.1,0],head:[0,-.12,0],...wp}),bm=Mp,xm=fp([.24,-.3,.16],[-.8,-.16,.58],{hip:[0,-.26,.3],hipRot:[.4,.15,0],chest:[.5,.15,0],head:[0,-.1,0],...wp}),Sm=fp([.24,-.3,.16],[-.82,-.06,.55],{hip:[.02,-.2,0],hipRot:[.4,.15,0],chest:[.5,.15,0],head:[0,-.1,0],...wp}),Cm=Jp({guard:mp,run:hp,block:gp,parry:vp},()=>({l1:hm(mp,[Mp,Np,Pp],mp),l2:mm(Pp,[Fp,Ip,Lp],mp),l3:am(rm,im,Lp,mp),sg_teber:{keys:[[0,mp],[1,bm,`out`],[1.5,xm,`in`],[2,Sm,`lin`],[2.5,Sm,`out`],[3,mp,`io`]]},sg_cekic:{keys:[[0,mp],[.45,gm,`io`],[1,_m,`out`],[1.45,vm,`in`],[2,ym,`lin`],[2.6,ym,`out`],[3,mp,`io`]]},stab:am(rm,im,mp,mp),riposte:am(tm,nm,vp,mp),...Df(Gp,e=>am(tm,nm,e,mp)),counter:mm(gp,[Mp,Np,Pp],mp),backcut:am(tm,nm,mp,mp),runcut:mm(mp,[Mp,Np,Pp],mp),rollcut:mm(Pp,[Fp,Ip,Lp],mp)})),wm=J({rh:[-.14,.01,.37],blade:[-.08,.96,.26],rElb:[.7,-.6,-.3],lElb:[-.8,-.4,.3]}),Tm=J({rh:[-.1,.18,.34],blade:[.15,.95,-.2],rElb:[.7,-.6,-.3],lElb:[-.8,-.4,.3]},nu),Em=J({rh:[-.2,.02,.4],blade:[.3,.92,.2]},iu),Dm=J({rh:[-.1,.18,.38],blade:[0,1,.1],rElb:[.8,-.3,.3],lElb:[-.8,-.3,.3]},uu),Om=[fp([.2,.06,.3],[.78,.36,-.5],{hip:[.03,-.16,-.16],hipRot:[.85,.02,0],chest:[.6,0,0],...Cp}),Dp.right(.25)[1],Dp.right(.25)[2]],km=Dp.left(.35),Am=Dp.right(.6),jm=Dp.left(1),Mm=Dp.left(.6),Nm=fp([.06,-.1,.38],[-.15,.85,.5],{},vu),Pm=fp([.02,0,.47],[.7,.08,.7],{},yu),Fm=fp([.06,-.1,.38],[-.15,.85,.5],{},wu),Im=fp([-.04,0,.44],[.87,.05,.5],{},Tu),Lm=fp([.04,.2,.36],[.12,.98,-.12],{hip:[0,0,-.06],hipRot:[.3,-.06,0],chest:[.2,-.12,0]}),Rm=Dp.right(0),zm=J({rh:[-.18,.08,.38],blade:dp([.42,.86,-.1])},Rm[0]),Bm=J({rh:[-.18,.26,.3],blade:dp([.2,.82,-.54]),hip:[.02,-.04,-.14]},Rm[0]),Vm=J({rh:[.02-.23,-.12,.42],blade:dp([-.85,.05,.5])},Wp),Hm=fp([.06,-.04,.34],[-.25,.95,-.15],{},Yu),Um=fp([.02,0,.5],[-.25,.95,-.15],{},Xu),Wm=J({rh:[.02-.23,-.1,.44],blade:dp([-.85,.15,.5])},Wp),Gm=J({rh:[.02-.23,-.04,.43],blade:dp([-.75,.4,.5])},Wp),Km=J({rh:[.08-.23,.14,.36],blade:dp([.5,.85,-.15]),hip:[.02,.02,-.12]},Rm[0]),qm=J({hip:[0,-.26,.24],head:[0,-.15,0]},Rm[2]),Jm=Jp({guard:wm,run:Tm,block:_p,parry:Em},()=>({...Ef(Kp,_p),...Df(Kp,e=>am(Nm,Pm,e,wm)),l1:hm(wm,Om,wm),l2:mm(Om[2],km,wm),l3:am(Nm,Pm,km[2],wm),stab:am(Fm,Im,wm,wm),riposte:am(Nm,Pm,Em,wm),sweepL:mm(wm,Am,wm),sweepR:mm(wm,jm,wm),counter:mm(wm,Om,wm),runcut:mm(Tm,Om,wm),backcut:mm(wm,Om,wm),rollcut:mm(Om[2],Mm,wm),heavy:{keys:[[0,wm],[.3,Lm,`out`],[1,Bm,`io`],[1.5,Rm[1],`in`],[2,Rm[2],`lin`],[2.6,Rm[2],`out`],[3,wm,`io`]]},crusher:{keys:[[0,wm],[1,zm,`out`],[1.5,Rm[1],`in`],[2,Rm[2],`lin`],[2.6,Rm[2],`out`],[3,wm,`io`]]},spin:{keys:[[0,wm],[.45,Lm,`io`],[1,Am[0],`out`],[1.2,Vm,`out`],[1.75,Vm,`lin`],[2,Am[2],`in`],[2.5,Am[2],`out`],[3,wm,`io`]]},bash:{keys:[[0,_p],[1,Hm,`out`],[1.6,Um,`in`],[2.3,Um,`out`],[3,wm,`io`]]},shove:{keys:[[0,_p],[1,Hm,`out`],[1.6,Um,`in`],[2.4,Um,`out`],[3,wm,`io`]]},sg_agirkilic:{keys:[[0,wm],[.45,Lm,`io`],[1,Am[0],`out`],[1.2,Wm,`out`],[1.75,Gm,`lin`],[2.1,Bm,`in`],[2.5,Bm,`out`],[3,wm,`io`]]},sg_agirkilic2:{keys:[[0,Bm],[1,Km,`out`],[1.5,Rm[1],`in`],[2,qm,`lin`],[2.6,qm,`out`],[3,wm,`io`]]},victory:{keys:[[0,wm],[1,Dm,`io`]]},dare:{keys:[[0,wm],[.22,Dm,`io`],[.42,wm,`io`],[.62,Dm,`io`],[.82,Dm,`lin`],[1,wm,`io`]]}}),{rh:[-.14,.01,.37],blade:[.2,.95,.2]}),Ym={shield:{guard:q,run:nu,block:ru,parry:iu,stagger:ou,clips:wd},pair:up,two:Cm,pole:pm};function Xm(e){let t={};for(let n of $l)t[n]=[e[n][0],e[n][1],e[n][2]];return t}function Zm(e,t){for(let n of $l)e[n][0]=t[n][0],e[n][1]=t[n][1],e[n][2]=t[n][2]}var Qm=e=>Math.hypot(e[0],e[1],e[2])||1e-6;function $m(e,t,n,r){for(let i of $l){let a=t[i],o=n[i],s=e[i];if(eu.includes(i)||tu.includes(i)){let e=Qm(a),t=Qm(o),n=a[0]/e+(o[0]/t-a[0]/e)*r,c=a[1]/e+(o[1]/t-a[1]/e)*r,l=a[2]/e+(o[2]/t-a[2]/e)*r,u=Math.hypot(n,c,l)||1e-6,d=eu.includes(i)?e+(t-e)*r:1;s[0]=n/u*d,s[1]=c/u*d,s[2]=l/u*d}else s[0]=a[0]+(o[0]-a[0])*r,s[1]=a[1]+(o[1]-a[1])*r,s[2]=a[2]+(o[2]-a[2])*r}}var eh=e=>e*e*(3-2*e);function th(e,t){return t===`lin`?e:t===`in`?e*e:t===`out`?1-(1-e)*(1-e):eh(e)}function nh(e,t,n){let r=e.keys,i=r.length;if(t<=r[0][0]){Zm(n,r[0][1]);return}if(t>=r[i-1][0]){Zm(n,r[i-1][1]);return}let a=0;for(;r[a+1][0]<t;)a++;$m(n,r[a][1],r[a+1][1],th((t-r[a][0])/(r[a+1][0]-r[a][0]),r[a+1][2]??`io`))}var rh={...Ym,great:Jm};function ih(e){let t=new Map,n=new Map,r=e.clone();return ah(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function ah(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)ah(e.children[r],t.children[r],n)}var oh=class extends E{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new fh(e)}),this.register(function(e){return new ph(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new hh(e)}),this.register(function(e){return new gh(e)}),this.register(function(e){return new _h(e)}),this.register(function(e){return new vh(e)}),this.register(function(e){return new dh(e)}),this.register(function(e){return new yh(e)}),this.register(function(e){return new mh(e)}),this.register(function(e){return new xh(e)}),this.register(function(e){return new bh(e)}),this.register(function(e){return new lh(e)}),this.register(function(e){return new Th(e,Y.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Th(e,Y.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Eh(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Dt.extractUrlBase(e);a=Dt.resolveURL(t,this.path)}else a=Dt.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Qe(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Dh){try{a[Y.KHR_BINARY_GLTF]=new Ah(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Y.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ng(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Y.KHR_MATERIALS_UNLIT:a[t]=new uh;break;case Y.KHR_DRACO_MESH_COMPRESSION:a[t]=new jh(i,this.dracoLoader);break;case Y.KHR_TEXTURE_TRANSFORM:a[t]=new Mh;break;case Y.KHR_MESH_QUANTIZATION:a[t]=new Nh;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function sh(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function ch(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Y={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},lh=class{constructor(e){this.parser=e,this.name=Y.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new I(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],be);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new We(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Ae(s),o.distance=c;break;case`spot`:o=new ot(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Jh(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},uh=class{constructor(){this.name=Y.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let r=[];e.color=new I(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],be),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Gt))}return Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},fh=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ch(this.parser,e,this.name)===null?null:Pe}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new C(e,e)}return Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ch(this.parser,e,this.name)===null?null:Pe}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ch(this.parser,e,this.name)===null?null:Pe}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SHEEN}getMaterialType(e){return ch(this.parser,e,this.name)===null?null:Pe}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new I(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],be)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Gt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ch(this.parser,e,this.name)===null?null:Pe}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_VOLUME}getMaterialType(e){return ch(this.parser,e,this.name)===null?null:Pe}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new I().setRGB(i[0],i[1],i[2],be),Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IOR}getMaterialType(e){return ch(this.parser,e,this.name)===null?null:Pe}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);return n===null?Promise.resolve():(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3),Promise.resolve())}},yh=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ch(this.parser,e,this.name)===null?null:Pe}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new I().setRGB(i[0],i[1],i[2],be),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Gt)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=Y.EXT_MATERIALS_BUMP}getMaterialType(e){return ch(this.parser,e,this.name)===null?null:Pe}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ch(this.parser,e,this.name)===null?null:Pe}extendMaterialParams(e,t){let n=ch(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=Y.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Ch=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},wh=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Th=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Eh=class{constructor(e){this.name=Y.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let n=this.parser.json,r=n.nodes[e];if(!r.extensions||!r.extensions[this.name]||r.mesh===void 0)return null;let i=n.meshes[r.mesh];for(let e of i.primitives)if(e.mode!==Lh.TRIANGLES&&e.mode!==Lh.TRIANGLE_STRIP&&e.mode!==Lh.TRIANGLE_FAN&&e.mode!==void 0)return null;let a=r.extensions[this.name].attributes,o=[],s={};for(let e in a)o.push(this.parser.getDependency(`accessor`,a[e]).then(t=>(s[e]=t,s[e])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(e=>{let n=e.pop(),r=n.isGroup?n.children:[n],i=e[0].count,a=[];for(let e of r){let n=new t,r=new L,o=new H,c=new L(1,1,1),l=new te(e.geometry,e.material,i);for(let e=0;e<i;e++)s.TRANSLATION&&r.fromBufferAttribute(s.TRANSLATION,e),s.ROTATION&&o.fromBufferAttribute(s.ROTATION,e),s.SCALE&&c.fromBufferAttribute(s.SCALE,e),l.setMatrixAt(e,n.compose(r,o,c));let d=null;for(let e in s)if(e===`_COLOR_0`){let t=s[e];l.instanceColor=new u(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(d===null){let e=l.geometry;d=new g,d.name=e.name;for(let t in e.attributes)d.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)d.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&d.setIndex(e.index),d.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)d.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(d.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(d.boundingSphere=e.boundingSphere.clone()),d.drawRange.start=e.drawRange.start,d.drawRange.count=e.drawRange.count,d.userData=Object.assign({},e.userData),l.geometry=d}let t=s[e];d.setAttribute(e,new u(t.array,t.itemSize,t.normalized))}Xe.prototype.copy.call(l,e),this.parser.assignFinalMaterial(l),a.push(l)}return n.isGroup?(n.clear(),n.add(...a),n):a[0]}))}},Dh=`glTF`,Oh=12,kh={JSON:1313821514,BIN:5130562},Ah=class{constructor(e){this.name=Y.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oh),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dh)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Oh,i=new DataView(e,Oh),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===kh.JSON){let r=new Uint8Array(e,Oh+a,t);this.content=n.decode(r)}else if(r===kh.BIN){let n=Oh+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},jh=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Y.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Hh[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Hh[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Rh[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,be,n)})})}},Mh=class{constructor(){this.name=Y.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Nh=class{constructor(){this.name=Y.KHR_MESH_QUANTIZATION}},Ph=class extends A{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Fh=new H,Ih=class extends Ph{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Fh.fromArray(i).normalize().toArray(i),i}},Lh={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Rh={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zh={9728:Be,9729:_e,9984:Wt,9985:me,9986:ut,9987:y},Bh={33071:De,33648:It,10497:Ue},Vh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hh={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Uh={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Wh={CUBICSPLINE:void 0,LINEAR:ie,STEP:ee},Gh={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Kh(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function qh(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Jh(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Yh(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Xh(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Zh(e){let t,n=e.extensions&&e.extensions[Y.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Qh(n.attributes):e.indices+`:`+Qh(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Qh(e.targets[n]);return t}function Qh(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function $h(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function eg(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var tg=new t,ng=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sh,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new j(this.options.manager):new f(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qe(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return qh(i,a,r),Jh(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Y.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Dt.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Vh[r.type],t=Rh[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new xe(i,e,n))}let a=[];return r.bufferView===void 0?a.push(null):a.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(a.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),a.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(a).then(function(e){let a=e[0],o=Vh[r.type],s=Rh[r.componentType],c=s.BYTES_PER_ELEMENT,l=c*o,u=r.byteOffset||0,d=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,f=r.normalized===!0,p,m;if(d&&d!==l){let e=Math.floor(u/d),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,l=t.cache.get(n);l||(p=new s(a,e*d,r.count*d/c),l=new i(p,d/c),t.cache.add(n,l)),m=new at(l,o,u%d/c,f)}else p=a===null?new s(r.count*o):new s(a,u,r.count*o),m=new xe(p,o,f);if(r.sparse!==void 0){let t=Vh.SCALAR,n=Rh[r.sparse.indices.componentType],i=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],i,r.sparse.count*t),u=new s(e[2],c,r.sparse.count*o);a!==null&&(m=new xe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(m.setX(t,u[e*o]),o>=2&&m.setY(t,u[e*o+1]),o>=3&&m.setZ(t,u[e*o+2]),o>=4&&m.setW(t,u[e*o+3]),o>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=zh[n.magFilter]||1006,t.minFilter=zh[n.minFilter]||1008,t.wrapS=Bh[n.wrapS]||1e3,t.wrapT=Bh[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new k(e);t.needsUpdate=!0,n(t)}),t.load(Dt.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Jh(e,a),e.userData.mimeType=a.mimeType||eg(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Y.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Y.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Y.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new $t,Ce.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ce,Ce.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return xt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Y.KHR_MATERIALS_UNLIT]){let e=r[Y.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new I(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],be),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Gt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Gh.OPAQUE;if(l===Gh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Gh.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Bt&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new C(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Bt&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Bt){let e=i.emissiveFactor;o.emissive=new I().setRGB(e[0],e[1],e[2],be)}return i.emissiveTexture!==void 0&&a!==Bt&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Gt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Jh(n,i),t.associations.set(n,{materials:e}),i.extensions&&qh(r,n,i),n})}createUniqueName(e){let t=z.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Y.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return ig(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Zh(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Y.KHR_DRACO_MESH_COMPRESSION]?i(o):ig(new g,o,t),o.mode===Lh.TRIANGLE_STRIP?e=e.then(e=>S(e,1)):o.mode===Lh.TRIANGLE_FAN&&(e=e.then(e=>S(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,s=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Kh(this.cache):this.getDependency(`material`,a[e].material);s.push(t)}return s.push(t.loadGeometries(a)),Promise.all(s).then(async function(n){let s=n.slice(0,n.length-1),c=n[n.length-1],l=[];for(let n=0,u=c.length;n<u;n++){let u=c[n],f=a[n],p,m=s[n];if(f.mode===Lh.TRIANGLES||f.mode===Lh.TRIANGLE_STRIP||f.mode===Lh.TRIANGLE_FAN||f.mode===void 0){let e=i.isSkinnedMesh===!0,t=u.hasAttribute(`skinIndex`)&&u.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),p=e&&t?new d(u,m):new Je(u,m),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(f.mode===Lh.LINES)p=new o(u,m);else if(f.mode===Lh.LINE_STRIP)p=new O(u,m);else if(f.mode===Lh.LINE_LOOP)p=new tn(u,m);else if(f.mode===Lh.POINTS)p=new qt(u,m);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+f.mode);Object.keys(p.geometry.morphAttributes).length>0&&Xh(p,i),p.name=t.createUniqueName(i.name||`mesh_`+e),Jh(p,i),f.extensions&&qh(r,p,f),t.assignFinalMaterial(p),l.push(p)}for(let n=0,r=l.length;n<r;n++)t.associations.set(l[n],{meshes:e,primitives:n});if(l.length===1)return i.extensions&&qh(r,l[0],i),l[0];let u=new de;i.extensions&&qh(r,u,i),t.associations.set(u,{meshes:e});for(let e=0,t=l.length;e<t;e++)u.add(l[e]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new ft(Ee.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new wt(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Jh(t,n),Promise.resolve(t)}loadSkin(e){let n=this.json.skins[e],r=[];for(let e=0,t=n.joints.length;e<t;e++)r.push(this._loadNodeShallow(n.joints[e]));return n.inverseBindMatrices===void 0?r.push(null):r.push(this.getDependency(`accessor`,n.inverseBindMatrices)),Promise.all(r).then(function(e){let r=e.pop(),i=e,a=[],o=[];for(let e=0,s=i.length;e<s;e++){let s=i[e];if(s){a.push(s);let n=new t;r!==null&&n.fromArray(r.array,e*16),o.push(n)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,n.joints[e])}return new pe(a,o)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new le(i,void 0,l);return Jh(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,tg)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new L().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let n=this.json,r=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=n.nodes[e],o=a.name?i.createUniqueName(a.name):``,s=[],c=i._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return c&&s.push(c),a.camera!==void 0&&s.push(i.getDependency(`camera`,a.camera).then(function(e){return i._getNodeRef(i.cameraCache,a.camera,e)})),i._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){s.push(e)}),this.nodeCache[e]=Promise.all(s).then(function(n){let s;if(s=a.isBone===!0?new ve:n.length>1?new de:n.length===1?n[0]:new Xe,s!==n[0])for(let e=0,t=n.length;e<t;e++)s.add(n[e]);if(a.name&&(s.userData.name=a.name,s.name=o),Jh(s,a),a.extensions&&qh(r,s,a),a.matrix!==void 0){let e=new t;e.fromArray(a.matrix),s.applyMatrix4(e)}else a.translation!==void 0&&s.position.fromArray(a.translation),a.rotation!==void 0&&s.quaternion.fromArray(a.rotation),a.scale!==void 0&&s.scale.fromArray(a.scale);if(!i.associations.has(s))i.associations.set(s,{});else if(a.mesh!==void 0&&i.meshCache.refs[a.mesh]>1){let e=i.associations.get(s);i.associations.set(s,{...e})}return i.associations.get(s).nodes=e,s}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new de;n.name&&(i.name=r.createUniqueName(n.name)),Jh(i,n),n.extensions&&qh(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ih(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Ce||e instanceof k)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Uh[i.path]===Uh.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Uh[i.path]){case Uh.weights:l=Ge;break;case Uh.rotation:l=fe;break;case Uh.translation:case Uh.scale:l=Te;break;default:switch(n.itemSize){case 1:l=Ge;break;default:l=Te}}let u=r.interpolation===void 0?ie:Wh[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Uh[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=$h(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof fe?Ih:Ph)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function rg(e,t,n){let r=t.attributes,i=new b;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new L(t[0],t[1],t[2]),new L(a[0],a[1],a[2])),e.normalized){let t=$h(Rh[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new L,t=new L;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=$h(Rh[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new l;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function ig(e,t,r){let i=t.attributes,a=[];function o(t,n){return r.getDependency(`accessor`,t).then(function(t){e.setAttribute(n,t)})}for(let t in i){let n=Hh[t]||t.toLowerCase();n in e.attributes||a.push(o(i[t],n))}if(t.indices!==void 0&&!e.index){let n=r.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});a.push(n)}return n.workingColorSpace!==`srgb-linear`&&`COLOR_0`in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${n.workingColorSpace}" not supported.`),Jh(e,t),rg(e,t,r),Promise.all(a).then(function(){return t.targets===void 0?e:Yh(e,t.targets,r)})}function ag(e,t){let n=e.index?e.toNonIndexed():e;return t&&n.computeVertexNormals(),n.setAttribute(`uv`,new xe(new Float32Array(n.attributes.position.count*2),2)),n}var og=(e,t,n,r=10)=>ag(new rt(e,e,n-t,r).translate(0,(t+n)/2,0),!1),sg=(e,t,n,r,i=1,a=1,o=1)=>ag(new N(e,12,8).scale(i,a,o).translate(t,n,r),!1),cg=(e,t,n)=>ag(new re(e,t,6,12).rotateX(Math.PI/2).translate(0,n,0),!1),lg=(e,t,n,r,i,a,o=0)=>ag(new he(e,t,n).translate(r,i,a).rotateY(o),!0);function ug(e,t,n,r,i,a=[0,1,0],o=8){let s=new qe(e,t,o).translate(0,t/2,0);return s.applyQuaternion(new H().setFromUnitVectors(new L(0,1,0),new L(...a).normalize())),ag(s.translate(n,r,i),!0)}function dg(e){let t=[],n=new L,r=new L,i=new L,a=new L,o=new L,s=([e,t,n,r])=>[new L(t,e,0),new L((t+n)/2,e,r),new L(n,e,0),new L((t+n)/2,e,-r)],c=(e,o,s,c)=>{a.crossVectors(n.copy(o).sub(e),r.copy(s).sub(e));let l=a.dot(i.copy(e).add(o).add(s).multiplyScalar(1/3).sub(c))<0;for(let n of l?[e,s,o]:[e,o,s])t.push(n.x,n.y,n.z)},l=e.map(s);for(let t=0;t+1<l.length;t++){let n=l[t],r=l[t+1];o.set((e[t][1]+e[t][2]+e[t+1][1]+e[t+1][2])/4,(e[t][0]+e[t+1][0])/2,0);for(let e=0;e<4;e++){let t=(e+1)%4;c(n[e],n[t],r[t],o),c(n[e],r[t],r[e],o)}}for(let[t,n]of[[0,1],[l.length-1,l.length-2]]){let r=l[t];o.set((e[n][1]+e[n][2])/2,e[n][0],0),c(r[0],r[1],r[2],o),c(r[0],r[2],r[3],o)}let u=new g;return u.setAttribute(`position`,new xe(new Float32Array(t),3)),ag(u,!0)}var fg=e=>ag(dg(e.map(([e,t,n,r])=>[e,-n,-t,r])).rotateZ(-Math.PI/2),!0),pg={topuz:()=>({wood:[og(.018,-.13,.48)],iron:[sg(.056,0,.57,0,1,1.15,1),og(.027,.44,.5,8),sg(.025,0,-.135,0),...[0,1,2,3,4,5].map(e=>lg(.05,.13,.016,.068,.57,0,e*Math.PI/3)),ug(.02,.08,0,.63,0)],leather:[cg(.02,.006,-.075),cg(.02,.006,.075)]}),cekic:()=>({wood:[og(.021,-.5,1.02)],iron:[lg(.2,.11,.11,.03,.99,0),lg(.035,.15,.15,.145,.99,0),og(.03,.9,1.06,8),ug(.042,.17,-.07,.99,0,[-1,-.25,0],4),ug(.022,.12,0,1.04,0),sg(.028,0,-.5,0),lg(.012,.26,.05,0,.8,0)],leather:[cg(.023,.006,-.08),cg(.023,.006,.08),cg(.023,.006,.28),cg(.023,.006,.44)]}),agirkilic:()=>({blade:[dg([[.1,-.05,.05,.011],[1.05,-.044,.044,.01],[1.2,-.03,.03,.007],[1.32,-.004,.004,.002]])],iron:[lg(.016,.62,.024,0,.45,0)],gold:[lg(.38,.032,.036,0,.085,0),sg(.026,-.19,.085,0),sg(.026,.19,.085,0),sg(.036,0,-.335,0),cg(.021,.007,-.1)],dark:[og(.02,-.31,.07)]}),hancer:()=>({blade:[dg([[.07,-.032,.032,.008],[.33,-.026,.026,.007],[.46,-.003,.003,.002]])],gold:[lg(.12,.02,.028,0,.062,0),sg(.022,0,-.084,0)],dark:[og(.017,-.072,.055)]}),yaba:()=>({wood:[og(.019,-.72,1.12)],iron:[og(.027,1.05,1.17,8),lg(.26,.034,.032,0,1.18,0),ug(.026,.09,0,-.72,0,[0,-1,0])],blade:[dg([[1.18,-.016,.016,.012],[1.44,-.02,.02,.011],[1.48,-.04,.04,.01],[1.6,-.003,.003,.002]]),...[-.112,.112].map(e=>dg([[1.18,e-.013,e+.013,.011],[1.36,e-.016,e+.016,.01],[1.39,e-.034,e+.034,.009],[1.49,e-.003,e+.003,.002]]))],leather:[cg(.021,.006,-.09),cg(.021,.006,.09),cg(.021,.006,.26),cg(.021,.006,.42)]}),teber:()=>({wood:[og(.02,-.75,1.28)],blade:[fg([[.012,1.06,1.24,.016],[.08,1.03,1.27,.013],[.16,.97,1.34,.008],[.21,.94,1.37,.0015]]),dg([[1.27,-.022,.022,.013],[1.35,-.032,.032,.012],[1.62,-.003,.003,.002]])],iron:[og(.028,1,1.29,8),fg([[-.19,1.085,1.1,.002],[-.11,1.12,1.17,.008],[-.012,1.11,1.2,.012]]),ug(.026,.09,0,-.75,0,[0,-1,0]),lg(.012,.3,.052,0,.86,0)],leather:[cg(.022,.006,-.09),cg(.022,.006,.09),cg(.022,.006,.3),cg(.022,.006,.46)]})};function mg(e){let t=[];for(let[n,r]of Object.entries(pg))for(let[i,a]of Object.entries(r())){let r=p(a);r.setAttribute(`_ao`,new xe(new Float32Array(r.attributes.position.count).fill(1),1)),t.push({attach:`sword`,kind:i,tag:n,geo:r,mat:i}),e.includes(n)&&t.push({attach:`offhand`,kind:i,tag:n,geo:r,mat:i})}return t}var hg={on:new URLSearchParams(location.search).get(`sallanma`)!==`0`},gg={back:.2,side:.07,up:.08,flare:.07},_g=55,vg=80,yg=7,bg=new L(0,.02,.2),xg=.45;function Sg(){return{back:{value:new Se},skirt:{value:new Se},p:new L,v:new L,init:!1,t:0,phase:Math.random()*6.28,s:[0,0,0],sv:[0,0,0],hips:new L,yaw:0,skirtOn:!1,ph:0,most:0,inward:0,bad:!1}}var Cg=new H,wg=new H,Tg=new L,Eg=new L,Dg=new L,Og=new L,kg=new L,Ag=new L;function jg(e,t){let n=e.sway;if(!n||!hg.on||!n.init)return;e.cuirass.getWorldQuaternion(Cg);let r=Math.random()<.5?-1:1;n.v.addScaledVector(Dg.set(r*.7,.5,1.1).applyQuaternion(Cg),t*1.4),n.sv[0]+=r*t*.5,n.sv[2]+=t*.9}function Mg(e,t,n=!1){let r=e.sway;if(!r||!hg.on||t<=0)return;if(t=Math.min(t,.1),r.t+=t,Ng(e,r,t),n){r.back.value.set(0,0,0,0),r.init=!1;return}e.cuirass.updateWorldMatrix(!0,!1),e.cuirass.getWorldQuaternion(Cg),wg.copy(Cg).invert(),Og.set(0,-1,0).applyQuaternion(wg),Eg.copy(bg).addScaledVector(Og.add(kg.set(0,1,0)),xg),Eg.x+=.012*Math.sin(r.t*1.3+r.phase),Eg.z+=.008*(1+Math.sin(r.t*.9+r.phase*2)),e.cuirass.localToWorld(Tg.copy(Eg)),(!r.init||r.p.distanceToSquared(Tg)>1)&&(r.p.copy(Tg),r.v.set(0,0,0),r.init=!0);let i=Math.ceil(t/(1/120)),a=t/i;for(let e=0;e<i;e++)Dg.copy(Tg).sub(r.p).multiplyScalar(_g).addScaledVector(r.v,-3.2),r.v.addScaledVector(Dg,a),r.p.addScaledVector(r.v,a);e.cuirass.localToWorld(kg.copy(bg)),Dg.copy(r.p).sub(kg).applyQuaternion(wg),Number.isFinite(Dg.x+Dg.y+Dg.z)||(r.bad=!0,Dg.set(0,0,0),r.v.set(0,0,0)),r.inward=Math.max(r.inward,-Dg.z);let o=Ag.copy(Dg);if(Dg.z=Math.min(gg.back,Math.max(0,Dg.z)),Dg.x=Math.max(-gg.side,Math.min(gg.side,Dg.x)),Dg.y=Math.max(-.03,Math.min(gg.up,Dg.y)),Dg.z!==o.z||Dg.x!==o.x||Dg.y!==o.y){let e=Og.copy(r.v).applyQuaternion(wg);Dg.z!==o.z&&(e.z=0),Dg.x!==o.x&&(e.x*=.3),Dg.y!==o.y&&(e.y=0),r.v.copy(e.applyQuaternion(Cg)),r.p.copy(kg).add(Og.copy(Dg).applyQuaternion(Cg))}let s=(Dg.z*Dg.z+Dg.x*Dg.x)/(2*xg);r.ph+=t*(1.5+25*Math.min(1,r.v.length())),r.back.value.set(Dg.x,Math.min(gg.up,Dg.y+s),Dg.z+.5*Math.abs(Dg.x),r.ph%6283.185),r.most=Math.max(r.most,Math.hypot(r.back.value.x,r.back.value.y,r.back.value.z))}function Ng(e,t,n){e.hips.updateWorldMatrix(!0,!1),e.hips.getWorldPosition(Tg),(!t.skirtOn||t.hips.distanceToSquared(Tg)>1)&&(t.hips.copy(Tg),t.yaw=Pg(e),t.skirtOn=!0);let r=Pg(e),i=r-t.yaw;i=Math.atan2(Math.sin(i),Math.cos(i)),Dg.copy(Tg).sub(t.hips).divideScalar(n),t.hips.copy(Tg),t.yaw=r,e.hips.getWorldQuaternion(Cg),Dg.applyQuaternion(Cg.invert());let a=Math.hypot(Dg.x,Dg.z),o=[-Dg.x*.02,-Dg.z*.02,Math.min(.03,Math.abs(i/n)*.006+a*.004)];for(let e=0;e<3;e++){let r=(Math.max(-.06,Math.min(.06,o[e]))-t.s[e])*vg-t.sv[e]*yg;t.sv[e]+=r*n,t.s[e]+=t.sv[e]*n,Number.isFinite(t.s[e])||(t.bad=!0,t.s[e]=0,t.sv[e]=0)}let s=Math.hypot(t.s[0],t.s[1]),c=s>gg.flare?gg.flare/s:1;t.skirt.value.set(t.s[0]*c,t.s[1]*c,Math.max(0,Math.min(gg.flare*.6,t.s[2])),0)}function Pg(e){return e.hips.getWorldQuaternion(Cg),kg.set(0,0,-1).applyQuaternion(Cg),Math.atan2(kg.x,-kg.z)}var Fg=35*Math.PI/180,Ig=8*Math.PI/180,Lg=V.hipY+V.waist,Rg=Lg+V.neck+.125,zg=.9,Bg=null,Vg=[],Hg=!1,Ug=new Map,Wg={x:.108,y:-.03,z:-.162,yaw:-.421},Gg=e=>new t().makeRotationY(e*Wg.yaw).setPosition(e*Wg.x,Lg+Wg.y,Wg.z);function Kg(){let e=(e,n,r,i=0)=>new t().makeRotationZ(i).setPosition(e,n,r),n=new t;Ug.set(`hips`,e(0,V.hipY,0)).set(`chest`,e(0,Lg,0)).set(`cuirass`,e(0,Lg,0)),Ug.set(`rimL`,Gg(-1)).set(`rimR`,Gg(1)),Ug.set(`head`,e(0,Rg,0)).set(`helmet`,e(0,Rg,0));for(let[t,r]of[[-1,`L`],[1,`R`]]){let i=t*V.shoulderX,a=Lg+V.shoulderY,o=t*Math.sin(Fg),s=-Math.cos(Fg);Ug.set(`upper`+r,e(i,a,0,t*Fg)).set(`fore`+r,e(i+o*V.upper,a+s*V.upper,0,t*Fg)),Ug.set(`pauldron`+r,e(t*(V.shoulderX+.012),a+.03,0));let c=t*V.hipX,l=V.hipY-V.hipDrop,u=t*Math.sin(Ig),d=-Math.cos(Ig),f=V.thigh+V.shin;Ug.set(`thigh`+r,e(c,l,0,t*Ig)).set(`shin`+r,e(c+u*V.thigh,l+d*V.thigh,0,t*Ig)),Ug.set(`foot`+r,e(c+u*f,l+d*f-V.ankleUp,-V.ankleBack)),Ug.set(`hand`+r,n)}Ug.set(`sword`,n).set(`offhand`,n).set(`shield`,n).set(`body`,n)}var qg=new URLSearchParams(location.search).get(`govde`),Jg=qg===`v3`,Yg=qg===`v2`||Jg,Xg=Jg?`v3`:`v2b`,Zg=null,Qg=null,$g=Number(new URLSearchParams(location.search).get(`dolgu`)??.42),e_=e=>`./`+e+({"feats/blood-a.jpg":`c3beac0473`,"feats/blood-b.jpg":`35424c0c0b`,"feats/cry-a.jpg":`2ed018de6b`,"feats/cry-b.jpg":`e9d4a39a43`,"feats/dare-a.jpg":`429c94fa29`,"feats/dare-b.jpg":`f7f81005aa`,"feats/firm-a.jpg":`f400b32da9`,"feats/firm-b.jpg":`c89b7cda45`,"feats/fourth-a.jpg":`73308b8931`,"feats/fourth-b.jpg":`2b51ac1b4a`,"feats/quake-a.jpg":`8a8e32aeb3`,"feats/quake-b.jpg":`06f318a462`,"feats/roll-a.jpg":`47e8273d6d`,"feats/roll-b.jpg":`f3e0f997be`,"feats/split-a.jpg":`c50d06fbc8`,"feats/split-b.jpg":`400d1d501f`,"feats/stance-a.jpg":`aef018f95e`,"feats/stance-b.jpg":`9f69e1d368`,"feats/verdict-a.jpg":`b543052254`,"feats/verdict-b.jpg":`d80053505f`,"feats/wall-a.jpg":`1739f6c3a5`,"feats/wall-b.jpg":`33d5071b51`,"feats/wind-a.jpg":`071ea4ff1c`,"feats/wind-b.jpg":`0dadeb92cd`,"models/fighter-v2-rakip.webp":`577d66b266`,"models/fighter-v2.glb":`594f56dc37`,"models/fighter-v3-rakip.png":`0cfbe0c226`,"models/fighter-v3.glb":`960b3cdf98`,"models/fighter.glb":`219f4274b2`,"sfx/bank.m4a":`01a2a703be`,"sfx/bank.ogg":`95015ea907`,"sfx/kalabalik.m4a":`f1cf95dd81`,"sfx/kalabalik.ogg":`4761c9335d`,"sfx/muzik-dovus.m4a":`5769daa954`,"sfx/muzik-dovus.ogg":`c90e88f986`,"sfx/muzik-gorkem.m4a":`e41bab6d73`,"sfx/muzik-gorkem.ogg":`f69e48274c`,"sfx/muzik-menu.m4a":`b267928d55`,"sfx/muzik-menu.ogg":`19caa3ec61`,"sfx/muzik-yenilgi.m4a":`fa9a851d05`,"sfx/muzik-yenilgi.ogg":`51228f895c`,"sfx/muzik-zafer.m4a":`4dc9aa6331`,"sfx/muzik-zafer.ogg":`0455c1de10`,"sfx/yeni.m4a":`86fd458ec8`,"sfx/yeni.ogg":`d094a332c1`}[e]?`?v=`+{"feats/blood-a.jpg":`c3beac0473`,"feats/blood-b.jpg":`35424c0c0b`,"feats/cry-a.jpg":`2ed018de6b`,"feats/cry-b.jpg":`e9d4a39a43`,"feats/dare-a.jpg":`429c94fa29`,"feats/dare-b.jpg":`f7f81005aa`,"feats/firm-a.jpg":`f400b32da9`,"feats/firm-b.jpg":`c89b7cda45`,"feats/fourth-a.jpg":`73308b8931`,"feats/fourth-b.jpg":`2b51ac1b4a`,"feats/quake-a.jpg":`8a8e32aeb3`,"feats/quake-b.jpg":`06f318a462`,"feats/roll-a.jpg":`47e8273d6d`,"feats/roll-b.jpg":`f3e0f997be`,"feats/split-a.jpg":`c50d06fbc8`,"feats/split-b.jpg":`400d1d501f`,"feats/stance-a.jpg":`aef018f95e`,"feats/stance-b.jpg":`9f69e1d368`,"feats/verdict-a.jpg":`b543052254`,"feats/verdict-b.jpg":`d80053505f`,"feats/wall-a.jpg":`1739f6c3a5`,"feats/wall-b.jpg":`33d5071b51`,"feats/wind-a.jpg":`071ea4ff1c`,"feats/wind-b.jpg":`0dadeb92cd`,"models/fighter-v2-rakip.webp":`577d66b266`,"models/fighter-v2.glb":`594f56dc37`,"models/fighter-v3-rakip.png":`0cfbe0c226`,"models/fighter-v3.glb":`960b3cdf98`,"models/fighter.glb":`219f4274b2`,"sfx/bank.m4a":`01a2a703be`,"sfx/bank.ogg":`95015ea907`,"sfx/kalabalik.m4a":`f1cf95dd81`,"sfx/kalabalik.ogg":`4761c9335d`,"sfx/muzik-dovus.m4a":`5769daa954`,"sfx/muzik-dovus.ogg":`c90e88f986`,"sfx/muzik-gorkem.m4a":`e41bab6d73`,"sfx/muzik-gorkem.ogg":`f69e48274c`,"sfx/muzik-menu.m4a":`b267928d55`,"sfx/muzik-menu.ogg":`19caa3ec61`,"sfx/muzik-yenilgi.m4a":`fa9a851d05`,"sfx/muzik-yenilgi.ogg":`51228f895c`,"sfx/muzik-zafer.m4a":`4dc9aa6331`,"sfx/muzik-zafer.ogg":`0455c1de10`,"sfx/yeni.m4a":`86fd458ec8`,"sfx/yeni.ogg":`d094a332c1`}[e]:``);async function t_(){try{let e=await new oh().loadAsync(e_(`models/fighter-${qg}.glb`));e.scene.updateMatrixWorld(!0);let n=[],r=new t;if(e.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let i=e;for(;i&&!i.name.includes(`__`);)i=i.parent;let[a=``,o=``]=i?.name.split(`__`)??[],s=Ug.get(a);if(!s)return;let c=t.material;c.name===`v2b`&&(c.alphaTest=.5,c.transparent=!1,c.depthWrite=!0,c.side=2),Jg&&(c.flatShading=!0,c.needsUpdate=!0,c.map&&(c.map.magFilter=c.map.minFilter=Be,c.map.generateMipmaps=!1,c.map.needsUpdate=!0),c.map&&(c.emissiveMap=c.map,c.emissive.setScalar($g))),t.isSkinnedMesh||t.geometry.applyMatrix4(r.copy(s).invert().multiply(t.matrixWorld)),n.push({attach:a,kind:o,geo:t.geometry,mat:c,joints:t.isSkinnedMesh?t.skeleton.bones.map(e=>e.name):null})}),!n.some(e=>e.joints))throw Error(`no skinned body in fighter-v2.glb`);let i=n.find(e=>e.mat.name===Xg)?.mat;if(i?.map)try{let e=await new j().loadAsync(e_(`models/fighter-${qg}-rakip.${Jg?`png`:`webp`}`));e.flipY=!1,e.colorSpace=Gt,e.wrapS=i.map.wrapS,e.wrapT=i.map.wrapT,Jg&&(e.magFilter=e.minFilter=Be,e.generateMipmaps=!1),Qg=i.clone(),Qg.map=e,Jg&&(Qg.emissiveMap=e)}catch{Qg=null}Zg=n}catch(e){console.warn(`fighter-v2 not loaded, using the first body`,e)}}async function n_(e=e_(`models/fighter.glb`)){if(Bg)return!0;try{let n=await new oh().loadAsync(e);Kg(),n.scene.updateMatrixWorld(!0);let r=[],i=new t;if(n.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=e;for(;n&&!n.name.includes(`__`);)n=n.parent;if(!n)return;let[a,o=``,s=``]=n.name.split(`__`),c=Ug.get(a);if(!c)return;let l=t.geometry;t.isSkinnedMesh?Vg=t.skeleton.bones.map(e=>e.name):(l.applyMatrix4(i.copy(c).invert().multiply(t.matrixWorld)),(a===`head`||a===`helmet`)&&l.scale(zg,zg,zg));let u=l.getAttribute(`_sway`),d;if(u){let e=0;for(let t=0;t<u.count;t++)e=Math.max(e,u.getX(t));e>.001?d=t.isSkinnedMesh?`skirt`:`back`:l.deleteAttribute(`_sway`)}r.push({attach:a,kind:o,tag:s,geo:l,mat:t.material.name,skinned:!!t.isSkinnedMesh,sway:d})}),!r.some(e=>e.skinned))throw Error(`no skinned body in `+e);for(let e of mg(ll.filter(e=>cl[e].pair)))r.push({...e,skinned:!1});return Hg=r.every(e=>e.geo.hasAttribute(`_ao`)),Bg=r,Yg&&await t_(),!0}catch(e){return console.warn(`fighter model not loaded, using the built-in one`,e),!1}}var r_=new WeakMap,i_=(e,t,n)=>n?.[t.mat]??e.mats[t.mat]??e.mats.steel;function a_(e,t,n){[`steel`,`steel2`,`trim`].forEach((r,i)=>{let[a,o,s]=t[r];e[r].setGrain(t.grain[i]),e[r].color.setHex(a).multiplyScalar(r===`trim`?1:n),e[r].roughness=o,e[r].metalness=s,e[r].setShine(s>.5?1.3:1)})}var o_=new Set([`sleeves`,`sleeveCuff`,`tights`]),s_=new Set([`arms`,`legs`,`shirtHem`]),c_=new Set([`boots`,`laces`,`sole`]),l_=new Set([`tights`,`legs`,`shortsLegs`,`loin`]),u_=new Set([`shorts`,`shortsLegs`]),d_=new Set([`shirt`,`shirtMarks`,`shirtSkin`]),f_=new Set([`shirtFit`]),p_=new I,m_=[0,.4,1],h_=.85,g_=new Set([`plume`,`crimson`,`royal`]);function __(e){let t=new de,n=(e,n,r,i,a,o=0)=>{let s=new Je(e,n);s.position.set(r,i,a),s.rotation.z=o,s.castShadow=!0,t.add(s)};return n(new rt(.036,.036,.008,16).rotateX(Math.PI/2),e.gold,0,0,0),n(new N(.011,10,8).scale(1,1,.6),e.crimson,0,0,-.006),n(new he(.016,.05,.004),e.crimson,-.012,-.045,.001,-.25),n(new he(.016,.05,.004),e.crimson,.012,-.045,.001,.25),t}var v_=new B,y_=new L,b_=new L;function x_(e,t,n){e.root.updateMatrixWorld(!0);let r=.095,i=.3;e.chest.localToWorld(y_.set(r,i,-.7)),e.chest.localToWorld(b_.set(r,i,0)).sub(y_).normalize(),v_.set(y_,b_);let a=v_.intersectObjects(t.on.filter(e=>{let t=e.userData.part;return t.attach===`cuirass`&&!t.skinned}),!1)[0];a?(e.cuirass.add(n),e.cuirass.worldToLocal(n.position.copy(a.point))):(e.chest.add(n),n.position.set(r,i,-.2)),n.position.z-=.005}var S_=(e,t,n)=>[t??e[0],n?.62:e[1],n?0:e[2]],C_=(e,t,n)=>p_.setHex(e).lerp(new I(t),n).getHex();function w_(e,t,n,r){let i=t.uuid+n,a=e.swayed.get(i);return a?a.copy(t):(a=t.clone(),e.swayed.set(i,a)),a.asSway(n,n===`back`?r.back:r.skirt)}function T_(e,n){let r=r_.get(e);if(!r||!Bg)return;for(let e of r.on)e.removeFromParent();r.on.length=0;let i=$c[n.set],a=cl[n.weapon],o=r.rival?.8:1;a_(r.mats,i,o);let s=hl(n),c=e=>e in $c,l=n.kit,u=(e,t)=>{let i=l?.parts?.[t],a=!i||!i.nick&&!i.dent&&!i.tint;if(a&&e===n.set)return;let s=a?e:e+`|`+i.nick+`|`+ +!!i.dent+`|`+(i.tint?.id??``),c=r.other.get(s);c||(c={steel:r.mats.steel.clone(),steel2:r.mats.steel2.clone(),trim:r.mats.trim.clone()},r.other.set(s,c));let u=$c[e],d=i?.tint;a_(c,d?{...u,steel:S_(u.steel,d.steel,d.stone===`steel`),steel2:S_(u.steel2,d.steel2,d.stone===`steel2`),trim:S_(u.trim,d.trim,d.stone===`trim`)}:u,o);for(let e of[`steel`,`steel2`,`trim`])c[e].nick=m_[i?.nick??0]??0,c[e].wear=i?.dent?h_:0;return c};l?.plume!==void 0&&(r.mats.crest??=r.mats.plume.clone()).color.setHex(l.plume),r.mats.shieldA.color.setHex(l?.arms?.[0]??r.shieldA),r.mats.shieldB.color.setHex(l?.arms?.[1]??r.shieldB);for(let i of Bg){if(c(i.tag)?s[_l(i.attach)]!==i.tag:i.tag!==(a.model??n.weapon)&&i.tag!==n.shield)continue;let o=c(i.tag)?u(i.tag,_l(i.attach)):void 0,f=l?.plume!==void 0&&i.attach===`helmet`&&g_.has(i.mat)?r.mats.crest:void 0;if(i.attach===`offhand`&&!a.pair||Zg&&c(i.tag))continue;let p=r.made.get(i);if(!p){if(i.skinned){let e=new d(i.geo,i_(r,i,o));e.bind(r.skeleton,new t),e.frustumCulled=!1,p=e}else p=new Je(i.geo,f??i_(r,i,o));p.castShadow=p.receiveShadow=!0,p.userData.part=i,r.made.set(i,p)}p.material=f??i_(r,i,o),i.sway&&e.sway&&hg.on&&(p.material=w_(r,p.material,i.sway,e.sway)),p.visible=!0,(i.skinned?r.root:r.groups[i.attach]).add(p),r.on.push(p)}r.mats.jacket&&r.mats.jacket.color.setHex(i.sleeve??r.cloth).multiplyScalar(i.sleeve===void 0?1:o),r.mats.shirt.color.setHex(i.under).multiplyScalar(r.rival?.85:1),l?.tunic!==void 0&&(r.mats.shirt.color.setHex(l.tunic),r.mats.jacket?.color.setHex(l.tunic)),r.badge?.removeFromParent(),l?.badge&&x_(e,r,r.badge??=__(r.mats));let f=$c[s.legs],p=$c[s.pauldrons];e.bareHead=s.helmet===Zc;for(let e of r.tunic){let t=e.userData.part.kind,n=l_.has(t)?!!f.padded:!!i.padded;e.visible=u_.has(t)?s.legs===Zc:t===`loin`?!n&&s.legs!==`kole`:o_.has(t)?n:s_.has(t)?!n:c_.has(t)?!f.sandals:t===`sandal`?!!f.sandals:d_.has(t)?!!i.openChest:!f_.has(t)||!i.openChest}if(r.on.some(e=>e.userData.part.kind===`chausses`))for(let e of r.tunic)e.userData.part.kind===`tights`&&(e.visible=!1);if(e.shirt&&(e.shirt.open=!!i.openChest),r.left.fist&&r.left.open){let e=a.grip!==`shield`;r.left.fist.visible=e,r.left.open.visible=!e}r.mats.boots?.color.setHex(f.boots??r.boots).multiplyScalar(f.boots===void 0?1:o),r.mats.hand.color.setHex(p.gloves?r.leather:r.skin),r.mats.hand.setGrain(p.gloves?`leather`:`skin`);let m=0,h=a.to;for(let e of r.on)e.userData.part.attach===`sword`&&(e.geometry.computeBoundingBox(),m=Math.min(m,e.geometry.boundingBox.min.y),h=Math.max(h,e.geometry.boundingBox.max.y));e.hold={grip:a.grip,book:a.book,at:a.at,lo:m,hi:h},e.bladeBase.position.set(0,a.from,0),e.bladeTip.position.set(0,a.to,0),e.glint.position.set(0,a.to-.09,0),Jg&&(e.sword.position.y=M_[1]+(n.weapon===`pala`?.005:0))}function E_(e,t,n){let r=r_.get(e);r&&(r.mats.shirt?.color.setHex(t),n!==void 0&&r.mats.shorts?.color.setHex(n))}function D_(e,t){let n=r_.get(e);if(!n||!Bg||Zg)return;n.skin=wl[t.skin]??wl[0];let r=Tl[t.colour]??Tl[0];for(let e of[`skin`,`torso`])n.mats[e].color.setHex(n.skin);n.mats.lip.color.setHex(n.skin).multiply(O_),n.mats.hair.color.setHex(r),n.mats.beard.color.setHex(r),n.mats.beard.u.uFadeTo.value.setHex(n.skin),n.mats.hand.grain===`skin`&&n.mats.hand.color.setHex(n.skin);for(let[e,r,i]of[[n.hair,`hair`,t.hair],[n.beard,`beard`,t.beard]]){e.clear();for(let t of Bg){if(t.attach!==`head`||t.kind!==r||t.tag!==i)continue;let a=new Je(t.geo,r===`beard`&&t.geo.hasAttribute(`_fade`)?n.mats.beard:n.mats[t.mat]??n.mats.hair);a.castShadow=a.receiveShadow=!0,a.userData.part=t,a.userData.base=!0,e.add(a)}}}var O_=new I(14461598);function k_(e,n=jl,i=e.rival?kl(1):El){let a=(e,t,n=0,r=0)=>new qc({color:e,roughness:t,metalness:n,side:r}).useAo(Hg),o={cloth:a(e.cloth,.82),cloth2:a(e.cloth2,.86),trim:a(e.trim,.3,.9),steel:a(e.steel,.3,.85),steel2:a(e.steel2,.36,.85),shirt:a(C_(e.cloth,e.rival?8409151:10988198,.34),.9),shorts:a(C_(e.cloth,e.rival?2760220:11051150,e.rival?.65:.88),.9),leather:a(e.leather,.7),skin:a(e.skin,.62),hair:a(e.hair,.8),pants:a(e.pants,.85),boots:a(e.boots,.66),dark:a(1907228,.5),lip:a(e.skin,.55),white:a(16777215,.3),eye:a(14998992,.35),iris:a(5979428,.3),hand:a(e.skin,.62),plume:a(e.plume,.75,0,2),blade:a(15659768,.22,.9),iron:a(9212054,.38,.85,2),gold:a(13608008,.32,.9),crimson:a(8268322,.78,0,2),royal:a(6561052,.74,0,2),bone:a(14472123,.7,0,2),rust:a(10112810,.78,.45,2),wood:a(7031342,.85,0,2),shieldA:a(e.shieldA,.6,.05,2),shieldB:a(e.shieldB,.6,.05,2)};for(let e in o)o[e].setGrain(A_[e]??`none`,e===`pants`||e===`iron`?.7:1);o.torso=o.skin.clone().asTorso(),o.blade.setShine(1.5),o.beard=o.hair.clone().asFade({value:new I(e.skin)});let s=(e,t=0,n=0,r=0)=>{let i=new de;return i.position.set(t,n,r),e.add(i),i},c=new de,l=s(c,0,V.hipY,0),u=s(l,0,V.waist,0),f=s(u,0,V.neck+.125,0);for(let e of[l,u,f])e.rotation.order=`YXZ`;let p=()=>[s(c),s(c)],m=p(),h=p(),g=p(),_=p(),v=p(),y=p(),b=p();for(let e of y)e.rotation.order=`YXZ`;let x=[s(l),s(l)],S=s(l),C=s(l),w=s(f),T=s(u),E=s(c),D=s(g[1]),O=s(g[0]),k=[-1,1].map(e=>{let t=s(T,e*Wg.x,Wg.y,Wg.z);return t.rotation.order=`YXZ`,t.rotation.y=e*Wg.yaw,t});O.rotation.set(j_[0],j_[1],j_[2]),Jg&&(D.position.set(M_[0],M_[1],M_[2]),O.position.set(M_[1],-M_[0],-M_[2]));let A={hips:l,chest:u,head:f,helmet:w,cuirass:T,rimL:k[0],rimR:k[1],shield:E,sword:D,offhand:O,upperL:m[0],upperR:m[1],foreL:h[0],foreR:h[1],handL:g[0],handR:g[1],thighL:_[0],thighR:_[1],shinL:v[0],shinR:v[1],footL:y[0],footR:y[1],pauldronL:b[0],pauldronR:b[1]},j=Vg.map(e=>A[e]??c),ee=new pe(j,Vg.map(e=>(Ug.get(e)??new t).clone().invert())),M=[],N=new Map,te={};for(let n of Zg??[]){if(n.kind===(e.rival?`hair`:`hairR`))continue;let r=e.rival&&Qg&&n.mat.name===Xg?Qg:n.mat,i;if(n.joints){let e=n.joints.join(),a=N.get(e);a||N.set(e,a=new pe(n.joints.map(e=>A[e]??c),n.joints.map(e=>(Ug.get(e)??new t).clone().invert())));let o=new d(n.geo,r);o.bind(a,new t),o.frustumCulled=!1,c.add(o),i=o}else i=new Je(n.geo,r),A[n.attach].add(i);i.castShadow=i.receiveShadow=!0,i.userData.part={attach:n.attach,kind:`v2`,tag:``,geo:n.geo,mat:n.mat.name,skinned:!!n.joints},i.userData.base=!0,n.attach===`handL`&&(n.kind===`fist`||n.kind===`open`)&&(te[n.kind]=i)}for(let e of Bg){if(e.tag||Zg)continue;let n=e.kind===`sleeves`?o.jacket??=o.cloth.clone():o[e.mat]??o.steel,r;if(e.skinned){let i=new d(e.geo,n);i.bind(ee,new t),i.frustumCulled=!1,c.add(i),r=i}else r=new Je(e.geo,n),A[e.attach].add(r);r.castShadow=!0,r.receiveShadow=!0,r.userData.part=e,r.userData.base=!0,M.push(r)}let P=new de,ne=new de;f.add(P,ne);let re=Xc();re.scale.set(1.25,1,1.05),re.position.y=.015,c.add(re);let ie=new Xe,ae=new Xe;D.add(ie,ae);let oe=new r(new it({map:F_(),blending:2,depthWrite:!1,depthTest:!1,transparent:!0,opacity:0}));oe.scale.setScalar(.01),D.add(oe);let F=e=>e.userData.part.kind,se={root:c,hips:l,chest:u,head:f,upper:m,fore:h,hand:g,thigh:_,shin:v,foot:y,flap:x,tabF:S,tabB:C,pauldron:b,shield:E,sword:D,helmet:w,cuirass:T,bladeBase:ie,bladeTip:ae,glint:oe,hair:P,shirt:{loose:M.filter(e=>d_.has(F(e))),fit:M.filter(e=>f_.has(F(e))),open:!1},offhand:O,sway:Sg(),rim:k};return r_.set(se,{rival:e.rival,mats:o,groups:A,on:[],made:new Map,root:c,skeleton:ee,cloth:e.cloth,other:new Map,tunic:M,hair:P,beard:ne,leather:e.leather,skin:e.skin,boots:e.boots,left:te,plume:e.plume,shieldA:e.shieldA,shieldB:e.shieldB,swayed:new Map}),T_(se,n),D_(se,i),se}var A_={cloth:`cloth`,cloth2:`cloth`,shirt:`cloth`,shorts:`cloth`,pants:`cloth`,crimson:`cloth`,royal:`cloth`,leather:`leather`,boots:`leather`,skin:`skin`,hand:`skin`,lip:`skin`,hair:`hair`,plume:`hair`,trim:`steel`,steel:`plate`,steel2:`plate`,blade:`steel`,gold:`steel`,iron:`rough`,rust:`rough`,bone:`bone`,wood:`wood`,shieldA:`paint`,shieldB:`paint`},j_=[0,0,-Math.PI/2],M_=[.0768,.012,-.0113];function N_(e,t=!1,n=jl,r){return Bg&&!t?k_(e,n,r):M(e)}var P_=null;function F_(){if(P_)return P_;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(255,240,200,0.55)`),n.addColorStop(1,`rgba(255,220,160,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),t.globalCompositeOperation=`lighter`,t.fillStyle=`rgba(255,255,255,0.9)`,t.beginPath(),t.ellipse(32,32,31,2.2,0,0,7),t.fill(),t.beginPath(),t.ellipse(32,32,2.2,31,0,0,7),t.fill(),P_=new Ot(e),P_.colorSpace=Gt,P_}var I_=[`hip`,`hipRot`,`chest`,`head`,`rh`,`blade`,`lh`,`shield`,`off`,`homeL`,`homeR`,`rElb`,`lElb`,`kick`],L_=e=>{let t={};return I_.forEach((n,r)=>{t[n]=[e[1+r*3],e[2+r*3],e[3+r*3]]}),t},R_=L_([0,0,-.153,0,.952,.16,-.018,-.11,.155,.024,-.126,.098,-.153,.268,-.278,.275,-.481,.876,.03,.01,-.151,.504,-.911,.165,.377,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.113,-.558,-.822,-.668,-.654,-.354,0,0,0]);function z_(e,t,n){let r=[];t!==void 0&&r.push([t,R_]);for(let t of e)r.push([t[0],L_(t),`lin`]);return n!==void 0&&r.push([n,R_,`io`]),{keys:r}}var B_=1.6,V_=1.85,H_=3.6,U_={mc_idle:z_([[0,0,-.153,0,.952,.16,-.018,-.11,.155,.024,-.126,.098,-.153,.268,-.278,.275,-.481,.876,.03,.01,-.151,.504,-.911,.165,.377,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.113,-.558,-.822,-.668,-.654,-.354,0,0,0],[.028,0,-.155,-.004,.952,.155,-.017,-.11,.163,.029,-.126,.063,-.156,.278,-.277,.275,-.406,.902,.147,.024,-.147,.519,-.895,.177,.409,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.115,-.559,-.821,-.702,-.641,-.312,0,0,0],[.056,-.004,-.157,-.007,.952,.152,-.005,-.11,.183,.036,-.126,.008,-.228,.311,-.277,.213,-.27,.92,.282,.085,-.137,.527,-.843,.213,.494,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.006,-.552,-.834,-.736,-.65,-.189,0,0,0],[.083,-.009,-.157,-.006,.952,.148,0,-.11,.186,.038,-.126,.056,-.251,.342,-.28,.133,-.13,.917,.378,.135,-.152,.513,-.769,.243,.591,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.136,-.525,-.84,-.779,-.617,-.113,0,0,0],[.111,-.012,-.154,-.004,.952,.143,.002,-.11,.186,.036,-.126,.078,-.257,.351,-.262,.131,-.176,.916,.36,.145,-.169,.505,-.749,.259,.609,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.139,-.553,-.822,-.786,-.607,-.118,0,0,0],[.139,-.014,-.151,-.002,.952,.141,.004,-.11,.183,.034,-.126,.098,-.256,.346,-.244,.149,-.258,.909,.328,.139,-.189,.499,-.762,.257,.595,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.115,-.586,-.802,-.762,-.623,-.18,0,0,0],[.167,-.014,-.15,-.002,.952,.14,.005,-.11,.182,.034,-.126,.123,-.255,.337,-.238,.166,-.313,.902,.297,.125,-.208,.495,-.788,.24,.567,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.097,-.603,-.792,-.723,-.639,-.262,0,0,0],[.194,-.014,-.15,-.003,.952,.14,.007,-.11,.181,.033,-.126,.151,-.251,.327,-.234,.18,-.357,.895,.267,.108,-.218,.471,-.816,.211,.538,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.087,-.618,-.782,-.679,-.649,-.343,0,0,0],[.222,-.013,-.152,-.006,.952,.14,.008,-.11,.181,.034,-.126,.178,-.244,.322,-.238,.193,-.375,.887,.271,.095,-.221,.461,-.839,.17,.517,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.067,-.614,-.786,-.656,-.65,-.384,0,0,0],[.25,-.012,-.153,-.008,.952,.138,.008,-.11,.181,.035,-.126,.204,-.233,.319,-.241,.205,-.391,.875,.287,.086,-.222,.46,-.858,.131,.496,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.044,-.608,-.793,-.638,-.654,-.406,0,0,0],[.278,-.012,-.154,-.01,.952,.134,.01,-.11,.181,.036,-.126,.22,-.225,.315,-.243,.223,-.418,.852,.316,.066,-.224,.456,-.874,.117,.471,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.01,-.606,-.796,-.637,-.637,-.434,0,0,0],[.306,-.011,-.155,-.009,.952,.129,.007,-.11,.177,.035,-.126,.182,-.212,.303,-.248,.261,-.46,.822,.334,.031,-.222,.442,-.902,.1,.421,.28,.8,.52,-.17,.24,-.151,.2,-.22,.55,.048,-.612,-.789,-.622,-.612,-.488,0,0,0],[.333,-.011,-.157,-.006,.952,.125,.001,-.11,.168,.03,-.126,.071,-.18,.283,-.254,.309,-.529,.783,.329,-.015,-.219,.419,-.937,.084,.34,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.114,-.626,-.772,-.586,-.581,-.565,0,0,0],[.361,-.012,-.158,-.001,.952,.123,-.006,-.11,.161,.021,-.126,-.022,-.092,.256,-.261,.349,-.63,.728,.271,-.073,-.228,.379,-.972,.086,.22,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.163,-.641,-.75,-.523,-.514,-.68,0,0,0],[.389,-.015,-.157,.006,.952,.126,-.014,-.11,.152,.012,-.126,-.002,-.025,.239,-.27,.364,-.682,.703,.203,-.113,-.229,.352,-.985,.11,.133,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.199,-.63,-.751,-.474,-.469,-.745,0,0,0],[.417,-.02,-.153,.013,.952,.125,-.026,-.11,.145,.013,-.126,.035,.023,.253,-.293,.337,-.671,.697,.254,-.12,-.207,.385,-.982,.146,.117,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.202,-.566,-.799,-.499,-.518,-.695,0,0,0],[.444,-.025,-.15,.021,.952,.124,-.033,-.11,.135,.017,-.126,.054,.037,.278,-.321,.284,-.584,.695,.419,-.11,-.182,.42,-.972,.187,.142,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.174,-.476,-.862,-.547,-.563,-.62,0,0,0],[.472,-.03,-.146,.031,.952,.119,-.035,-.11,.13,.019,-.126,.064,.04,.292,-.347,.227,-.432,.7,.569,-.095,-.165,.439,-.967,.177,.185,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.133,-.388,-.912,-.584,-.584,-.564,0,0,0],[.5,-.035,-.144,.039,.952,.117,-.032,-.11,.125,.018,-.126,.072,.042,.289,-.368,.185,-.337,.712,.616,-.087,-.155,.455,-.963,.178,.203,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.109,-.322,-.94,-.608,-.593,-.528,0,0,0],[.528,-.039,-.143,.045,.952,.116,-.034,-.11,.123,.023,-.126,.094,.042,.279,-.379,.166,-.298,.74,.603,-.075,-.152,.469,-.959,.17,.225,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.095,-.295,-.951,-.622,-.604,-.498,0,0,0],[.556,-.042,-.143,.05,.952,.117,-.038,-.11,.123,.027,-.126,.113,.039,.269,-.387,.157,-.242,.772,.588,-.063,-.153,.477,-.956,.162,.246,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.083,-.285,-.955,-.629,-.614,-.478,0,0,0],[.583,-.043,-.143,.053,.952,.113,-.043,-.11,.125,.032,-.126,.123,.036,.262,-.389,.159,-.162,.812,.56,-.054,-.157,.477,-.949,.169,.264,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.078,-.29,-.954,-.633,-.612,-.474,0,0,0],[.611,-.045,-.146,.056,.952,.115,-.05,-.11,.125,.035,-.126,.13,.043,.257,-.388,.166,-.068,.844,.531,-.042,-.162,.481,-.945,.164,.285,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.081,-.301,-.95,-.634,-.619,-.464,0,0,0],[.639,-.049,-.148,.059,.952,.12,-.059,-.11,.13,.032,-.126,.139,.047,.252,-.388,.171,.031,.866,.499,-.013,-.164,.493,-.927,.164,.337,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.069,-.317,-.946,-.653,-.632,-.418,0,0,0],[.667,-.053,-.151,.06,.952,.125,-.069,-.11,.136,.026,-.126,.147,.052,.249,-.39,.175,.133,.878,.46,.025,-.162,.507,-.899,.171,.403,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.05,-.334,-.941,-.676,-.647,-.353,0,0,0],[.694,-.052,-.152,.058,.952,.13,-.068,-.11,.142,.021,-.126,.101,.011,.254,-.389,.165,.185,.879,.439,.037,-.161,.508,-.89,.171,.424,.28,.8,.52,-.17,.239,-.149,.199,-.219,.547,.024,-.332,-.943,-.677,-.655,-.334,0,0,0],[.722,-.05,-.153,.055,.952,.131,-.062,-.11,.149,.015,-.126,.049,-.075,.264,-.386,.149,.21,.879,.428,.036,-.16,.502,-.891,.169,.421,.28,.8,.52,-.17,.239,-.149,.199,-.219,.547,-.004,-.323,-.947,-.669,-.661,-.34,0,0,0],[.75,-.047,-.154,.051,.952,.132,-.056,-.11,.158,.011,-.126,.037,-.182,.273,-.382,.131,.232,.879,.415,.034,-.159,.497,-.893,.165,.419,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.031,-.313,-.949,-.661,-.667,-.345,0,0,0],[.778,-.042,-.153,.045,.952,.132,-.042,-.11,.163,.009,-.126,.069,-.232,.297,-.373,.121,.09,.887,.453,.024,-.168,.488,-.904,.154,.399,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.065,-.329,-.942,-.646,-.66,-.382,0,0,0],[.806,-.034,-.152,.037,.952,.13,-.031,-.11,.163,.007,-.126,.097,-.245,.308,-.363,.117,0,.889,.459,.022,-.179,.486,-.909,.145,.39,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.09,-.351,-.932,-.637,-.656,-.404,0,0,0],[.833,-.025,-.149,.027,.952,.127,-.023,-.11,.161,.011,-.126,.109,-.242,.308,-.353,.114,-.057,.893,.446,.022,-.188,.49,-.917,.141,.374,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.102,-.361,-.927,-.626,-.658,-.418,0,0,0],[.861,-.016,-.148,.015,.952,.128,-.018,-.11,.162,.012,-.126,.108,-.234,.304,-.345,.117,-.106,.897,.429,.022,-.188,.496,-.919,.155,.363,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.102,-.372,-.923,-.621,-.666,-.414,0,0,0],[.889,-.008,-.148,.003,.952,.136,-.017,-.11,.157,.021,-.126,.112,-.221,.297,-.333,.134,-.17,.907,.385,.026,-.186,.505,-.923,.148,.354,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.08,-.396,-.915,-.612,-.681,-.402,0,0,0],[.917,0,-.148,-.008,.952,.142,-.015,-.11,.151,.026,-.126,.116,-.204,.287,-.319,.158,-.237,.917,.322,.027,-.183,.514,-.93,.129,.344,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.048,-.426,-.903,-.602,-.695,-.393,0,0,0],[.944,.006,-.148,-.013,.952,.146,-.011,-.11,.15,.029,-.126,.122,-.184,.277,-.305,.188,-.307,.922,.236,.023,-.18,.518,-.936,.105,.336,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.008,-.465,-.885,-.597,-.7,-.391,0,0,0],[.972,.007,-.149,-.011,.952,.149,-.012,-.11,.148,.03,-.126,.111,-.167,.271,-.293,.22,-.38,.913,.151,.018,-.175,.516,-.934,.104,.342,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.039,-.503,-.864,-.611,-.69,-.387,0,0,0],[1,0,-.153,0,.952,.16,-.018,-.11,.155,.024,-.126,.098,-.153,.268,-.278,.275,-.481,.876,.03,.01,-.151,.504,-.911,.165,.377,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.113,-.558,-.822,-.668,-.654,-.354,0,0,0]]),mc_slash:z_([[.1,-.008,-.158,.011,1.034,.219,.106,.121,.136,.009,.188,.031,-.249,.194,.054,.391,-.692,.708,-.14,-.462,-.17,.248,-.534,.346,-.772,.28,.8,.52,-.194,.258,.002,.219,-.244,.54,.781,-.43,-.453,-.164,-.52,-.838,0,0,0],[.183,-.008,-.163,.018,1.057,.241,.118,.167,.112,.012,.206,.006,-.281,.205,.138,.305,-.808,.544,-.227,-.49,-.203,.153,-.409,.314,-.857,.28,.8,.52,-.221,.274,.043,.218,-.261,.541,.801,-.449,-.396,-.09,-.325,-.941,0,0,0],[.267,-.007,-.169,.026,1.078,.268,.116,.207,.086,.017,.224,-.018,-.315,.203,.221,.208,-.896,.348,-.277,-.498,-.23,.058,-.275,.351,-.895,.28,.8,.52,-.276,.302,-.198,.216,-.279,.546,.83,-.44,-.344,-.09,-.325,-.941,0,0,0],[.35,-.007,-.176,.034,1.07,.293,.112,.235,.059,.023,.221,-.05,-.345,.189,.279,.131,-.954,.115,-.276,-.492,-.249,-.02,-.188,.405,-.895,.28,.8,.52,-.302,.338,-.331,.215,-.301,.599,.841,-.4,-.363,-.09,-.325,-.941,0,0,0],[.433,-.009,-.183,.042,1.028,.311,.103,.247,.029,.027,.193,-.094,-.366,.183,.309,.057,-.964,-.098,-.247,-.479,-.263,-.079,-.163,.453,-.877,.28,.8,.52,-.298,.371,-.384,.218,-.322,.663,.82,-.41,-.398,-.09,-.325,-.941,0,0,0],[.517,-.011,-.185,.052,.969,.309,.079,.215,.027,.025,.177,-.149,-.357,.214,.312,.001,-.941,-.223,-.256,-.477,-.269,-.061,-.323,.42,-.848,.28,.8,.52,-.286,.361,-.359,.223,-.341,.82,.74,-.504,-.445,.095,.072,-.993,0,0,0],[.6,-.013,-.184,.063,.883,.296,.04,.139,.03,.026,.125,-.183,-.31,.252,.299,-.041,-.884,-.352,-.309,-.47,-.275,.008,-.524,.362,-.771,.28,.8,.52,-.282,.336,-.359,.227,-.358,1.018,.642,-.605,-.471,.059,-.072,-.996,0,0,0],[.7,-.014,-.183,.075,.762,.282,-.01,.025,.042,.034,.067,-.187,-.239,.287,.278,-.081,-.824,-.485,-.292,-.426,-.274,.118,-.72,.311,-.62,.28,.8,.52,-.279,.307,-.359,.228,-.376,1.309,.637,-.729,-.25,-.065,-.186,-.98,0,0,0],[.8,-.015,-.191,.089,.567,.266,-.039,-.085,.074,.036,-.015,-.207,-.166,.303,.254,-.14,-.77,-.607,-.197,-.358,-.276,.246,-.859,.298,-.416,.28,.8,.52,-.277,.275,-.359,.225,-.395,1.558,.667,-.738,.106,-.216,-.318,-.923,0,0,0],[.9,-.017,-.207,.101,.352,.252,-.042,-.161,.122,.014,-.045,-.219,-.08,.359,.216,-.122,-.729,-.59,-.348,-.275,-.238,.341,-.92,.333,-.206,.28,.8,.52,-.273,.246,-.359,.236,-.395,1.565,.568,-.708,.419,-.362,-.45,-.816,0,0,0],[1,-.018,-.227,.109,.165,.243,-.004,-.201,.197,-.038,-.004,-.202,.019,.391,.217,-.067,-.558,-.554,-.618,-.236,-.21,.362,-.91,.364,-.198,.28,.8,.52,-.27,.226,-.359,.246,-.38,1.468,.475,-.685,.552,-.337,-.586,-.737,0,0,0],[1.113,-.019,-.247,.116,-.001,.232,.046,-.231,.278,-.099,.058,-.166,.12,.43,.208,.109,-.043,-.203,-.978,-.225,-.2,.355,-.891,.362,-.274,.28,.8,.52,-.268,.21,-.359,.253,-.36,1.323,.266,-.812,.519,-.242,-.681,-.691,0,0,0],[1.225,-.019,-.26,.123,-.133,.243,.078,-.293,.343,-.14,.1,-.111,.208,.285,.162,.444,.844,.382,-.377,-.218,-.224,.34,-.888,.357,-.291,.28,.8,.52,-.268,.195,-.359,.253,-.339,1.152,.389,-.917,.087,-.176,-.688,-.704,0,0,0],[1.338,-.019,-.267,.129,-.233,.275,.095,-.388,.392,-.164,.105,-.039,.276,-.006,.032,.551,.735,.484,.474,-.206,-.279,.317,-.905,.346,-.247,.28,.8,.52,-.269,.181,-.359,.248,-.321,.989,.441,-.897,.025,-.134,-.623,-.771,0,0,0],[1.45,-.018,-.27,.134,-.308,.318,.106,-.461,.434,-.192,.083,.035,.302,-.15,-.054,.528,.458,.47,.754,-.188,-.348,.281,-.929,.327,-.171,.28,.8,.52,-.27,.169,-.359,.243,-.311,.909,.281,-.957,-.067,-.115,-.51,-.853,0,0,0],[1.588,-.017,-.271,.138,-.356,.37,.114,-.489,.465,-.231,.043,.087,.278,-.211,-.074,.504,-.307,.461,.833,-.174,-.401,.232,-.948,.3,-.106,.28,.8,.52,-.272,.161,-.359,.241,-.318,1.042,.397,-.917,-.033,-.115,-.391,-.913,0,0,0],[1.725,-.016,-.27,.14,-.386,.429,.119,-.494,.49,-.276,.051,.137,.256,-.25,-.075,.486,-.769,.255,.586,-.173,-.422,.191,-.953,.292,-.075,.28,.8,.52,-.275,.154,-.359,.239,-.323,1.203,.641,-.752,.153,-.119,-.312,-.942,0,0,0],[1.863,-.015,-.269,.142,-.406,.487,.12,-.488,.508,-.321,.075,.175,.234,-.279,-.085,.468,-.925,.019,.379,-.183,-.421,.189,-.943,.327,-.066,.28,.8,.52,-.277,.15,-.359,.237,-.327,1.32,.828,-.417,.376,-.121,-.311,-.943,0,0,0],[2,-.014,-.268,.145,-.425,.543,.122,-.481,.525,-.368,.098,.214,.21,-.292,-.107,.456,-.953,-.245,.181,-.194,-.42,.186,-.931,.36,-.057,.28,.8,.52,-.28,.145,-.359,.235,-.33,1.425,.851,-.068,.52,-.122,-.31,-.943,0,0,0],[2.1,-.013,-.266,.147,-.445,.6,.126,-.472,.543,-.415,.123,.254,.188,-.293,-.12,.452,-.904,-.427,.024,-.204,-.418,.184,-.918,.394,-.048,.28,.8,.52,-.282,.14,-.359,.232,-.333,1.518,.795,.17,.582,-.123,-.308,-.943,0,0,0],[2.2,-.013,-.264,.146,-.408,.624,.1,-.435,.528,-.445,.161,.226,.149,-.277,-.129,.459,-.862,-.505,-.042,-.21,-.427,.188,-.915,.397,-.072,.28,.8,.52,-.283,.142,-.359,.232,-.33,1.539,.766,.29,.574,-.087,-.323,-.942,0,0,0],[2.3,-.013,-.261,.144,-.351,.638,.062,-.391,.504,-.467,.188,.176,.1,-.262,-.128,.468,-.837,-.54,-.092,-.209,-.426,.232,-.919,.383,-.098,.28,.8,.52,-.282,.145,-.359,.232,-.326,1.551,.783,.302,.544,-.098,-.376,-.921,0,0,0],[2.4,-.013,-.259,.142,-.291,.648,.024,-.348,.476,-.489,.212,.125,.047,-.25,-.119,.477,-.842,-.528,-.113,-.206,-.423,.272,-.923,.365,-.119,.28,.8,.52,-.282,.15,-.359,.232,-.322,1.562,.826,.252,.504,-.107,-.427,-.898,0,0,0],[2.45,-.014,-.256,.139,-.188,.634,-.029,-.3,.432,-.483,.153,.047,-.041,-.234,-.107,.488,-.851,-.508,-.135,-.178,-.387,.346,-.946,.302,-.115,.28,.8,.52,-.28,.158,-.358,.233,-.313,1.538,.877,.172,.448,-.2,-.509,-.837,0,0,0],[2.5,-.014,-.253,.135,-.085,.616,-.077,-.251,.388,-.476,.086,-.02,-.136,-.216,-.092,.499,-.87,-.472,-.14,-.144,-.346,.405,-.969,.23,-.087,.28,.8,.52,-.278,.167,-.359,.236,-.306,1.501,.923,.061,.379,-.282,-.583,-.762,0,0,0],[2.55,-.016,-.253,.129,.074,.562,-.128,-.206,.34,-.435,.032,-.086,-.23,-.188,-.08,.512,-.921,-.368,-.127,-.135,-.259,.456,-.972,.23,-.046,.28,.8,.52,-.275,.181,-.359,.238,-.294,1.501,.955,-.059,.29,-.394,-.662,-.638,0,0,0],[2.6,-.016,-.253,.122,.271,.473,-.196,-.166,.308,-.4,.024,-.141,-.325,-.165,-.069,.522,-.96,-.266,-.09,-.137,-.152,.471,-.982,.187,-.017,.28,.8,.52,-.275,.196,-.359,.238,-.28,1.501,.96,-.176,.218,-.488,-.718,-.496,0,0,0],[2.65,-.015,-.243,.113,.415,.401,-.206,-.124,.276,-.376,.049,-.171,-.362,-.143,-.061,.529,-.981,-.193,-.03,-.171,-.119,.448,-.967,.249,-.058,.28,.8,.52,-.275,.213,-.355,.236,-.27,1.501,.948,-.28,.154,-.522,-.689,-.502,0,0,0],[2.7,-.014,-.233,.104,.555,.328,-.205,-.081,.244,-.351,.075,-.194,-.384,-.122,-.056,.535,-.993,-.115,.013,-.199,-.086,.421,-.944,.314,-.099,.28,.8,.52,-.277,.234,-.355,.232,-.265,.855,.927,-.363,.094,-.552,-.656,-.514,0,0,0],[2.75,-.013,-.223,.094,.691,.255,-.193,-.038,.212,-.325,.102,-.211,-.395,-.101,-.057,.539,-.999,-.028,.041,-.221,-.054,.391,-.914,.382,-.139,.28,.8,.52,-.281,.262,-.359,.227,-.265,.9,.898,-.438,.035,-.578,-.621,-.53,0,0,0],[2.8,-.012,-.211,.082,.743,.247,-.157,-.016,.177,-.305,.096,-.186,-.374,-.06,-.063,.545,-.996,.07,.051,-.231,-.057,.393,-.9,.413,-.14,.28,.8,.52,-.285,.291,-.359,.229,-.29,.886,.887,-.457,-.057,-.593,-.579,-.559,0,0,0],[2.85,-.01,-.199,.069,.786,.242,-.12,.006,.139,-.286,.103,-.149,-.345,-.008,-.07,.529,-.974,.222,.055,-.237,-.059,.397,-.889,.436,-.136,.28,.8,.52,-.289,.322,-.359,.225,-.32,.94,.879,-.449,-.162,-.609,-.544,-.577,0,0,0],[2.9,-.008,-.187,.055,.823,.239,-.085,.02,.108,-.266,.113,-.103,-.313,.045,-.08,.508,-.91,.407,.076,-.232,-.064,.404,-.882,.458,-.113,.28,.8,.52,-.293,.353,-.388,.22,-.332,.855,.86,-.43,-.275,-.626,-.52,-.581,0,0,0]],0,3),mc_l2:z_([[.05,-.012,-.16,.043,.393,.114,.017,-.097,.159,.075,.057,.045,-.043,-.057,-.091,.506,-.086,.875,-.477,-.232,-.151,.477,-.948,-.222,-.228,.28,.8,.52,-.231,.153,-1.054,.222,-.322,1.137,.491,-.849,-.197,-.58,-.547,-.603,0,0,0],[.121,-.013,-.15,.052,.228,.084,.055,-.048,.229,.028,.098,.014,-.001,-.109,-.036,.514,-.019,.796,-.605,-.199,-.128,.498,-.983,-.073,-.166,.28,.8,.52,-.228,.132,-1.062,.212,-.331,1.505,.447,-.894,-.026,-.72,-.431,-.544,0,0,0],[.193,-.013,-.143,.059,.068,.082,.068,.015,.27,-.012,.11,-.023,.01,-.177,.031,.506,.082,.685,-.724,-.166,-.101,.516,-.994,.066,-.093,.28,.8,.52,-.228,.116,-1.054,.212,-.269,1.243,.444,-.875,.192,-.826,-.314,-.467,0,0,0],[.264,-.012,-.137,.065,-.097,.107,.06,.077,.273,-.017,.107,-.064,.015,-.239,.093,.46,.175,.576,-.799,-.136,-.089,.527,-.986,.159,-.05,.28,.8,.52,-.231,.102,-1.054,.165,-.107,1.243,.427,-.811,.401,-.905,-.156,-.396,0,0,0],[.336,-.011,-.135,.073,-.256,.124,.056,.073,.27,-.001,.108,-.089,.014,-.269,.145,.394,.191,.475,-.859,-.085,-.1,.536,-.99,.14,.013,.28,.8,.52,-.233,.084,-1.054,.082,.068,1.243,.455,-.676,.579,-.918,-.236,-.32,0,0,0],[.407,-.01,-.138,.082,-.375,.124,.038,-.023,.277,.043,.107,-.139,.024,-.293,.175,.343,.178,.409,-.895,-.046,-.155,.527,-.999,0,.034,.28,.8,.52,-.236,.063,-1.054,.082,.267,-1.181,.476,-.538,.695,-.816,-.464,-.344,0,0,0],[.479,-.007,-.142,.091,-.492,.13,.024,-.131,.279,.068,.052,-.182,.047,-.335,.177,.305,.218,.425,-.879,-.009,-.236,.498,-.992,-.115,.058,.28,.8,.52,-.242,.042,-1.054,.139,.427,-1.007,.458,-.436,.775,-.721,-.543,-.432,0,0,0],[.55,-.004,-.146,.1,-.636,.147,.017,-.221,.277,.079,-.008,-.201,.062,-.399,.154,.285,.262,.403,-.877,-.001,-.335,.438,-.99,-.054,.129,.28,.8,.52,-.249,.02,-1.054,.199,.583,-1.021,.433,-.349,.831,-.804,-.362,-.472,0,0,0],[.625,0,-.149,.108,-.801,.169,.028,-.332,.268,.079,.017,-.181,.079,-.451,.096,.303,.061,.413,-.908,-.037,-.405,.372,-.944,.109,.311,.28,.8,.52,-.258,.001,-1.054,.214,.606,-1.122,.455,-.323,.83,-.781,-.243,-.575,0,0,0],[.7,.005,-.152,.116,-.925,.196,.054,-.484,.268,.043,.077,-.156,.116,-.418,.036,.358,-.262,.373,-.89,-.023,-.421,.356,-.837,.205,.508,.28,.8,.52,-.269,-.017,-1.054,.215,.629,-1.189,.613,-.24,.753,-.813,-.21,-.543,0,0,0],[.775,.011,-.151,.123,-.938,.203,.052,-.603,.309,.008,.148,-.106,.138,-.369,.01,.41,-.559,.219,-.8,.039,-.401,.348,-.644,.21,.735,.28,.8,.52,-.283,-.033,-1.054,.209,.637,-1.201,.747,-.077,.66,-.902,-.211,-.377,0,0,0],[.85,.017,-.143,.128,-.867,.188,.007,-.6,.343,-.007,.196,-.065,.085,-.33,-.037,.441,-.709,-.034,-.704,.037,-.37,.314,-.603,.243,.76,.28,.8,.52,-.297,-.046,-1.054,.197,.626,-1.201,.811,-.048,.583,-.881,-.234,-.412,0,0,0],[.925,.022,-.125,.134,-.683,.134,-.084,-.578,.373,-.009,.187,-.021,-.015,-.305,-.084,.452,-.684,-.306,-.662,.006,-.354,.274,-.772,.201,.603,.28,.8,.52,-.31,-.059,-1.054,.181,.579,-1.201,.842,-.057,.537,-.721,-.287,-.631,0,0,0],[1,.027,-.106,.139,-.487,.053,-.164,-.549,.399,-.008,.17,.021,-.107,-.28,-.103,.464,-.727,-.311,-.613,-.023,-.372,.239,-.976,-.005,.218,.28,.8,.52,-.321,-.07,-1.054,.169,.512,-1.201,.865,.02,.502,-.378,-.328,-.866,0,0,0],[1.14,.03,-.091,.142,-.342,-.026,-.202,-.496,.413,-.008,.133,.05,-.158,-.229,-.105,.491,-.921,-.072,-.382,-.087,-.411,.211,-1,.002,-.022,.28,.8,.52,-.328,-.077,-1.054,.164,.451,-1.201,.865,.02,.502,-.22,-.277,-.935,0,0,0],[1.28,.031,-.082,.143,-.268,-.061,-.206,-.418,.401,-.023,.108,.071,-.175,-.131,-.076,.53,-.983,-.086,.163,-.17,-.425,.173,-.975,.206,-.085,.28,.8,.52,-.331,-.079,-1.048,.162,.418,-1.201,-.015,-.983,-.18,-.151,-.232,-.961,0,0,0],[1.42,.032,-.075,.144,-.212,-.08,-.204,-.339,.382,-.043,.089,.088,-.177,.079,-.026,.545,-.573,-.129,.809,-.269,-.427,.146,-.887,.451,-.096,.28,.8,.52,-.333,-.081,-1.044,.161,.389,-1.201,-.145,-.989,-.022,-.09,-.216,-.972,0,0,0],[1.613,.033,-.069,.144,-.159,-.096,-.199,-.26,.36,-.062,.072,.099,-.169,.334,.03,.438,.215,.124,.969,-.342,-.408,.143,-.794,.598,-.108,.28,.8,.52,-.322,-.071,-1.047,.161,.367,-1.201,-.145,-.989,-.022,-.04,-.244,-.969,0,0,0],[1.807,.033,-.064,.143,-.122,-.093,-.19,-.18,.328,-.083,.062,.103,-.155,.477,.085,.263,.579,.358,.732,-.375,-.384,.126,-.756,.635,-.16,.28,.8,.52,-.312,-.061,-1.046,.161,.362,-1.201,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2,.033,-.06,.142,-.093,-.079,-.18,-.106,.291,-.098,.059,.096,-.14,.532,.104,.103,.761,.372,.531,-.411,-.346,.124,-.697,.647,-.31,.28,.8,.52,-.304,-.052,-1.047,.161,.357,-1.201,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2.1,.032,-.056,.14,-.055,-.061,-.169,-.042,.256,-.104,.057,.084,-.127,.541,.109,-.01,.824,.4,.402,-.46,-.275,.131,-.561,.706,-.432,.28,.8,.52,-.297,-.042,-1.054,.161,.349,-1.157,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2.2,.031,-.051,.137,-.015,-.04,-.159,.017,.221,-.104,.06,.069,-.116,.534,.118,-.071,.775,.554,.305,-.498,-.199,.131,-.418,.681,-.601,.28,.8,.52,-.288,-.031,-1.054,.162,.34,-1.088,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2.3,.029,-.046,.133,.038,-.021,-.15,.07,.192,-.098,.063,.048,-.111,.524,.128,-.116,.671,.723,.165,-.52,-.122,.136,-.325,.578,-.748,.28,.8,.52,-.277,-.018,-1.054,.164,.329,-.976,-.145,-.989,-.022,-.008,-.636,-.771,0,0,0],[2.361,.027,-.038,.126,.156,-.015,-.139,.081,.192,-.073,.056,.029,-.124,.516,.146,-.129,.52,.854,.012,-.516,-.042,.191,-.346,.517,-.783,.28,.8,.52,-.255,.006,-.992,.167,.307,-.816,-.145,-.989,-.022,-.188,-.574,-.797,0,0,0],[2.422,.022,-.033,.116,.305,-.018,-.119,.057,.21,-.055,.05,.021,-.149,.513,.169,-.111,.374,.923,-.095,-.486,.033,.259,-.418,.532,-.736,.28,.8,.52,-.237,.027,-.825,.175,.278,-.626,-.033,-.445,-.895,-.373,-.443,-.815,0,0,0],[2.483,.018,-.037,.107,.423,-.013,-.094,.031,.215,-.047,.053,.027,-.163,.51,.192,-.084,.241,.954,-.179,-.444,.08,.317,-.587,.457,-.668,.28,.8,.52,-.241,.028,-.638,.191,.248,-.411,.08,-.557,-.826,-.508,-.393,-.766,0,0,0],[2.544,.015,-.047,.098,.514,-.001,-.076,.015,.21,-.041,.063,.033,-.168,.495,.203,-.047,.114,.967,-.226,-.373,.103,.365,-.773,.376,-.511,.28,.8,.52,-.239,.033,-.484,.226,.209,-.152,.17,-.588,-.791,-.634,-.388,-.669,0,0,0],[2.606,.012,-.057,.089,.599,.013,-.061,0,.204,-.034,.074,.039,-.174,.467,.182,.015,-.023,.982,-.19,-.307,.101,.416,-.89,.31,-.334,.28,.8,.52,-.216,.047,-.317,.227,.093,.138,.252,-.569,-.783,-.722,-.416,-.553,0,0,0],[2.667,.008,-.068,.08,.679,.029,-.047,-.013,.196,-.028,.084,.045,-.179,.426,.167,.082,-.134,.978,-.158,-.259,.094,.45,-.93,.304,-.208,.28,.8,.52,-.196,.058,-.171,.215,-.049,.57,.356,-.532,-.768,-.771,-.425,-.474,0,0,0],[2.728,.006,-.082,.071,.745,.048,-.037,-.022,.191,-.024,.096,.047,-.184,.377,.16,.148,-.239,.965,-.108,-.213,.083,.487,-.947,.307,-.097,.28,.8,.52,-.183,.075,-.15,.215,-.151,.832,.48,-.484,-.732,-.813,-.414,-.409,0,0,0],[2.789,.004,-.1,.061,.781,.07,-.034,-.024,.189,-.021,.105,.038,-.186,.329,.128,.205,-.315,.945,-.09,-.151,.073,.525,-.967,.251,.035,.28,.8,.52,-.178,.098,-.15,.207,-.232,.869,.565,-.439,-.698,-.832,-.478,-.281,0,0,0],[2.85,.002,-.123,.05,.799,.094,-.032,-.019,.186,-.022,.114,.02,-.183,.287,.047,.272,-.321,.947,-.013,-.08,.034,.545,-.97,.187,.153,.28,.8,.52,-.176,.124,-.15,.198,-.3,1.036,.6,-.401,-.692,-.812,-.554,-.186,0,0,0]],0,3),mc_l3:z_([[.1,-.004,-.167,-.011,1.083,.102,.036,.086,.155,-.031,.152,.063,-.233,.111,.187,.347,-.867,.493,-.073,-.418,-.206,.273,-.286,.956,.065,.28,.8,.52,-.17,.284,-.142,.211,-.196,.55,.928,-.354,-.119,-.3,-.305,-.904,0,0,0],[.225,-.003,-.169,-.009,1.06,.109,.01,.105,.138,-.009,.202,-.072,-.272,.197,.241,.294,-.928,.366,-.065,-.453,-.261,.118,-.4,.909,.119,.28,.8,.52,-.171,.3,-.122,.208,-.201,.55,.882,-.372,-.288,-.075,-.172,-.982,0,0,0],[.35,-.001,-.169,-.006,.981,.109,-.029,.09,.11,.008,.232,-.217,-.289,.352,.194,.211,-.893,.449,-.032,-.406,-.302,.019,-.548,.836,-.034,.28,.8,.52,-.172,.317,-.099,.202,-.208,.55,.625,-.49,-.608,.117,-.151,-.982,0,0,0],[.475,.001,-.169,-.002,.859,.11,-.066,.056,.082,.011,.245,-.336,-.262,.434,.083,.143,-.711,.619,-.334,-.342,-.3,.036,-.634,.733,-.247,.28,.8,.52,-.173,.327,-.085,.198,-.216,.55,.333,-.629,-.702,.181,-.229,-.956,0,0,0],[.6,.001,-.168,0,.654,.108,-.09,-.01,.067,-.023,.318,-.34,-.101,.418,.045,.107,-.402,.379,-.833,-.303,-.266,.135,-.709,.625,-.326,.28,.8,.52,-.173,.322,-.084,.201,-.225,.478,.203,-.877,-.435,.067,-.344,-.937,0,0,0],[.733,0,-.167,.002,.436,.111,-.105,-.111,.084,-.068,.318,-.185,.034,.41,.021,-.014,-.319,-.008,-.948,-.269,-.24,.282,-.8,.546,-.249,.28,.8,.52,-.172,.318,-.081,.208,-.239,.336,.054,-.992,-.115,-.184,-.466,-.866,0,0,0],[.867,-.001,-.167,.003,.232,.117,-.113,-.233,.126,-.091,.203,.041,.068,.412,.025,-.158,-.347,-.233,-.908,-.199,-.186,.441,-.837,.526,-.153,.28,.8,.52,-.169,.315,-.076,.214,-.258,.149,.051,-.998,-.045,-.409,-.64,-.651,0,0,0],[1,-.002,-.167,.004,.064,.127,-.119,-.329,.166,-.084,.066,.23,.029,.448,.137,-.131,-.303,-.33,-.894,-.093,-.081,.53,-.855,.504,-.119,.28,.8,.52,-.167,.313,-.075,.219,-.277,-.044,.25,-.95,-.188,-.504,-.801,-.323,0,0,0],[1.217,-.003,-.167,.006,.001,.137,-.125,-.368,.185,-.066,.027,.335,-.021,.454,.272,.073,-.255,-.115,-.96,-.01,.01,.535,-.881,.467,-.069,.28,.8,.52,-.165,.309,-.07,.222,-.289,-.165,.521,-.775,-.358,-.532,-.845,-.056,0,0,0],[1.433,-.003,-.168,.007,.037,.146,-.137,-.366,.187,-.052,.066,.366,-.043,.328,.303,.319,-.134,.281,-.95,.018,.06,.512,-.895,.445,-.016,.28,.8,.52,-.164,.306,-.067,.222,-.292,-.157,.797,-.487,-.356,-.556,-.827,.079,0,0,0],[1.65,-.003,-.168,.009,.121,.15,-.152,-.371,.177,-.049,.085,.35,-.041,.163,.271,.423,-.066,.518,-.853,.024,.083,.498,-.899,.436,.038,.28,.8,.52,-.164,.301,-.064,.222,-.29,-.073,.924,-.362,-.123,-.587,-.799,.135,0,0,0],[1.825,-.003,-.168,.012,.254,.149,-.168,-.381,.163,-.055,.069,.306,-.04,.064,.262,.373,.025,.511,-.859,.027,.089,.493,-.899,.424,.112,.28,.8,.52,-.163,.294,-.061,.222,-.286,.07,.947,-.317,.06,-.627,-.765,.148,0,0,0],[2,-.004,-.169,.016,.428,.14,-.177,-.357,.15,-.062,.062,.235,-.065,.028,.253,.284,.166,.465,-.87,.002,.091,.47,-.899,.41,.153,.28,.8,.52,-.163,.285,-.064,.221,-.284,.221,.963,-.242,.119,-.675,-.729,.113,0,0,0],[2.1,-.004,-.172,.02,.605,.127,-.173,-.269,.136,-.065,.106,.155,-.107,.043,.234,.236,.231,.396,-.889,-.064,.09,.416,-.902,.426,.074,.28,.8,.52,-.163,.276,-.066,.218,-.283,.357,.962,-.261,.083,-.711,-.703,0,0,0,0],[2.2,-.004,-.173,.022,.756,.113,-.159,-.157,.123,-.063,.186,.093,-.143,.093,.201,.24,.178,.286,-.942,-.133,.073,.356,-.879,.466,-.096,.28,.8,.52,-.163,.269,-.068,.214,-.282,.467,.915,-.403,-.023,-.696,-.694,-.187,0,0,0],[2.3,-.004,-.167,.023,.883,.096,-.131,-.081,.117,-.056,.274,.068,-.155,.135,.14,.293,.061,.231,-.971,-.178,.032,.334,-.851,.482,-.209,.28,.8,.52,-.163,.268,-.075,.211,-.278,.536,.825,-.542,-.163,-.616,-.697,-.366,0,0,0],[2.4,-.004,-.157,.021,.982,.087,-.091,-.071,.118,-.048,.32,.072,-.162,.144,.07,.355,-.009,.254,-.967,-.19,-.03,.355,-.868,.461,-.185,.28,.8,.52,-.162,.269,-.099,.21,-.27,.553,.76,-.582,-.29,-.543,-.691,-.478,0,0,0],[2.471,-.004,-.149,.016,1.047,.1,-.052,-.09,.117,-.038,.317,.074,-.184,.13,.015,.379,-.004,.345,-.939,-.171,-.094,.394,-.901,.426,-.076,.28,.8,.52,-.16,.268,-.124,.21,-.258,.55,.745,-.563,-.358,-.53,-.656,-.537,0,0,0],[2.543,-.004,-.146,.01,1.072,.137,-.02,-.1,.116,-.029,.285,.068,-.215,.115,-.028,.378,-.025,.491,-.871,-.149,-.137,.416,-.922,.387,.023,.28,.8,.52,-.16,.266,-.143,.21,-.246,.55,.724,-.562,-.399,-.55,-.614,-.567,0,0,0],[2.614,-.004,-.147,.006,1.067,.172,.002,-.092,.115,-.017,.25,.056,-.237,.123,-.077,.367,-.128,.657,-.743,-.132,-.158,.426,-.934,.346,.087,.28,.8,.52,-.161,.256,-.165,.209,-.236,.55,.652,-.575,-.494,-.571,-.588,-.573,0,0,0],[2.686,-.003,-.148,.004,1.051,.17,-.001,-.083,.124,-.005,.237,.061,-.225,.149,-.116,.357,-.227,.734,-.64,-.101,-.162,.443,-.936,.313,.16,.28,.8,.52,-.163,.25,-.153,.208,-.231,.55,.562,-.583,-.587,-.601,-.594,-.535,0,0,0],[2.757,-.002,-.149,.003,1.035,.167,-.004,-.076,.134,.008,.223,.066,-.213,.178,-.166,.342,-.294,.827,-.479,-.068,-.166,.459,-.931,.281,.233,.28,.8,.52,-.165,.244,-.148,.206,-.228,.55,.457,-.57,-.683,-.63,-.6,-.494,0,0,0],[2.829,-.002,-.151,.001,1.019,.165,-.006,-.067,.144,.019,.21,.072,-.202,.201,-.216,.319,-.325,.896,-.302,-.035,-.17,.471,-.919,.248,.305,.28,.8,.52,-.166,.237,-.149,.204,-.224,.55,.342,-.55,-.762,-.656,-.606,-.45,0,0,0],[2.9,-.002,-.151,.001,1.019,.165,-.006,-.067,.144,.019,.21,.072,-.202,.22,-.241,.312,-.411,.892,-.188,-.035,-.17,.471,-.919,.248,.305,.28,.8,.52,-.166,.237,-.149,.204,-.224,.55,.317,-.514,-.797,-.656,-.606,-.45,0,0,0]],0,3),mc_heavy:z_([[.08,0,.023,0,.012,.292,.037,-.108,.117,-.027,-.043,.041,-.003,-.045,-.181,.519,-.337,.941,.029,.05,-.21,.502,-.906,.36,.224,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.744,-.611,-.27,-.44,-.781,-.442,0,0,0],[.127,0,-.013,0,.007,.353,.032,-.06,.056,-.038,-.095,-.035,-.034,-.113,-.134,.523,-.291,.957,.001,.102,-.184,.51,-.834,.425,.353,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.782,-.617,-.09,-.58,-.756,-.304,0,0,0],[.173,0,-.065,0,-.004,.409,.02,-.036,.062,-.056,-.086,-.139,-.028,-.149,-.07,.527,-.216,.971,-.104,.155,-.152,.507,-.749,.476,.461,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.802,-.594,.059,-.688,-.714,-.129,0,0,0],[.22,0,-.115,0,-.017,.406,-.005,-.054,.133,-.056,-.015,-.277,.013,-.146,-.01,.532,-.144,.962,-.23,.207,-.114,.498,-.685,.484,.545,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.83,-.542,.133,-.732,-.68,.053,0,0,0],[.267,0,-.155,0,-.022,.329,-.033,-.115,.22,-.038,.049,-.409,.076,-.123,.049,.535,-.096,.927,-.362,.266,-.07,.478,-.662,.401,.633,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.865,-.475,.16,-.68,-.701,.216,0,0,0],[.313,0,-.178,0,-.019,.201,-.058,-.207,.283,-.004,.048,-.446,.128,-.072,.111,.512,-.101,.861,-.499,.318,-.014,.451,-.654,.168,.738,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.907,-.391,.158,-.553,-.753,.358,0,0,0],[.36,0,-.168,0,-.009,.078,-.081,-.297,.268,.034,-.006,-.345,.145,-.029,.169,.434,-.175,.753,-.634,.351,.033,.424,-.595,.243,.766,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.949,-.278,.148,-.607,-.55,.573,0,0,0],[.407,0,-.102,0,-.002,.008,-.083,-.314,.207,.05,-.061,-.284,.106,-.025,.225,.366,-.283,.579,-.765,.355,.12,.404,-.594,.32,.738,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.974,-.156,.161,-.528,-.531,.663,0,0,0],[.453,0,-.015,0,.011,-.033,-.073,-.3,.14,.057,-.084,-.225,.071,-.047,.282,.326,-.328,.348,-.878,.301,.228,.353,-.69,.371,.621,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.972,-.089,.216,-.347,-.624,.701,0,0,0],[.5,0,.03,0,.021,-.056,-.066,-.278,.07,.068,-.097,-.158,.037,-.075,.332,.286,-.313,.109,-.943,.258,.31,.324,-.742,.393,.544,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.952,-.045,.303,-.369,-.507,.779,0,0,0],[.529,0,.03,0,.028,-.066,-.06,-.252,.003,.078,-.096,-.094,.009,-.103,.371,.246,-.255,-.098,-.962,.237,.358,.321,-.802,.336,.494,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.912,-.019,.41,-.394,-.455,.799,0,0,0],[.558,0,.03,0,.035,-.067,-.055,-.233,-.058,.084,-.087,-.041,-.016,-.126,.398,.213,-.179,-.26,-.949,.218,.372,.318,-.826,.354,.439,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.859,-.002,.512,-.446,-.416,.792,0,0,0],[.588,0,.03,0,.041,-.063,-.048,-.222,-.109,.082,-.072,-.005,-.033,-.139,.41,.192,-.115,-.39,-.913,.193,.391,.321,-.861,.339,.378,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.812,.003,.583,-.513,-.379,.77,0,0,0],[.617,0,.03,0,.046,-.053,-.043,-.221,-.153,.064,-.047,-.001,-.037,-.139,.411,.177,-.085,-.488,-.869,.178,.418,.296,-.891,.35,.291,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.769,-.016,.64,-.485,-.359,.797,0,0,0],[.646,0,.03,0,.051,-.043,-.037,-.22,-.197,.045,-.021,0,-.042,-.139,.411,.164,-.062,-.58,-.812,.166,.446,.265,-.913,.352,.204,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.723,-.031,.69,-.44,-.332,.834,0,0,0],[.675,0,.03,0,.052,-.024,-.028,-.23,-.218,.027,.003,.004,-.04,-.142,.413,.148,-.06,-.632,-.772,.155,.467,.229,-.912,.33,.243,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.688,-.023,.725,-.425,-.281,.861,0,0,0],[.704,0,.03,0,.054,-.004,-.02,-.241,-.239,.008,.027,.008,-.043,-.146,.413,.134,-.058,-.681,-.73,.141,.487,.192,-.907,.307,.289,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.653,-.014,.757,-.407,-.232,.883,0,0,0],[.733,0,.03,0,.063,.016,-.009,-.251,-.231,.002,.046,.026,-.045,-.154,.423,.121,-.077,-.689,-.721,.127,.503,.164,-.9,.288,.328,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.634,.009,.773,-.447,-.173,.878,0,0,0],[.763,0,.03,0,.077,.034,.002,-.265,-.206,.002,.06,.055,-.05,-.165,.438,.095,-.086,-.665,-.742,.111,.523,.127,-.92,.257,.296,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.607,.056,.792,-.446,-.12,.887,0,0,0],[.792,0,.03,0,.09,.052,.014,-.28,-.171,.01,.071,.09,-.052,-.18,.456,.06,-.094,-.639,-.764,.094,.535,.093,-.941,.237,.24,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.601,.133,.788,-.45,-.077,.89,0,0,0],[.821,0,.03,0,.104,.07,.026,-.297,-.127,.023,.078,.13,-.052,-.192,.465,.029,-.105,-.596,-.796,.082,.537,.066,-.954,.25,.165,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.595,.197,.779,-.436,-.044,.899,0,0,0],[.85,0,.03,0,.12,.088,.038,-.312,-.076,.039,.086,.172,-.052,-.194,.461,.014,-.109,-.533,-.839,.082,.528,.069,-.959,.264,.099,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.54,.201,.817,-.38,-.061,.923,0,0,0],[.9,0,.03,0,.136,.105,.05,-.327,-.027,.056,.091,.213,-.054,-.192,.457,-.001,-.119,-.471,-.874,.086,.517,.07,-.961,.275,.021,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.483,.204,.852,-.345,-.069,.936,0,0,0],[.95,0,.03,0,.159,.121,.059,-.333,.025,.072,.077,.23,-.043,-.173,.43,.015,-.132,-.364,-.922,.113,.488,.127,-.95,.313,.004,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.433,.143,.89,-.282,-.18,.942,0,0,0],[1,0,.03,0,.183,.137,.065,-.328,.076,.088,.042,.22,-.024,-.15,.407,.077,-.114,-.198,-.974,.125,.45,.188,-.947,.319,.031,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.46,.002,.888,-.214,-.326,.921,0,0,0],[1.1,0,.03,0,.212,.149,.061,-.309,.12,.102,0,.186,-.008,-.125,.379,.172,-.085,.03,-.996,.132,.407,.289,-.955,.282,.09,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.5,-.217,.839,-.15,-.54,.828,0,0,0],[1.2,0,.03,0,.25,.16,.048,-.277,.157,.112,-.04,.145,-.005,-.11,.336,.266,-.079,.294,-.953,.135,.343,.389,-.963,.232,.139,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.549,-.401,.734,-.1,-.729,.677,0,0,0],[1.3,0,.03,0,.305,.167,.027,-.225,.187,.108,-.069,.109,-.023,-.113,.253,.377,-.132,.669,-.731,.136,.209,.492,-.964,.132,.232,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.593,-.575,.564,-.148,-.894,.424,0,0,0],[1.4,0,.03,0,.397,.162,-.008,-.119,.198,.083,-.066,.107,-.077,-.2,.098,.505,-.19,.981,-.033,.163,.05,.525,-.948,-.095,.304,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.626,-.686,.372,-.154,-.978,.14,0,0,0],[1.5,0,.03,0,.483,.154,-.049,-.002,.206,.042,-.028,.121,-.123,-.229,-.046,.499,-.321,.776,.542,.17,-.057,.522,-.895,-.362,.261,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.825,-.5,.264,-.122,-.987,-.101,0,0,0],[1.6,0,-.125,0,.476,.166,-.08,.062,.241,-.025,.041,.043,-.133,-.169,-.113,.513,-.24,.585,.775,.123,-.098,.529,-.971,-.194,.143,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,-.187,-.965,-.185,0,0,0],[1.733,0,-.264,0,.383,.205,-.103,.071,.325,-.108,.159,-.105,-.093,-.027,-.159,.527,.005,.322,.947,-.117,-.138,.521,-.887,.374,-.27,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,-.14,-.933,-.331,0,0,0],[1.867,0,-.34,0,.229,.259,-.109,.079,.444,-.143,.203,-.183,-.043,.144,-.229,.481,.435,.116,.893,-.326,-.182,.406,-.53,.793,-.3,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,-.133,-.829,-.542,0,0,0],[2,0,-.34,0,.048,.301,-.087,.105,.56,-.125,.082,-.14,-.07,.27,-.297,.378,.764,.021,.645,-.398,-.213,.316,-.38,.913,-.148,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.012,-.807,-.59,0,0,0],[2.044,0,-.34,0,-.112,.297,-.058,.124,.633,-.094,-.004,.001,-.076,.32,-.366,.262,.908,-.084,.411,-.433,-.247,.237,-.338,.941,.007,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.222,-.83,-.512,0,0,0],[2.089,0,-.34,0,-.244,.261,-.038,.127,.671,-.061,.032,.118,-.013,.332,-.42,.133,.949,-.214,.231,-.438,-.284,.177,-.377,.918,.12,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.449,-.843,-.295,0,0,0],[2.133,0,-.34,0,-.358,.214,-.025,.121,.695,-.028,.117,.196,.076,.313,-.454,-.001,.938,-.338,.078,-.422,-.324,.145,-.455,.872,.181,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.609,-.791,-.057,0,0,0],[2.178,0,-.34,0,-.444,.163,-.018,.108,.714,-.002,.183,.262,.148,.267,-.469,-.115,.891,-.453,-.042,-.392,-.357,.152,-.533,.823,.199,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.565,.461,-.684,.681,-.732,-.027,0,0,0],[2.222,0,-.34,0,-.485,.116,-.021,.091,.726,.011,.204,.303,.168,.213,-.475,-.183,.82,-.56,-.115,-.362,-.382,.164,-.594,.777,.209,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.5,.452,-.739,.737,-.676,.002,0,0,0],[2.267,0,-.34,0,-.483,.086,-.028,.074,.728,.008,.194,.307,.155,.181,-.476,-.212,.782,-.608,-.137,-.343,-.395,.175,-.629,.746,.218,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.769,-.639,.024,0,0,0],[2.311,0,-.34,0,-.449,.079,-.033,.052,.718,-.012,.186,.288,.149,.172,-.475,-.221,.788,-.605,-.114,-.341,-.388,.194,-.622,.753,.217,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.767,-.641,.034,0,0,0],[2.356,0,-.34,0,-.416,.071,-.037,.034,.705,-.032,.179,.266,.142,.164,-.474,-.23,.793,-.603,-.088,-.339,-.381,.211,-.615,.759,.214,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.765,-.643,.043,0,0,0],[2.4,0,-.34,0,-.382,.063,-.042,.013,.695,-.05,.171,.247,.135,.155,-.473,-.238,.797,-.601,-.062,-.336,-.373,.229,-.608,.765,.213,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.764,-.644,.053,0,0,0],[2.438,0,-.34,0,-.329,.06,-.032,-.012,.694,-.082,.198,.218,.142,.157,-.472,-.238,.829,-.558,.034,-.336,-.355,.256,-.589,.787,.184,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.75,-.659,.062,0,0,0],[2.475,0,-.34,0,-.276,.057,-.022,-.037,.695,-.116,.223,.19,.148,.159,-.472,-.237,.849,-.511,.133,-.334,-.336,.283,-.571,.807,.154,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.736,-.673,.073,0,0,0],[2.513,0,-.34,0,-.224,.054,-.012,-.063,.696,-.147,.249,.161,.156,.161,-.471,-.237,.855,-.463,.233,-.331,-.316,.308,-.553,.824,.123,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.724,-.685,.084,0,0,0],[2.55,0,-.34,0,-.17,.063,-.004,-.065,.675,-.152,.28,.086,.153,.179,-.473,-.22,.86,-.312,.404,-.326,-.295,.332,-.547,.833,.077,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.616,-.78,-.113,0,0,0],[2.588,0,-.34,0,-.117,.072,.004,-.066,.652,-.158,.308,.009,.149,.197,-.475,-.201,.819,-.146,.555,-.321,-.274,.355,-.542,.84,.031,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.457,-.84,-.294,0,0,0],[2.625,0,-.34,0,-.067,.078,-.009,-.037,.628,-.135,.305,-.05,.125,.262,-.469,-.125,.697,.082,.712,-.309,-.248,.384,-.551,.834,-.032,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.193,.098,-.976,.072,-.812,-.579,0,0,0],[2.663,0,-.34,0,.008,.093,-.024,.005,.592,-.112,.275,-.095,.055,.326,-.445,-.012,.47,.318,.823,-.299,-.222,.407,-.567,.818,-.093,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.109,-.041,-.993,-.171,-.734,-.657,0,0,0],[2.7,0,-.34,0,.138,.112,-.034,.031,.548,-.101,.231,-.111,-.051,.358,-.397,.135,.159,.502,.85,-.281,-.189,.436,-.584,.798,-.148,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.099,-.144,-.985,-.328,-.694,-.641,0,0,0],[2.738,0,-.34,0,.326,.122,-.04,0,.508,-.102,.188,-.091,-.148,.338,-.347,.263,-.154,.58,.8,-.264,-.16,.457,-.609,.771,-.186,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.337,-.184,-.923,-.423,-.676,-.604,0,0,0],[2.775,0,-.34,0,.481,.15,-.038,-.024,.47,-.096,.151,-.089,-.22,.307,-.311,.337,-.376,.593,.712,-.244,-.138,.475,-.64,.743,-.196,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.495,-.195,-.847,-.49,-.663,-.566,0,0,0],[2.813,0,-.302,0,.637,.177,-.041,-.048,.431,-.091,.118,-.074,-.297,.264,-.275,.398,-.576,.577,.579,-.223,-.115,.491,-.671,.713,-.201,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.64,-.186,-.746,-.542,-.66,-.52,0,0,0],[2.85,0,-.258,0,.794,.204,-.047,-.072,.394,-.088,.093,-.046,-.372,.213,-.244,.447,-.74,.532,.411,-.203,-.09,.505,-.701,.684,-.2,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.765,-.16,-.624,-.584,-.663,-.469,0,0,0]],0,3),mc_block:z_([[0,0,-.173,.011,1.154,.161,-.013,-.291,.201,.101,.072,.092,-.192,.258,-.25,.35,-.613,.783,.107,-.035,-.175,.433,-.935,-.145,.325,.28,.8,.52,-.156,.222,-.126,.19,-.247,.575,.478,-.373,-.795,-.552,-.66,-.51,0,0,0],[.077,0,-.176,.017,1.169,.162,-.011,-.284,.197,.064,.017,.075,-.229,.252,-.265,.364,-.677,.714,.177,-.063,-.153,.411,-.902,-.217,.373,.28,.8,.52,-.157,.211,-.142,.19,-.256,.575,.559,-.292,-.776,-.635,-.58,-.51,0,0,0],[.154,0,-.18,.023,1.178,.164,-.011,-.242,.196,.03,.002,.07,-.248,.268,-.286,.346,-.703,.662,.259,-.083,-.114,.42,-.865,-.255,.433,.28,.8,.52,-.146,.216,-.074,.189,-.269,.575,.545,-.25,-.8,-.753,-.47,-.46,0,0,0],[.231,.001,-.184,.031,1.183,.167,-.012,-.176,.201,.002,.013,.078,-.258,.293,-.311,.3,-.691,.616,.379,-.098,-.066,.446,-.865,-.203,.459,.28,.8,.52,-.116,.25,.103,.187,-.283,.575,.472,-.224,-.853,-.852,-.33,-.406,0,0,0],[.308,.002,-.188,.039,1.186,.17,-.014,-.115,.204,-.026,.026,.094,-.266,.32,-.329,.244,-.65,.546,.529,-.099,-.012,.478,-.882,-.077,.464,.28,.8,.52,-.08,.296,.287,.186,-.298,.575,.373,-.204,-.905,-.916,-.19,-.353,0,0,0],[.385,.003,-.195,.047,1.187,.174,-.016,-.095,.2,-.046,.015,.101,-.279,.344,-.352,.18,-.605,.392,.693,-.079,.043,.502,-.874,.059,.482,.28,.8,.52,-.051,.332,.424,.183,-.313,.576,.264,-.175,-.949,-.955,-.074,-.288,0,0,0],[.462,.005,-.204,.055,1.185,.178,-.017,-.087,.204,-.055,0,.075,-.311,.361,-.372,.118,-.507,.268,.819,-.049,.081,.491,-.835,.18,.52,.28,.8,.52,-.045,.335,.489,.178,-.33,.571,.174,-.135,-.976,-.977,-.016,-.213,0,0,0],[.538,.007,-.217,.063,1.185,.182,-.02,-.098,.214,-.063,-.019,.069,-.316,.37,-.389,.077,-.406,.22,.887,-.045,.104,.473,-.826,.252,.505,.28,.8,.52,-.049,.321,.489,.173,-.346,.553,.136,-.08,-.988,-.982,-.017,-.19,0,0,0],[.615,.008,-.229,.069,1.185,.185,-.021,-.097,.223,-.073,-.022,.051,-.323,.37,-.4,.075,-.338,.212,.917,-.052,.117,.458,-.829,.297,.475,.28,.8,.52,-.051,.309,.489,.17,-.358,.564,.116,-.088,-.989,-.981,-.035,-.189,0,0,0],[.692,.009,-.242,.076,1.184,.188,-.023,-.096,.231,-.082,-.025,.035,-.332,.364,-.408,.072,-.268,.202,.942,-.059,.131,.442,-.832,.339,.44,.28,.8,.52,-.053,.297,.489,.168,-.37,.575,.103,-.089,-.991,-.981,-.053,-.188,0,0,0],[.769,.01,-.254,.082,1.183,.19,-.024,-.094,.24,-.092,-.028,.019,-.339,.355,-.416,.07,-.199,.189,.962,-.066,.145,.425,-.835,.378,.4,.28,.8,.52,-.055,.286,.489,.166,-.381,.585,.101,-.079,-.992,-.98,-.072,-.188,0,0,0],[.846,.011,-.259,.084,1.18,.194,-.025,-.087,.246,-.103,-.029,.012,-.348,.348,-.422,.07,-.141,.167,.976,-.069,.148,.422,-.838,.383,.388,.28,.8,.52,-.055,.282,.489,.166,-.385,.606,.084,-.09,-.992,-.979,-.076,-.191,0,0,0],[.923,.011,-.264,.085,1.178,.196,-.025,-.08,.253,-.114,-.027,.006,-.356,.339,-.429,.07,-.084,.142,.986,-.072,.151,.42,-.842,.388,.375,.28,.8,.52,-.055,.279,.489,.166,-.387,.627,.074,-.094,-.993,-.978,-.081,-.194,0,0,0],[1,.011,-.268,.087,1.176,.198,-.027,-.074,.26,-.126,-.026,0,-.364,.33,-.436,.07,-.028,.114,.993,-.076,.153,.417,-.846,.392,.363,.28,.8,.52,-.055,.276,.489,.166,-.39,.648,.08,-.087,-.993,-.977,-.086,-.196,0,0,0]]),mc_hitA:z_([[.07,.003,-.167,.032,.916,.035,.077,-.034,.641,.069,.177,.015,-.274,.314,-.197,.225,-.628,.72,.296,-.072,-.121,.484,-.952,.281,.119,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.094,-.605,-.791,-.558,-.709,-.43,0,0,0],[.106,.023,-.17,.045,.906,-.121,.116,-.048,.539,.172,.412,.373,-.155,.334,-.175,.188,-.587,.651,.481,-.083,-.222,.474,-.987,.159,.028,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.082,-.585,-.807,-.392,-.695,-.603,0,0,0],[.141,.04,-.169,.033,.921,-.249,.148,.03,.33,.252,.956,.413,-.103,.357,-.182,.153,-.511,.536,.672,-.118,-.33,.391,-.986,.067,-.152,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.039,-.547,-.836,-.165,-.567,-.807,0,0,0],[.177,.062,-.16,.013,.959,-.333,.184,.055,.11,.317,1.594,-.155,.287,.373,-.189,.101,-.432,.34,.835,-.14,-.381,.308,-.939,.036,-.343,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.041,-.521,-.853,.073,-.47,-.879,0,0,0],[.213,.092,-.147,-.01,1.01,-.347,.221,.015,.069,.368,2.043,-.557,1.016,.374,-.158,.048,-.356,.224,.907,-.149,-.362,.292,-.876,-.047,-.479,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.08,-.509,-.857,.221,-.509,-.832,0,0,0],[.249,.116,-.128,-.039,1.052,-.333,.253,-.023,-.022,.358,2.154,-.821,1.379,.366,-.116,.032,-.34,.248,.907,-.167,-.31,.323,-.853,-.073,-.518,.28,.8,.52,-.172,.234,-.129,.2,-.22,.55,-.039,-.49,-.871,.245,-.634,-.733,0,0,0],[.284,.132,-.11,-.064,1.076,-.318,.272,-.033,-.07,.305,2.048,-1.06,1.407,.354,-.088,.061,-.392,.381,.838,-.193,-.247,.364,-.896,.017,-.443,.28,.8,.52,-.175,.227,-.109,.2,-.22,.55,.044,-.514,-.857,.073,-.73,-.68,0,0,0],[.32,.136,-.103,-.085,1.047,-.31,.257,-.001,-.051,.252,1.697,-1.262,1.154,.338,-.07,.094,-.421,.557,.715,-.226,-.186,.407,-.933,.128,-.336,.28,.8,.52,-.177,.222,-.059,.2,-.22,.55,.136,-.525,-.84,-.195,-.728,-.657,0,0,0],[.378,.132,-.103,-.094,.964,-.29,.224,.03,-.005,.212,1.067,-1.321,.657,.329,-.053,.097,-.409,.702,.582,-.228,-.137,.449,-.968,.169,-.184,.28,.8,.52,-.175,.218,-.027,.2,-.22,.55,.207,-.445,-.871,-.456,-.622,-.637,0,0,0],[.436,.124,-.105,-.099,.926,-.244,.218,.008,.031,.172,.467,-1.22,.196,.339,-.041,.094,-.394,.781,.485,-.227,-.132,.461,-.971,.214,-.106,.28,.8,.52,-.17,.22,-.009,.2,-.22,.55,.239,-.34,-.909,-.57,-.506,-.648,0,0,0],[.494,.114,-.111,-.106,.954,-.167,.219,-.053,.046,.117,.132,-1.089,-.07,.367,-.046,.116,-.413,.816,.405,-.23,-.153,.473,-.927,.352,-.127,.28,.8,.52,-.165,.225,-.013,.2,-.22,.55,.257,-.305,-.917,-.561,-.51,-.652,0,0,0],[.552,.098,-.119,-.108,1.01,-.077,.202,-.098,.032,.058,.112,-.961,-.168,.386,-.063,.149,-.451,.835,.317,-.234,-.186,.464,-.903,.399,-.163,.28,.8,.52,-.162,.231,-.041,.2,-.22,.55,.274,-.348,-.897,-.506,-.533,-.678,0,0,0],[.61,.078,-.13,-.101,1.046,-.002,.159,-.088,.011,.027,.176,-.824,-.229,.395,-.091,.194,-.485,.843,.232,-.241,-.221,.445,-.858,.484,-.171,.28,.8,.52,-.165,.239,-.134,.2,-.22,.55,.281,-.439,-.853,-.431,-.547,-.718,0,0,0],[.668,.06,-.139,-.09,1.017,.028,.11,-.049,.002,.027,.219,-.663,-.247,.395,-.129,.224,-.499,.847,.184,-.217,-.242,.446,-.852,.508,-.126,.28,.8,.52,-.168,.24,-.143,.2,-.22,.55,.235,-.536,-.811,-.403,-.566,-.72,0,0,0],[.726,.045,-.146,-.08,.954,.051,.077,-.038,-.031,.016,.221,-.456,-.239,.387,-.174,.229,-.483,.862,.154,-.166,-.245,.466,-.89,.454,-.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.126,-.621,-.774,-.45,-.579,-.679,0,0,0],[.784,.034,-.154,-.067,.915,.106,.068,-.071,-.087,-.018,.194,-.233,-.232,.361,-.213,.23,-.46,.878,.131,-.111,-.234,.487,-.923,.383,.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.029,-.661,-.749,-.507,-.605,-.614,0,0,0],[.842,.026,-.154,-.05,.925,.119,.046,-.08,-.027,-.007,.18,-.151,-.212,.339,-.23,.244,-.472,.874,.112,-.08,-.217,.501,-.94,.32,.117,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.047,-.635,-.771,-.563,-.613,-.555,0,0,0],[.9,.017,-.153,-.033,.933,.133,.025,-.09,.034,.003,.163,-.068,-.192,.316,-.247,.256,-.48,.873,.088,-.048,-.198,.512,-.944,.262,.2,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.067,-.609,-.79,-.608,-.625,-.49,0,0,0]],0,1),mc_hitB:z_([[.07,.02,-.132,-.034,.88,.255,-.052,-.1,.276,0,.172,-.311,-.384,.323,-.216,.142,-.39,.79,.474,.054,-.042,.41,-.663,.315,.679,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.165,-.338,-.926,-.828,-.557,-.069,0,0,0],[.101,.02,-.117,-.055,.808,.339,-.062,-.071,.331,-.001,.194,-.337,-.409,.336,-.187,.1,-.352,.771,.53,.102,.012,.381,-.379,.482,.79,.28,.8,.52,-.168,.233,-.135,.201,-.22,.555,.177,-.256,-.95,-.906,-.369,.208,0,0,0],[.133,.017,-.099,-.071,.8,.41,-.085,-.057,.375,.006,.403,-.165,-.209,.347,-.161,.122,-.395,.808,.437,.118,.042,.365,-.218,.566,.795,.28,.8,.52,-.157,.194,-.046,.201,-.22,.58,.253,-.206,-.945,-.943,-.148,.298,0,0,0],[.164,.013,-.088,-.077,.889,.419,-.128,-.06,.412,.014,.723,.188,.031,.344,-.139,.215,-.482,.839,.251,.118,.053,.384,-.254,.587,.769,.28,.8,.52,-.155,.167,-.014,.2,-.22,.6,.41,-.185,-.893,-.969,-.018,.248,0,0,0],[.195,.011,-.09,-.074,.996,.372,-.165,-.068,.445,.024,.9,.48,.054,.306,-.138,.321,-.503,.853,.138,.092,.055,.42,-.394,.601,.695,.28,.8,.52,-.163,.156,-.075,.2,-.22,.606,.587,-.181,-.789,-.989,-.03,.144,0,0,0],[.226,.012,-.102,-.067,1.084,.322,-.187,-.079,.475,.033,.97,.625,.026,.25,-.154,.406,-.482,.872,.081,.055,.049,.452,-.537,.608,.585,.28,.8,.52,-.167,.154,-.11,.2,-.22,.601,.711,-.22,-.668,-.989,-.139,.048,0,0,0],[.258,.01,-.116,-.06,1.138,.307,-.206,-.085,.506,.039,1.051,.653,.036,.206,-.175,.454,-.458,.887,.054,.034,.038,.481,-.626,.593,.506,.28,.8,.52,-.171,.151,-.16,.2,-.22,.586,.719,-.342,-.605,-.976,-.219,-.007,0,0,0],[.289,.007,-.132,-.056,1.158,.305,-.214,-.082,.531,.029,1.141,.603,.054,.171,-.198,.478,-.427,.903,.039,.022,.031,.499,-.675,.586,.449,.28,.8,.52,-.174,.149,-.187,.2,-.22,.558,.659,-.478,-.58,-.961,-.274,-.035,0,0,0],[.32,.004,-.147,-.053,1.135,.308,-.199,-.08,.559,.015,1.186,.507,.104,.148,-.217,.482,-.383,.923,.032,.026,.029,.511,-.694,.588,.417,.28,.8,.52,-.175,.15,-.196,.2,-.22,.55,.568,-.584,-.58,-.945,-.327,-.024,0,0,0],[.356,0,-.158,-.054,1.093,.331,-.171,-.088,.589,-.017,1.206,.418,.188,.136,-.234,.472,-.359,.933,.035,.05,.025,.522,-.69,.596,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.492,-.633,-.598,-.923,-.383,.025,0,0,0],[.393,-.002,-.162,-.057,1.067,.349,-.152,-.093,.606,-.043,1.178,.39,.205,.127,-.245,.467,-.337,.94,.053,.071,.016,.526,-.682,.615,.396,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.452,-.653,-.607,-.897,-.439,.057,0,0,0],[.429,-.003,-.161,-.06,1.055,.35,-.142,-.092,.606,-.062,1.104,.399,.148,.119,-.251,.467,-.318,.945,.074,.07,-.009,.533,-.696,.609,.38,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.431,-.665,-.61,-.875,-.484,.026,0,0,0],[.465,-.005,-.16,-.064,1.041,.35,-.132,-.092,.605,-.083,1.031,.41,.09,.111,-.256,.467,-.299,.95,.095,.072,-.033,.538,-.707,.605,.367,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.409,-.677,-.612,-.85,-.526,-.007,0,0,0],[.501,-.006,-.16,-.068,1.029,.351,-.122,-.091,.605,-.101,.961,.427,.033,.103,-.262,.466,-.28,.953,.116,.076,-.058,.542,-.714,.603,.357,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.387,-.687,-.615,-.824,-.565,-.042,0,0,0],[.538,-.007,-.157,-.07,1.019,.345,-.11,-.089,.591,-.111,.878,.458,-.027,.097,-.269,.469,-.268,.955,.128,.066,-.082,.538,-.743,.545,.389,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.368,-.694,-.619,-.813,-.575,-.095,0,0,0],[.574,-.008,-.154,-.072,1.01,.338,-.098,-.084,.574,-.122,.8,.493,-.086,.09,-.274,.47,-.255,.957,.139,.056,-.105,.532,-.772,.483,.414,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.349,-.699,-.624,-.799,-.582,-.15,0,0,0],[.61,-.008,-.148,-.068,1.001,.322,-.08,-.08,.533,-.109,.701,.516,-.104,.095,-.279,.466,-.259,.958,.126,.044,-.121,.524,-.817,.397,.418,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.331,-.699,-.634,-.764,-.611,-.206,0,0,0],[.646,-.008,-.146,-.061,.994,.304,-.063,-.075,.488,-.092,.595,.485,-.087,.107,-.283,.461,-.281,.953,.115,.033,-.13,.515,-.853,.321,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.346,-.68,-.647,-.727,-.637,-.256,0,0,0],[.683,-.007,-.145,-.055,.986,.288,-.052,-.076,.452,-.075,.462,.401,-.068,.124,-.285,.452,-.311,.946,.09,.025,-.135,.507,-.881,.254,.4,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.381,-.643,-.664,-.692,-.66,-.291,0,0,0],[.719,-.007,-.145,-.049,.981,.274,-.046,-.08,.415,-.059,.324,.295,-.063,.14,-.284,.435,-.328,.941,.084,.017,-.138,.5,-.899,.209,.385,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.406,-.607,-.683,-.663,-.677,-.319,0,0,0],[.755,-.006,-.146,-.043,.976,.258,-.04,-.084,.383,-.047,.256,.241,-.065,.155,-.285,.425,-.35,.935,.058,.011,-.14,.496,-.908,.195,.371,.28,.8,.52,-.175,.159,-.178,.2,-.22,.55,.388,-.6,-.7,-.648,-.683,-.336,0,0,0],[.791,-.005,-.146,-.037,.972,.244,-.037,-.088,.348,-.034,.187,.187,-.073,.168,-.285,.414,-.374,.927,.034,.006,-.141,.491,-.916,.182,.357,.28,.8,.52,-.176,.169,-.185,.2,-.22,.55,.369,-.593,-.716,-.633,-.689,-.354,0,0,0],[.828,-.004,-.147,-.031,.969,.23,-.031,-.091,.315,-.022,.119,.135,-.082,.181,-.286,.403,-.398,.917,.011,0,-.143,.487,-.924,.169,.342,.28,.8,.52,-.176,.179,-.192,.2,-.22,.55,.35,-.586,-.731,-.617,-.694,-.371,0,0,0],[.864,-.003,-.148,-.025,.965,.216,-.027,-.096,.282,-.013,.112,.124,-.09,.198,-.284,.386,-.412,.911,0,-.001,-.145,.488,-.924,.175,.34,.28,.8,.52,-.173,.21,-.171,.2,-.22,.55,.309,-.589,-.747,-.621,-.689,-.373,0,0,0],[.9,-.003,-.148,-.02,.96,.202,-.023,-.098,.249,-.006,.108,.113,-.098,.213,-.282,.37,-.426,.905,-.01,-.001,-.146,.49,-.924,.181,.338,.28,.8,.52,-.17,.24,-.151,.2,-.22,.55,.269,-.591,-.761,-.626,-.683,-.376,0,0,0]],0,1),mc_hardA:z_([[.05,.005,-.173,.045,.901,-.02,.119,0,.855,.088,.198,-.022,-.328,.314,-.197,.225,-.628,.72,.296,-.072,-.121,.484,-.952,.281,.119,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.094,-.605,-.791,-.558,-.709,-.43,0,0,0],[.075,.033,-.178,.065,.886,-.245,.175,-.021,.708,.237,.536,.494,-.156,.334,-.175,.188,-.587,.651,.481,-.083,-.222,.474,-.987,.159,.028,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.082,-.585,-.807,-.392,-.695,-.603,0,0,0],[.1,.057,-.176,.047,.907,-.43,.221,.092,.407,.353,1.32,.551,-.081,.357,-.182,.153,-.511,.536,.672,-.118,-.33,.391,-.986,.067,-.152,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.039,-.547,-.836,-.165,-.567,-.807,0,0,0],[.125,.089,-.164,.019,.962,-.55,.273,.127,.09,.446,2.238,-.266,.481,.373,-.189,.101,-.432,.34,.835,-.14,-.381,.308,-.939,.036,-.343,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.041,-.521,-.853,.073,-.47,-.879,0,0,0],[.15,.133,-.145,-.014,1.036,-.57,.326,.071,.031,.519,2.886,-.845,1.53,.374,-.158,.048,-.356,.224,.907,-.149,-.362,.292,-.876,-.047,-.479,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.08,-.509,-.857,.221,-.509,-.832,0,0,0],[.175,.168,-.117,-.056,1.096,-.55,.372,.016,-.1,.506,3.046,-1.225,2.053,.366,-.116,.032,-.34,.248,.907,-.167,-.31,.323,-.853,-.073,-.518,.28,.8,.52,-.172,.234,-.129,.2,-.22,.55,-.039,-.49,-.871,.245,-.634,-.733,0,0,0],[.2,.189,-.092,-.092,1.13,-.528,.399,.001,-.169,.428,2.893,-1.569,2.093,.354,-.088,.061,-.392,.381,.838,-.193,-.247,.364,-.896,.017,-.443,.28,.8,.52,-.175,.227,-.109,.2,-.22,.55,.044,-.514,-.857,.073,-.73,-.68,0,0,0],[.27,.196,-.082,-.123,1.089,-.517,.378,.047,-.141,.352,2.387,-1.86,1.729,.338,-.07,.094,-.421,.557,.715,-.226,-.186,.407,-.933,.128,-.336,.28,.8,.52,-.177,.222,-.059,.2,-.22,.55,.136,-.525,-.84,-.195,-.728,-.657,0,0,0],[.34,.19,-.08,-.135,.97,-.488,.33,.091,-.075,.294,1.481,-1.945,1.013,.329,-.053,.097,-.409,.702,.582,-.228,-.137,.449,-.968,.169,-.184,.28,.8,.52,-.175,.218,-.027,.2,-.22,.55,.207,-.445,-.871,-.456,-.622,-.637,0,0,0],[.41,.179,-.084,-.143,.915,-.422,.322,.06,-.023,.237,.616,-1.8,.349,.339,-.041,.094,-.394,.781,.485,-.227,-.132,.461,-.971,.214,-.106,.28,.8,.52,-.17,.22,-.009,.2,-.22,.55,.239,-.34,-.909,-.57,-.506,-.648,0,0,0],[.48,.165,-.093,-.153,.955,-.311,.324,-.028,-.002,.158,.134,-1.611,-.034,.367,-.046,.116,-.413,.816,.405,-.23,-.153,.473,-.927,.352,-.127,.28,.8,.52,-.165,.225,-.013,.2,-.22,.55,.257,-.305,-.917,-.561,-.51,-.652,0,0,0],[.533,.142,-.104,-.156,1.036,-.182,.298,-.093,-.021,.074,.105,-1.427,-.175,.386,-.063,.149,-.451,.835,.317,-.234,-.186,.464,-.903,.399,-.163,.28,.8,.52,-.162,.231,-.041,.2,-.22,.55,.274,-.348,-.897,-.506,-.533,-.678,0,0,0],[.585,.112,-.119,-.145,1.087,-.074,.237,-.079,-.052,.028,.197,-1.229,-.262,.395,-.091,.194,-.485,.843,.232,-.241,-.221,.445,-.858,.484,-.171,.28,.8,.52,-.165,.239,-.134,.2,-.22,.55,.281,-.439,-.853,-.431,-.547,-.718,0,0,0],[.638,.086,-.133,-.13,1.045,-.031,.166,-.022,-.065,.029,.259,-.997,-.288,.395,-.129,.224,-.499,.847,.184,-.217,-.242,.446,-.852,.508,-.126,.28,.8,.52,-.168,.24,-.143,.2,-.22,.55,.235,-.536,-.811,-.403,-.566,-.72,0,0,0],[.69,.065,-.144,-.115,.955,.004,.119,-.006,-.113,.013,.262,-.7,-.277,.387,-.174,.229,-.483,.862,.154,-.166,-.245,.466,-.89,.454,-.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.126,-.621,-.774,-.45,-.579,-.679,0,0,0],[.742,.049,-.155,-.096,.899,.082,.105,-.054,-.193,-.036,.223,-.378,-.267,.361,-.213,.23,-.46,.878,.131,-.111,-.234,.487,-.923,.383,.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.029,-.661,-.749,-.507,-.605,-.614,0,0,0],[.795,.037,-.154,-.072,.914,.101,.074,-.067,-.107,-.02,.203,-.26,-.238,.339,-.23,.244,-.472,.874,.112,-.08,-.217,.501,-.94,.32,.117,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.047,-.635,-.771,-.563,-.613,-.555,0,0,0],[.848,.025,-.154,-.048,.924,.122,.044,-.081,-.019,-.006,.178,-.141,-.209,.316,-.247,.256,-.48,.873,.088,-.048,-.198,.512,-.944,.262,.2,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.067,-.609,-.79,-.608,-.625,-.49,0,0,0],[.9,.012,-.153,-.024,.937,.14,.013,-.096,.068,.008,.154,-.021,-.181,.293,-.263,.266,-.483,.873,.061,-.018,-.176,.515,-.934,.21,.288,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.089,-.583,-.808,-.643,-.639,-.423,0,0,0]],0,1),mc_hardB:z_([[.05,.025,-.126,-.044,.86,.281,-.061,-.097,.31,-.007,.184,-.426,-.449,.323,-.216,.142,-.39,.79,.474,.054,-.042,.41,-.663,.315,.679,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.165,-.338,-.926,-.828,-.557,-.069,0,0,0],[.071,.026,-.106,-.07,.768,.389,-.075,-.06,.381,-.008,.212,-.458,-.481,.336,-.187,.1,-.352,.771,.53,.102,.012,.381,-.379,.482,.79,.28,.8,.52,-.168,.233,-.135,.201,-.22,.555,.177,-.256,-.95,-.906,-.369,.208,0,0,0],[.093,.021,-.084,-.091,.758,.48,-.104,-.042,.436,0,.48,-.238,-.224,.347,-.161,.122,-.395,.808,.437,.118,.042,.365,-.218,.566,.795,.28,.8,.52,-.157,.194,-.046,.201,-.22,.58,.253,-.206,-.945,-.943,-.148,.298,0,0,0],[.114,.016,-.069,-.099,.871,.492,-.159,-.047,.483,.011,.889,.213,.082,.344,-.139,.215,-.482,.839,.251,.118,.053,.384,-.254,.587,.769,.28,.8,.52,-.155,.167,-.014,.2,-.22,.6,.41,-.185,-.893,-.969,-.018,.248,0,0,0],[.136,.014,-.073,-.095,1.008,.432,-.206,-.056,.526,.024,1.116,.587,.112,.306,-.138,.321,-.503,.853,.138,.092,.055,.42,-.394,.601,.695,.28,.8,.52,-.163,.156,-.075,.2,-.22,.606,.587,-.181,-.789,-.989,-.03,.144,0,0,0],[.157,.015,-.088,-.085,1.121,.367,-.234,-.07,.564,.036,1.206,.772,.076,.25,-.154,.406,-.482,.872,.081,.055,.049,.452,-.537,.608,.585,.28,.8,.52,-.167,.154,-.11,.2,-.22,.601,.711,-.22,-.668,-.989,-.139,.048,0,0,0],[.179,.013,-.106,-.077,1.19,.348,-.258,-.078,.604,.043,1.31,.808,.089,.206,-.175,.454,-.458,.887,.054,.034,.038,.481,-.626,.593,.506,.28,.8,.52,-.171,.151,-.16,.2,-.22,.586,.719,-.342,-.605,-.976,-.219,-.007,0,0,0],[.2,.009,-.127,-.071,1.216,.346,-.268,-.074,.636,.03,1.425,.744,.112,.171,-.198,.478,-.427,.903,.039,.022,.031,.499,-.675,.586,.449,.28,.8,.52,-.174,.149,-.187,.2,-.22,.558,.659,-.478,-.58,-.961,-.274,-.035,0,0,0],[.256,.005,-.146,-.068,1.186,.349,-.25,-.071,.672,.012,1.483,.622,.176,.148,-.217,.482,-.383,.923,.032,.026,.029,.511,-.694,.588,.417,.28,.8,.52,-.175,.15,-.196,.2,-.22,.55,.568,-.584,-.58,-.945,-.327,-.024,0,0,0],[.312,.001,-.159,-.069,1.133,.379,-.214,-.082,.71,-.028,1.508,.508,.283,.136,-.234,.472,-.359,.933,.035,.05,.025,.522,-.69,.596,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.492,-.633,-.598,-.923,-.383,.025,0,0,0],[.368,-.002,-.164,-.073,1.099,.401,-.19,-.088,.732,-.062,1.472,.471,.306,.127,-.245,.467,-.337,.94,.053,.071,.016,.526,-.682,.615,.396,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.452,-.653,-.607,-.897,-.439,.057,0,0,0],[.424,-.004,-.163,-.077,1.084,.403,-.176,-.087,.732,-.087,1.378,.484,.232,.119,-.251,.467,-.318,.945,.074,.07,-.009,.533,-.696,.609,.38,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.431,-.665,-.61,-.875,-.484,.026,0,0,0],[.48,-.006,-.163,-.082,1.066,.403,-.164,-.087,.731,-.113,1.283,.498,.158,.111,-.256,.467,-.299,.95,.095,.072,-.033,.538,-.707,.605,.367,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.409,-.677,-.612,-.85,-.526,-.007,0,0,0],[.511,-.007,-.162,-.087,1.051,.404,-.151,-.086,.731,-.137,1.194,.52,.086,.103,-.262,.466,-.28,.953,.116,.076,-.058,.542,-.714,.603,.357,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.387,-.687,-.615,-.824,-.565,-.042,0,0,0],[.543,-.009,-.158,-.089,1.038,.396,-.135,-.083,.713,-.149,1.088,.559,.008,.097,-.269,.469,-.268,.955,.128,.066,-.082,.538,-.743,.545,.389,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.368,-.694,-.619,-.813,-.575,-.095,0,0,0],[.574,-.01,-.154,-.092,1.027,.388,-.12,-.077,.692,-.163,.988,.603,-.067,.09,-.274,.47,-.255,.957,.139,.056,-.105,.532,-.772,.483,.414,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.349,-.699,-.624,-.799,-.582,-.15,0,0,0],[.606,-.01,-.147,-.087,1.015,.368,-.098,-.071,.639,-.146,.862,.633,-.091,.095,-.279,.466,-.259,.958,.126,.044,-.121,.524,-.817,.397,.418,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.331,-.699,-.634,-.764,-.611,-.206,0,0,0],[.637,-.01,-.144,-.079,1.005,.344,-.076,-.066,.581,-.125,.726,.593,-.069,.107,-.283,.461,-.281,.953,.115,.033,-.13,.515,-.853,.321,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.346,-.68,-.647,-.727,-.637,-.256,0,0,0],[.669,-.009,-.143,-.071,.996,.324,-.062,-.066,.535,-.103,.555,.485,-.044,.124,-.285,.452,-.311,.946,.09,.025,-.135,.507,-.881,.254,.4,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.381,-.643,-.664,-.692,-.66,-.291,0,0,0],[.7,-.009,-.143,-.063,.989,.306,-.053,-.072,.489,-.083,.379,.35,-.038,.14,-.284,.435,-.328,.941,.084,.017,-.138,.5,-.899,.209,.385,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.406,-.607,-.683,-.663,-.677,-.319,0,0,0],[.731,-.008,-.144,-.055,.983,.286,-.047,-.076,.447,-.066,.292,.281,-.041,.155,-.285,.425,-.35,.935,.058,.011,-.14,.496,-.908,.195,.371,.28,.8,.52,-.175,.159,-.178,.2,-.22,.55,.388,-.6,-.7,-.648,-.683,-.336,0,0,0],[.763,-.007,-.145,-.047,.978,.268,-.042,-.082,.402,-.05,.203,.212,-.05,.168,-.285,.414,-.374,.927,.034,.006,-.141,.491,-.916,.182,.357,.28,.8,.52,-.176,.169,-.185,.2,-.22,.55,.369,-.593,-.716,-.633,-.689,-.354,0,0,0],[.794,-.006,-.145,-.04,.973,.25,-.035,-.085,.359,-.035,.117,.146,-.062,.181,-.286,.403,-.398,.917,.011,0,-.143,.487,-.924,.169,.342,.28,.8,.52,-.176,.179,-.192,.2,-.22,.55,.35,-.586,-.731,-.617,-.694,-.371,0,0,0],[.826,-.004,-.146,-.032,.968,.232,-.03,-.091,.318,-.024,.108,.131,-.072,.198,-.284,.386,-.412,.911,0,-.001,-.145,.488,-.924,.175,.34,.28,.8,.52,-.173,.21,-.171,.2,-.22,.55,.309,-.589,-.747,-.621,-.689,-.373,0,0,0],[.857,-.003,-.147,-.025,.963,.214,-.025,-.095,.276,-.014,.102,.117,-.082,.213,-.282,.37,-.426,.905,-.01,-.001,-.146,.49,-.924,.181,.338,.28,.8,.52,-.17,.24,-.151,.2,-.22,.55,.269,-.591,-.761,-.626,-.683,-.376,0,0,0],[.889,-.002,-.149,-.016,.96,.196,-.023,-.101,.236,.001,.113,.113,-.1,.233,-.28,.341,-.448,.894,-.004,.001,-.148,.495,-.922,.18,.344,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.218,-.584,-.782,-.637,-.675,-.372,0,0,0],[.92,-.001,-.151,-.008,.956,.178,-.022,-.106,.195,.011,.12,.105,-.128,.252,-.279,.308,-.465,.885,.012,.005,-.149,.5,-.916,.173,.361,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.165,-.572,-.804,-.653,-.665,-.363,0,0,0]],0,1),mc_death:z_([[0,.033,-.142,-.162,.62,-.273,.048,-.069,.26,-.099,.48,.628,-.027,.275,-.262,.369,-.939,.228,.256,-.109,-.176,.459,-.981,.067,.18,.28,.8,.52,-.195,.139,-.007,.199,-.243,-.066,.725,.009,-.688,-.619,-.572,-.538,0,0,0],[.031,.044,-.122,-.189,.645,-.281,.068,-.096,.093,-.095,.503,.387,-.036,.241,-.081,.488,-.932,-.362,.004,-.178,-.341,.349,-.974,.228,-.007,.28,.8,.52,-.202,-.019,.075,.199,-.243,-.067,.832,.226,-.507,-.41,-.395,-.822,0,0,0],[.063,.051,-.107,-.209,.662,-.252,.07,-.097,-.029,-.061,.519,-.008,.016,.251,.119,.428,-.655,-.752,.072,-.226,-.461,.131,-.93,.351,-.104,.28,.8,.52,-.209,-.145,.139,.199,-.243,-.067,.741,.275,-.612,-.063,-.153,-.986,0,0,0],[.094,.057,-.097,-.228,.682,-.22,.069,-.092,-.112,-.017,.56,-.381,.074,.266,.284,.279,-.372,-.856,.359,-.148,-.503,-.171,-.901,.316,-.297,.28,.8,.52,-.209,-.169,.16,.199,-.243,-.067,.652,.124,-.748,.29,.132,-.948,0,0,0],[.125,.062,-.089,-.246,.701,-.19,.065,-.082,-.164,.029,.616,-.692,.136,.273,.368,.204,-.17,-.752,.637,.02,-.451,-.317,-.818,.28,-.502,.28,.8,.52,-.209,-.17,.152,.199,-.243,-.067,.643,-.053,-.764,.503,.349,-.791,0,0,0],[.156,.066,-.083,-.264,.713,-.172,.062,-.069,-.18,.064,.672,-.883,.181,.294,.392,.15,-.176,-.504,.846,.056,-.453,-.309,-.744,.275,-.609,.28,.8,.52,-.209,-.17,.136,.199,-.243,-.067,.706,-.28,-.65,.649,.315,-.693,0,0,0],[.188,.07,-.083,-.28,.715,-.172,.062,-.063,-.142,.073,.68,-.877,.159,.321,.364,.141,-.305,-.301,.903,-.035,-.49,-.251,-.723,.266,-.638,.28,.8,.52,-.209,-.171,.13,.199,-.243,-.067,.678,-.348,-.647,.604,.179,-.777,0,0,0],[.219,.073,-.084,-.295,.716,-.176,.062,-.056,-.094,.077,.676,-.797,.114,.34,.328,.143,-.442,-.135,.887,-.122,-.483,-.141,-.75,.215,-.626,.28,.8,.52,-.208,-.171,.128,.199,-.243,-.067,.638,-.366,-.677,.492,.042,-.87,0,0,0],[.25,.075,-.087,-.31,.721,-.183,.071,-.051,-.04,.075,.672,-.685,.064,.341,.303,.166,-.559,-.018,.829,-.172,-.469,-.055,-.795,.198,-.573,.28,.8,.52,-.208,-.172,.127,.198,-.243,-.067,.641,-.348,-.684,.387,-.059,-.92,0,0,0],[.281,.078,-.091,-.325,.733,-.193,.09,-.045,.023,.069,.678,-.539,.014,.324,.286,.21,-.671,.038,.74,-.205,-.462,-.002,-.839,.229,-.494,.28,.8,.52,-.208,-.171,.127,.198,-.243,-.067,.688,-.293,-.664,.289,-.122,-.95,0,0,0],[.313,.081,-.096,-.34,.744,-.202,.107,-.04,.085,.061,.691,-.392,-.034,.302,.27,.251,-.759,.104,.643,-.231,-.453,.052,-.872,.266,-.411,.28,.8,.52,-.208,-.171,.128,.198,-.243,-.067,.737,-.237,-.633,.185,-.178,-.966,0,0,0],[.344,.083,-.104,-.357,.762,-.208,.128,-.037,.141,.051,.716,-.25,-.078,.271,.259,.292,-.826,.155,.542,-.252,-.437,.094,-.884,.311,-.347,.28,.8,.52,-.209,-.171,.135,.198,-.242,-.067,.796,-.181,-.577,.101,-.23,-.968,0,0,0],[.375,.084,-.115,-.377,.787,-.21,.151,-.036,.191,.038,.75,-.111,-.123,.229,.253,.333,-.88,.187,.437,-.271,-.416,.126,-.881,.362,-.305,.28,.8,.52,-.21,-.17,.151,.198,-.242,-.067,.859,-.123,-.496,.037,-.276,-.96,0,0,0],[.406,.085,-.131,-.399,.812,-.213,.177,-.041,.224,.026,.783,-.002,-.16,.182,.248,.366,-.917,.217,.335,-.288,-.395,.156,-.868,.42,-.266,.28,.8,.52,-.21,-.17,.153,.199,-.242,-.059,.912,-.073,-.404,-.027,-.315,-.949,0,0,0],[.438,.085,-.156,-.427,.837,-.221,.208,-.055,.231,.014,.811,.062,-.186,.134,.248,.391,-.94,.242,.24,-.307,-.376,.185,-.842,.485,-.237,.28,.8,.52,-.209,-.171,.135,.198,-.241,-.035,.952,-.034,-.305,-.085,-.35,-.933,0,0,0],[.469,.086,-.199,-.466,.861,-.238,.249,-.075,.222,-.001,.833,.092,-.202,.091,.249,.406,-.95,.269,.157,-.325,-.358,.213,-.807,.54,-.24,.28,.8,.52,-.207,-.173,.084,.198,-.241,-.001,.977,-.009,-.214,-.106,-.406,-.908,0,0,0],[.5,.09,-.25,-.51,.881,-.269,.303,-.089,.227,-.017,.858,.105,-.207,.058,.252,.416,-.948,.306,.09,-.346,-.343,.233,-.767,.587,-.257,.28,.8,.52,-.205,-.174,-.058,.198,-.24,.013,.991,-.002,-.137,-.106,-.458,-.883,0,0,0],[.531,.095,-.312,-.562,.9,-.317,.376,-.093,.261,-.037,.889,.1,-.199,.037,.256,.422,-.934,.354,.044,-.363,-.332,.243,-.741,.62,-.259,.28,.8,.52,-.203,-.174,-.139,.203,-.241,-.198,.997,-.009,-.081,-.133,-.467,-.874,0,0,0],[.563,.099,-.394,-.629,.916,-.395,.476,-.082,.328,-.066,.931,.067,-.169,.036,.254,.428,-.905,.423,.03,-.374,-.318,.252,-.726,.642,-.246,.28,.8,.52,-.201,-.169,-.21,.222,-.224,-.494,.997,-.037,-.062,-.221,-.415,-.883,0,0,0],[.594,.1,-.497,-.715,.945,-.514,.615,-.056,.436,-.117,.998,.065,-.127,.046,.248,.436,-.864,.502,.038,-.372,-.306,.269,-.724,.656,-.213,.28,.8,.52,-.203,-.166,-.355,.25,-.233,-.749,.995,-.072,-.064,-.342,-.325,-.882,0,0,0],[.625,.094,-.629,-.825,1.044,-.698,.845,-.02,.577,-.167,1.133,.138,-.071,.098,.226,.45,-.822,.561,.098,-.351,-.31,.285,-.741,.659,-.131,.28,.8,.52,-.203,-.164,-.406,.279,-.243,-.946,.979,-.141,-.144,-.428,-.26,-.865,0,0,0],[.656,.087,-.743,-.942,1.279,-.875,1.194,.003,.709,-.188,1.376,.271,.02,.17,.183,.482,-.78,.6,.176,-.325,-.328,.288,-.767,.641,-.032,.28,.8,.52,-.185,-.2,-.317,.305,-.262,-1.088,.933,-.224,-.281,-.494,-.199,-.847,0,0,0],[.688,.071,-.735,-1.028,1.603,-.987,1.549,-.126,.509,.08,1.634,.123,.353,.362,.063,.411,-.576,.714,.399,-.251,-.45,.186,-.766,.525,.37,.28,.8,.52,-.189,-.282,-.235,.265,-.268,-1.237,.627,-.333,-.705,-.576,-.007,-.818,0,0,0],[.719,.043,-.736,-1.082,1.748,-1.086,1.744,-.258,.313,.208,1.941,-.443,.965,.509,.051,.207,-.13,.905,.405,-.253,-.463,.13,-.617,.404,.675,.28,.8,.52,-.233,-.344,-.249,.224,-.276,-1.234,.294,-.42,-.858,-.782,.257,-.567,0,0,0],[.75,.011,-.737,-1.129,1.813,-1.136,1.859,-.41,.171,.234,2.332,-.688,1.404,.547,.046,-.055,.169,.985,-.038,-.336,-.433,.064,-.409,.287,.866,.28,.8,.52,-.29,-.408,-.267,.179,-.286,-1.205,.294,-.42,-.858,-.801,.563,-.201,0,0,0],[.781,-.015,-.738,-1.154,1.888,-1.176,1.958,-.429,.243,.266,2.424,-.623,1.408,.536,.069,-.11,.085,.964,-.251,-.362,-.414,.048,-.149,.14,.979,.28,.8,.52,-.345,-.441,-.425,.131,-.296,-1.198,.294,-.42,-.858,-.767,.641,.029,0,0,0],[.813,-.032,-.739,-1.169,1.994,-1.237,2.093,-.366,.297,.282,2.529,-.559,1.389,.535,.115,-.072,-.049,.959,-.278,-.375,-.404,.014,-.127,.1,.987,.28,.8,.52,-.401,-.463,-.783,.078,-.308,-1.257,-.034,-.342,-.939,-.746,.664,.057,0,0,0],[.844,-.04,-.74,-1.178,2.209,-1.299,2.337,-.221,.34,.263,2.759,-.599,1.596,.529,.156,-.016,-.154,.944,-.292,-.379,-.4,.022,-.197,.199,.96,.28,.8,.52,-.436,-.461,-.933,.012,-.33,-1.438,.082,-.374,-.924,-.738,.673,.049,0,0,0],[.875,-.045,-.741,-1.187,2.359,-1.325,2.501,-.13,.355,.241,2.862,-.684,1.816,.525,.168,-.013,-.217,.921,-.324,-.378,-.4,.034,-.232,.299,.926,.28,.8,.52,-.445,-.465,-.92,-.044,-.351,-1.638,.1,-.397,-.912,-.738,.673,.049,0,0,0],[.906,-.044,-.741,-1.19,2.306,-1.316,2.451,-.121,.348,.242,2.73,-.676,1.791,.519,.184,-.037,-.25,.907,-.338,-.352,-.425,-.001,-.227,.278,.933,.28,.8,.52,-.449,-.481,-.979,-.067,-.348,-1.721,.064,-.372,-.926,-.594,.45,-.666,0,0,0],[.938,-.042,-.74,-1.193,2.195,-1.305,2.328,-.14,.318,.258,2.656,-.635,1.703,.513,.193,-.058,-.254,.91,-.327,-.348,-.426,-.038,-.239,.242,.941,.28,.8,.52,-.447,-.493,-.993,-.084,-.345,-1.725,-.015,-.256,-.967,-.573,.466,-.674,0,0,0],[.969,-.042,-.738,-1.193,2.097,-1.324,2.21,-.163,.257,.266,2.64,-.626,1.605,.513,.192,-.063,-.255,.928,-.272,-.36,-.415,-.05,-.196,.201,.96,.28,.8,.52,-.447,-.495,-.998,-.096,-.344,-1.749,-.055,-.183,-.982,-.561,.495,-.664,0,0,0],[1,-.042,-.738,-1.194,2.041,-1.314,2.134,-.177,.228,.266,2.566,-.615,1.518,.514,.192,-.061,-.255,.949,-.188,-.386,-.39,-.052,-.213,.207,.955,.28,.8,.52,-.446,-.496,-1.003,-.098,-.334,-1.76,-.082,-.101,-.991,-.561,.495,-.664,0,0,0]]),mc_death2:z_([[0,-.012,-.047,-.018,.52,.137,-.015,-.006,.721,-.148,.457,.302,-.141,.089,-.265,.476,-.477,.384,.791,-.109,-.313,.441,-.896,.427,.119,.28,.8,.52,-.266,.006,-.242,.242,.042,-.171,.963,.052,-.264,-.62,-.442,-.648,0,0,0],[.033,-.009,-.058,-.006,.499,.108,-.006,.008,.703,-.141,.454,.289,-.126,.119,-.299,.448,-.489,.383,.784,-.167,-.364,.379,-.921,.389,.01,.28,.8,.52,-.27,-.009,-.242,.257,.039,-.154,.915,-.034,-.402,-.62,-.274,-.735,0,0,0],[.067,-.006,-.071,.008,.455,.075,.008,.019,.683,-.13,.434,.328,-.097,.152,-.346,.402,-.497,.347,.795,-.205,-.42,.292,-.929,.369,-.031,.28,.8,.52,-.274,-.026,-.242,.256,.016,-.038,.818,-.103,-.566,-.62,-.274,-.735,0,0,0],[.1,-.001,-.091,.025,.403,.034,.018,.023,.663,-.113,.421,.343,-.061,.181,-.389,.347,-.492,.359,.793,-.207,-.467,.208,-.937,.346,.055,.28,.8,.52,-.28,-.046,-.246,.248,-.002,.141,.676,-.152,-.721,-.821,.178,-.543,0,0,0],[.133,.004,-.117,.042,.342,-.015,.022,.019,.648,-.092,.415,.329,-.026,.195,-.423,.295,-.503,.372,.78,-.185,-.491,.169,-.951,.293,.099,.28,.8,.52,-.286,-.067,-.244,.241,-.019,.492,.537,-.17,-.826,-.818,.159,-.553,0,0,0],[.167,.009,-.147,.06,.272,-.07,.017,.006,.634,-.067,.416,.308,.004,.204,-.448,.248,-.535,.363,.763,-.16,-.499,.173,-.96,.258,.105,.28,.8,.52,-.292,-.09,-.236,.235,-.037,1.201,.45,-.146,-.881,-.818,.159,-.553,0,0,0],[.2,.015,-.184,.079,.211,-.123,.003,-.005,.615,-.039,.428,.327,.002,.206,-.463,.218,-.571,.368,.734,-.157,-.492,.193,-.951,.287,.117,.28,.8,.52,-.295,-.113,-.361,.225,-.039,1.796,.428,-.112,-.897,-.818,.159,-.553,0,0,0],[.233,.021,-.224,.099,.161,-.174,-.014,-.013,.588,-.018,.443,.366,-.022,.204,-.474,.194,-.606,.384,.696,-.169,-.48,.214,-.931,.342,.127,.28,.8,.52,-.289,-.138,-.361,.216,-.031,1.935,.419,-.083,-.904,-.818,.159,-.553,0,0,0],[.267,.027,-.317,.132,.183,-.198,-.033,-.021,.481,.026,.404,.43,-.128,.203,-.475,.193,-.718,.379,.583,-.187,-.494,.158,-.935,.343,.089,.28,.8,.52,-.28,-.178,-2.559,.2,-.051,1.854,.474,-.053,-.879,-.818,.159,-.553,0,0,0],[.3,.029,-.495,.192,.292,-.174,-.044,-.033,.324,.171,.231,.217,-.042,.228,-.464,.194,-.785,.169,.596,-.132,-.524,.111,-.977,.211,.045,.28,.8,.52,-.283,-.234,-3.274,.181,-.084,1.932,.502,-.013,-.865,-.818,.159,-.553,0,0,0],[.333,.017,-.471,.203,.407,-.118,-.024,-.05,.328,.161,.392,-.119,.207,.199,-.459,.231,-.6,.02,.8,-.089,-.509,.194,-.931,.207,.299,.28,.8,.52,-.339,-.302,2.667,.177,-.128,1.78,.497,-.091,-.863,-.818,.159,-.553,0,0,0],[.367,.011,-.484,.212,.489,-.103,-.025,-.027,.373,.137,.522,-.128,.175,.203,-.433,.275,-.609,.053,.791,-.086,-.495,.227,-.854,.257,.453,.28,.8,.52,-.333,-.323,2.666,.181,-.142,1.774,.368,-.235,-.899,-.818,.159,-.553,0,0,0],[.4,.009,-.47,.216,.476,-.105,-.059,-.039,.388,.121,.498,.14,.042,.229,-.442,.237,-.607,.086,.79,-.102,-.486,.241,-.805,.307,.508,.28,.8,.52,-.328,-.329,2.667,.184,-.146,1.775,.446,-.115,-.888,-.818,.159,-.553,0,0,0],[.433,.009,-.46,.221,.435,-.101,-.085,-.061,.396,.103,.44,.404,-.06,.234,-.461,.191,-.542,.047,.839,-.135,-.479,.238,-.786,.356,.506,.28,.8,.52,-.331,-.336,2.678,.183,-.152,1.777,.431,-.052,-.901,-.818,.159,-.553,0,0,0],[.467,.012,-.456,.226,.407,-.061,-.087,-.061,.366,.072,.384,.453,-.125,.215,-.48,.167,-.47,.071,.88,-.176,-.479,.209,-.787,.387,.481,.28,.8,.52,-.339,-.345,2.687,.18,-.16,1.787,.369,-.064,-.927,-.818,.159,-.553,0,0,0],[.5,.018,-.456,.233,.407,-.018,-.086,-.074,.354,.042,.319,.332,-.195,.197,-.489,.163,-.441,.131,.888,-.211,-.486,.153,-.794,.39,.465,.28,.8,.52,-.343,-.354,2.691,.174,-.167,1.802,.419,-.043,-.907,-.818,.159,-.553,0,0,0],[.533,.024,-.457,.24,.399,.034,-.079,-.074,.346,.014,.245,.251,-.27,.178,-.489,.182,-.429,.158,.889,-.218,-.505,.042,-.837,.323,.442,.28,.8,.52,-.351,-.364,2.702,.167,-.173,1.818,.475,-.052,-.878,-.818,.159,-.553,0,0,0],[.567,.03,-.461,.247,.368,.095,-.054,-.098,.339,-.014,.186,.226,-.288,.164,-.486,.203,-.397,.22,.891,-.215,-.505,.06,-.828,.334,.45,.28,.8,.52,-.361,-.376,2.732,.161,-.179,1.834,.502,-.074,-.862,-.818,.159,-.553,0,0,0],[.6,.038,-.468,.256,.317,.158,-.032,-.127,.333,-.032,.13,.263,-.248,.162,-.479,.219,-.351,.257,.9,-.227,-.467,.187,-.81,.462,.362,.28,.8,.52,-.368,-.386,2.783,.154,-.187,1.851,.594,-.046,-.803,-.818,.159,-.553,0,0,0],[.633,.051,-.514,.281,.193,.368,.004,-.08,.308,-.062,.06,.259,-.248,.223,-.465,.195,-.109,.385,.916,-.234,-.396,.304,-.777,.585,.232,.28,.8,.52,-.319,-.423,2.669,.204,-.241,1.833,.447,-.052,-.893,-.818,.159,-.553,0,0,0],[.667,.063,-.56,.306,.039,.58,.079,-.035,.282,-.09,-.042,.254,-.229,.28,-.446,.163,.113,.531,.84,-.227,-.312,.394,-.748,.657,.092,.28,.8,.52,-.29,-.443,2.654,.23,-.289,1.946,.288,-.079,-.955,-.818,.159,-.553,0,0,0],[.7,.076,-.606,.331,-.169,.78,.214,.01,.256,-.118,-.192,.244,-.179,.332,-.422,.126,.279,.68,.678,-.207,-.222,.461,-.732,.68,-.041,.28,.8,.52,-.282,-.449,2.761,.23,-.33,2.187,.125,-.124,-.984,-.818,.159,-.553,0,0,0],[.733,.089,-.652,.356,-.465,.946,.445,.055,.228,-.144,-.422,.216,-.082,.376,-.395,.083,.361,.812,.458,-.199,-.109,.503,-.734,.637,-.236,.28,.8,.52,-.288,-.44,2.964,.211,-.359,2.475,-.029,-.184,-.982,-.392,-.814,-.43,0,0,0],[.767,.101,-.698,.382,-.871,1.045,.792,.098,.199,-.169,-.755,.151,.07,.413,-.364,.035,.35,.911,.217,-.238,.055,.494,-.729,.436,-.528,.28,.8,.52,-.301,-.421,-3.094,.187,-.365,2.736,-.166,-.256,-.952,-.316,-.946,-.069,0,0,0],[.8,.11,-.735,.417,-1.472,1.085,1.458,.029,.126,-.226,-1.557,.4,.388,.424,-.297,-.191,.326,.939,-.109,-.24,.108,.484,-.774,.333,-.539,.28,.8,.52,-.28,-.381,-3.207,.279,-.346,2.509,-.385,-.122,-.915,-.461,-.886,-.048,0,0,0],[.833,.112,-.736,.435,-1.725,1.09,1.728,.007,.084,-.257,-1.834,.485,.511,.43,-.256,-.232,.263,.942,-.208,-.3,.173,.43,-.698,.331,-.635,.28,.8,.52,-.303,-.345,-3.23,.311,-.3,2.442,-.365,-.007,-.931,-.568,-.82,-.074,0,0,0],[.867,.11,-.737,.446,-1.837,1.138,1.834,.01,.053,-.275,-1.875,.533,.5,.46,-.236,-.192,.27,.943,-.192,-.372,.174,.368,-.648,.16,-.745,.28,.8,.52,-.36,-.311,-3.159,.311,-.252,2.452,-.22,.122,-.968,-.459,-.887,-.048,0,0,0],[.9,.106,-.736,.442,-1.845,1.22,1.835,.048,.059,-.263,-1.892,.671,.544,.489,-.229,-.113,.276,.946,-.169,-.446,.174,.275,-.516,-.037,-.856,.28,.8,.52,-.424,-.286,-2.935,.308,-.294,2.378,-.055,.18,-.982,-.278,-.947,.162,0,0,0],[.933,.105,-.736,.432,-1.866,1.288,1.842,.083,.061,-.241,-2.029,.714,.672,.503,-.225,-.021,.275,.948,-.162,-.473,.195,.207,-.449,-.127,-.885,.28,.8,.52,-.454,-.283,-2.924,.297,-.361,2.37,-.055,.18,-.982,-.309,-.933,.182,0,0,0],[.967,.103,-.736,.427,-1.863,1.31,1.831,.082,.062,-.22,-2.086,.718,.739,.501,-.23,-.006,.267,.949,-.169,-.475,.197,.196,-.437,-.083,-.896,.28,.8,.52,-.441,-.3,-2.845,.305,-.367,2.358,-.055,.18,-.982,-.36,-.931,.066,0,0,0],[1,.104,-.736,.429,-1.843,1.296,1.814,.093,.074,-.218,-2.105,.73,.767,.498,-.236,-.011,.255,.951,-.174,-.482,.19,.19,-.42,-.13,-.898,.28,.8,.52,-.407,-.318,-3.032,.316,-.364,2.367,-.055,.18,-.982,-.317,-.937,.143,0,0,0]]),mc_roar:z_([[.1,-.002,-.142,-.006,.915,.115,.041,-.131,.172,-.065,.373,.039,.007,.153,-.171,.502,-.768,.635,-.083,-.193,-.064,.449,-.84,.448,-.305,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.623,-.569,-.537,-.421,-.812,-.406,0,0,0],[.138,-.012,-.15,-.016,.908,.117,.042,-.164,.2,-.067,.371,.026,.038,.013,0,.551,-.687,.577,-.442,-.087,.059,.445,-.814,.532,-.234,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.827,-.553,-.106,-.619,-.783,-.069,0,0,0],[.175,-.021,-.165,-.024,.925,.17,.036,-.155,.176,-.063,.312,.019,-.002,-.022,.17,.482,-.643,.366,-.673,-.083,.194,.289,-.716,.547,-.434,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.924,-.351,.151,-.755,-.624,.204,0,0,0],[.213,-.023,-.178,-.024,1.001,.193,.033,-.161,.159,-.05,.385,.22,.029,-.006,.273,.408,-.633,.168,-.756,-.115,.23,.192,-.622,.479,-.62,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.981,-.156,.117,-.818,-.55,.167,0,0,0],[.25,-.014,-.186,-.019,1.068,.152,.037,-.144,.142,-.042,.526,.4,.06,.08,.231,.393,-.651,.241,-.72,-.131,.202,.185,-.519,.493,-.698,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.961,-.276,-.034,-.813,-.58,.061,0,0,0],[.288,.027,-.156,-.005,1.078,-.032,.031,-.128,.16,-.015,.64,.585,-.028,.26,-.04,.485,-.749,.586,-.307,-.216,.008,.379,-.562,.6,-.57,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.646,-.557,-.522,-.435,-.844,-.314,0,0,0],[.325,.074,-.106,.003,1.066,-.154,.013,-.045,.048,.017,.83,-.052,-.097,.332,-.392,.2,-.285,.719,.634,-.385,-.307,.248,-.636,.299,-.711,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.109,-.256,-.96,.255,-.723,-.642,0,0,0],[.363,.097,-.091,.004,1.076,-.146,.015,-.008,-.054,.018,.898,-.672,-.024,.272,-.475,-.066,.406,.302,.862,-.382,-.398,-.007,-.314,.283,-.906,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.084,.064,-.994,.664,-.615,-.426,0,0,0],[.4,.104,-.09,.006,1.072,-.12,.009,.014,-.121,.026,.859,-.737,.016,.171,-.459,-.254,.801,.213,.559,-.362,-.416,-.007,-.308,.278,-.91,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.228,.278,-.933,.716,-.601,-.355,0,0,0],[.43,.108,-.091,.007,1.064,-.093,.004,.03,-.173,.038,.916,-.658,.046,.18,-.458,-.249,.859,.351,.374,-.353,-.424,.002,-.321,.29,-.902,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.356,.202,-.913,.743,-.597,-.301,0,0,0],[.46,.109,-.092,.008,1.062,-.077,.001,.041,-.212,.049,.926,-.683,.051,.223,-.452,-.225,.832,.469,.295,-.353,-.419,.064,-.37,.252,-.894,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.412,.11,-.905,.729,-.624,-.282,0,0,0],[.49,.107,-.093,.008,1.069,-.078,.002,.044,-.219,.053,.957,-.659,.06,.244,-.451,-.203,.813,.527,.247,-.366,-.401,.098,-.383,.228,-.895,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.406,.069,-.911,.693,-.664,-.28,0,0,0],[.52,.104,-.094,.008,1.075,-.079,.002,.042,-.227,.054,.99,-.638,.059,.259,-.453,-.181,.795,.562,.228,-.379,-.386,.107,-.367,.215,-.905,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.403,.031,-.915,.673,-.693,-.258,0,0,0],[.55,.103,-.095,.007,1.081,-.081,.001,.039,-.231,.052,1.017,-.626,.059,.262,-.455,-.169,.788,.576,.218,-.387,-.378,.108,-.358,.218,-.908,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.404,.01,-.915,.662,-.709,-.244,0,0,0],[.58,.101,-.095,.006,1.087,-.082,.001,.035,-.23,.048,1.039,-.621,.063,.256,-.458,-.169,.793,.568,.22,-.389,-.378,.102,-.357,.238,-.903,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.411,.009,-.911,.662,-.711,-.236,0,0,0],[.61,.1,-.095,.005,1.091,-.083,.001,.032,-.231,.043,1.049,-.619,.064,.25,-.461,-.171,.796,.565,.217,-.391,-.377,.096,-.354,.257,-.899,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.42,.009,-.908,.663,-.713,-.229,0,0,0],[.64,.098,-.095,.005,1.096,-.084,0,.034,-.236,.038,1.051,-.618,.06,.247,-.462,-.174,.798,.564,.211,-.394,-.377,.087,-.347,.275,-.897,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.429,.009,-.903,.665,-.713,-.222,0,0,0],[.67,.097,-.094,.004,1.101,-.085,0,.036,-.24,.034,1.053,-.617,.054,.243,-.462,-.177,.8,.564,.205,-.396,-.376,.078,-.341,.291,-.894,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.438,.01,-.899,.666,-.714,-.216,0,0,0],[.7,.096,-.093,.006,1.104,-.084,-.001,.04,-.245,.037,1.065,-.614,.055,.242,-.464,-.176,.796,.566,.215,-.397,-.377,.067,-.332,.307,-.892,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.438,.007,-.899,.67,-.712,-.208,0,0,0],[.73,.095,-.092,.007,1.106,-.083,-.002,.042,-.249,.037,1.066,-.604,.056,.24,-.465,-.176,.793,.564,.232,-.398,-.379,.054,-.325,.325,-.888,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.441,.008,-.898,.674,-.709,-.207,0,0,0],[.76,.095,-.091,.007,1.106,-.082,-.002,.044,-.253,.035,1.055,-.585,.055,.236,-.465,-.179,.79,.558,.256,-.398,-.38,.039,-.317,.345,-.883,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.444,.012,-.896,.677,-.704,-.215,0,0,0],[.79,.095,-.09,.008,1.106,-.081,-.003,.047,-.257,.035,1.045,-.568,.055,.233,-.465,-.182,.785,.552,.28,-.398,-.382,.023,-.311,.364,-.878,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.448,.015,-.894,.681,-.698,-.223,0,0,0],[.82,.095,-.088,.008,1.107,-.077,-.002,.048,-.262,.032,1.015,-.539,.054,.233,-.466,-.182,.768,.558,.316,-.396,-.384,.008,-.299,.369,-.88,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.459,.007,-.888,.685,-.69,-.236,0,0,0],[.85,.095,-.087,.008,1.108,-.072,-.001,.049,-.269,.029,.969,-.502,.054,.236,-.466,-.177,.735,.574,.361,-.394,-.386,-.006,-.283,.36,-.889,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.476,-.011,-.88,.689,-.679,-.255,0,0,0]],0,void 0),mc_walkF:z_([[0,0,-.096,0,-.096,.012,.02,.421,.366,-.038,.016,.04,-.047,.234,-.248,.267,-.308,.937,.167,.001,-.039,.518,-.846,.423,.324,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.283,-.467,-.838,-.773,-.614,-.157,0,0,0],[.061,0,-.084,0,-.084,-.013,.015,.372,.397,-.051,.005,.047,-.057,.222,-.249,.286,-.292,.945,.146,.015,-.043,.525,-.851,.401,.339,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.29,-.493,-.82,-.757,-.639,-.136,0,0,0],[.121,0,-.061,0,-.047,-.024,.018,.312,.412,-.063,-.006,.062,-.063,.206,-.254,.313,-.284,.949,.134,.013,-.055,.534,-.879,.36,.313,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.321,-.508,-.799,-.719,-.677,-.158,0,0,0],[.182,0,-.039,0,-.002,-.02,.026,.254,.401,-.069,-.021,.067,-.059,.189,-.255,.341,-.276,.954,.118,-.011,-.078,.539,-.92,.298,.254,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.363,-.519,-.774,-.665,-.711,-.228,0,0,0],[.242,0,-.031,0,.036,-.015,.038,.225,.381,-.069,-.021,.057,-.053,.186,-.246,.349,-.295,.947,.129,-.044,-.112,.536,-.945,.268,.188,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.385,-.525,-.759,-.627,-.707,-.326,0,0,0],[.303,0,-.037,0,.083,-.008,.041,.195,.361,-.065,-.023,.05,-.052,.188,-.235,.358,-.323,.938,.127,-.073,-.141,.528,-.956,.261,.133,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.412,-.525,-.744,-.606,-.684,-.406,0,0,0],[.364,0,-.053,0,.133,-.001,.036,.171,.351,-.052,-.023,.05,-.055,.193,-.225,.363,-.352,.93,.103,-.094,-.156,.521,-.957,.272,.099,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.442,-.515,-.734,-.603,-.658,-.451,0,0,0],[.424,0,-.068,0,.159,-.001,.031,.168,.35,-.045,-.015,.053,-.056,.205,-.221,.356,-.365,.926,.094,-.097,-.156,.52,-.951,.29,.107,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.451,-.49,-.746,-.62,-.639,-.455,0,0,0],[.485,0,-.081,0,.167,-.009,.03,.179,.355,-.045,-.003,.057,-.052,.224,-.222,.337,-.369,.923,.109,-.09,-.149,.52,-.941,.309,.139,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.443,-.456,-.772,-.645,-.625,-.439,0,0,0],[.545,0,-.076,0,.161,-.022,.015,.206,.376,-.053,.005,.055,-.065,.234,-.233,.311,-.344,.925,.16,-.092,-.133,.511,-.93,.331,.158,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.405,-.431,-.806,-.671,-.604,-.429,0,0,0],[.606,0,-.063,0,.14,-.02,.008,.25,.39,-.06,.012,.057,-.077,.233,-.253,.29,-.324,.925,.198,-.09,-.11,.504,-.92,.352,.172,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.418,-.835,-.694,-.598,-.402,0,0,0],[.667,0,-.044,0,.106,-.003,.005,.3,.394,-.054,.015,.065,-.079,.231,-.274,.27,-.316,.917,.243,-.081,-.087,.501,-.908,.374,.19,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.315,-.4,-.861,-.715,-.599,-.36,0,0,0],[.727,0,-.033,0,.066,.016,.005,.337,.389,-.039,.014,.062,-.071,.234,-.282,.254,-.322,.906,.275,-.075,-.072,.501,-.901,.385,.199,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.285,-.389,-.876,-.726,-.602,-.333,0,0,0],[.788,0,-.037,0,.024,.023,.013,.371,.384,-.042,.019,.051,-.061,.238,-.283,.247,-.323,.905,.278,-.066,-.063,.506,-.894,.396,.211,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.266,-.393,-.88,-.738,-.601,-.306,0,0,0],[.848,0,-.05,0,-.017,.02,.025,.402,.378,-.057,.028,.035,-.053,.239,-.281,.245,-.318,.91,.265,-.052,-.055,.514,-.882,.41,.232,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.254,-.406,-.878,-.755,-.597,-.27,0,0,0],[.909,0,-.075,0,-.055,.017,.036,.424,.363,-.06,.029,.031,-.047,.238,-.268,.253,-.32,.921,.223,-.032,-.048,.519,-.867,.42,.267,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.265,-.431,-.862,-.767,-.6,-.226,0,0,0],[.97,0,-.094,0,-.084,.017,.028,.429,.355,-.042,.023,.038,-.044,.237,-.253,.262,-.319,.93,.183,-.01,-.043,.518,-.852,.427,.304,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.282,-.452,-.846,-.774,-.607,-.182,0,0,0],[1,0,-.096,0,-.096,.012,.02,.421,.366,-.038,.016,.04,-.047,.234,-.248,.267,-.308,.937,.167,.001,-.039,.518,-.846,.423,.324,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.283,-.467,-.838,-.773,-.614,-.157,0,0,0]]),mc_walkB:z_([[0,0,-.08,0,.207,.025,.064,.093,.327,-.079,-.009,.042,-.041,.179,-.257,.336,-.303,.944,.13,-.053,-.075,.538,-.946,.289,.147,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.511,-.781,-.626,-.73,-.274,0,0,0],[.053,0,-.072,0,.173,.008,.074,.118,.335,-.095,-.011,.047,-.055,.18,-.254,.344,-.293,.947,.13,-.041,-.082,.541,-.946,.274,.173,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.367,-.522,-.77,-.624,-.734,-.271,0,0,0],[.105,0,-.056,0,.085,-.005,.084,.177,.34,-.11,-.007,.044,-.046,.187,-.253,.345,-.291,.947,.133,-.017,-.09,.54,-.927,.297,.227,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.368,-.522,-.769,-.647,-.718,-.255,0,0,0],[.158,0,-.048,0,.06,-.013,.067,.193,.363,-.103,-.011,.045,-.053,.189,-.254,.345,-.285,.95,.129,-.008,-.084,.538,-.917,.308,.253,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.366,-.521,-.771,-.662,-.713,-.232,0,0,0],[.211,0,-.043,0,.035,-.018,.047,.224,.381,-.09,-.025,.065,-.055,.188,-.255,.343,-.28,.952,.125,-.011,-.079,.537,-.918,.308,.251,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.365,-.52,-.772,-.663,-.713,-.228,0,0,0],[.263,0,-.039,0,-.002,-.02,.026,.254,.401,-.069,-.021,.067,-.059,.189,-.255,.341,-.276,.954,.118,-.011,-.078,.539,-.92,.298,.254,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.364,-.519,-.774,-.665,-.711,-.228,0,0,0],[.316,0,-.042,0,-.046,-.005,.021,.293,.393,-.055,-.01,.071,-.055,.193,-.26,.342,-.263,.959,.109,-.011,-.08,.538,-.921,.296,.255,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.517,-.777,-.663,-.712,-.232,0,0,0],[.368,0,-.05,0,-.086,.02,.02,.33,.377,-.039,-.01,.071,-.063,.194,-.264,.343,-.251,.963,.099,-.013,-.084,.538,-.926,.283,.249,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.355,-.514,-.781,-.653,-.718,-.24,0,0,0],[.421,0,-.061,0,-.134,.041,.02,.37,.374,-.036,-.008,.068,-.062,.195,-.267,.345,-.242,.966,.096,-.004,-.084,.542,-.923,.278,.265,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.354,-.515,-.781,-.655,-.72,-.229,0,0,0],[.474,0,-.07,0,-.174,.053,.023,.392,.377,-.046,.003,.058,-.041,.199,-.272,.346,-.231,.968,.098,.01,-.082,.545,-.91,.291,.295,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.35,-.513,-.784,-.673,-.711,-.203,0,0,0],[.526,0,-.072,0,-.159,.054,.027,.371,.384,-.051,.007,.022,-.048,.201,-.275,.348,-.223,.97,.098,.025,-.078,.546,-.896,.306,.322,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.349,-.515,-.783,-.686,-.706,-.176,0,0,0],[.579,0,-.066,0,-.099,.06,.031,.327,.397,-.048,.006,.014,-.043,.197,-.274,.348,-.221,.97,.097,.017,-.078,.544,-.902,.299,.31,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.35,-.516,-.782,-.678,-.71,-.189,0,0,0],[.632,0,-.052,0,-.049,.077,.031,.297,.401,-.041,-.001,.022,-.043,.194,-.268,.342,-.228,.969,.095,-.006,-.087,.542,-.922,.276,.272,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.353,-.514,-.782,-.663,-.711,-.235,0,0,0],[.684,0,-.039,0,-.009,.091,.033,.278,.389,-.036,-.007,.036,-.034,.189,-.261,.34,-.241,.966,.098,-.027,-.094,.538,-.937,.263,.228,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.358,-.517,-.778,-.644,-.714,-.276,0,0,0],[.737,0,-.044,0,.034,.089,.036,.237,.366,-.033,-.006,.037,-.022,.186,-.255,.34,-.258,.961,.102,-.039,-.087,.535,-.94,.274,.202,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.362,-.521,-.773,-.643,-.712,-.281,0,0,0],[.789,0,-.05,0,.077,.087,.038,.198,.344,-.031,-.005,.04,-.013,.183,-.249,.341,-.275,.956,.107,-.051,-.081,.532,-.943,.285,.174,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.368,-.524,-.769,-.642,-.711,-.288,0,0,0],[.842,0,-.056,0,.12,.086,.041,.159,.322,-.03,-.004,.043,-.003,.18,-.243,.341,-.292,.95,.112,-.063,-.075,.529,-.944,.295,.147,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.373,-.527,-.764,-.64,-.71,-.294,0,0,0],[.895,0,-.07,0,.167,.067,.05,.123,.316,-.045,-.006,.032,-.009,.177,-.243,.343,-.299,.947,.118,-.066,-.074,.531,-.945,.298,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.375,-.529,-.761,-.637,-.713,-.293,0,0,0],[.947,0,-.079,0,.202,.045,.055,.096,.319,-.062,-.007,.035,-.025,.178,-.249,.341,-.301,.945,.125,-.062,-.075,.533,-.946,.294,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.369,-.523,-.768,-.629,-.722,-.288,0,0,0],[1,0,-.08,0,.207,.025,.064,.093,.327,-.079,-.009,.042,-.041,.179,-.257,.336,-.303,.944,.13,-.053,-.075,.538,-.946,.289,.147,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.511,-.781,-.626,-.73,-.274,0,0,0]]),mc_walkR:z_([[0,0,-.184,0,1.097,.053,.079,.098,.365,-.164,.062,.2,-.225,.265,-.25,.268,-.418,.903,.097,-.086,-.12,.519,-.981,.135,.138,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.087,-.681,-.727,-.597,-.696,-.398,0,0,0],[.059,0,-.162,0,1.112,.068,.104,.091,.394,-.192,.063,.208,-.236,.272,-.257,.274,-.405,.908,.109,-.089,-.135,.519,-.988,.091,.124,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.084,-.677,-.731,-.573,-.703,-.422,0,0,0],[.118,0,-.137,0,1.151,.085,.112,.049,.409,-.205,.071,.209,-.239,.274,-.254,.283,-.41,.908,.088,-.09,-.151,.523,-.992,.064,.105,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.069,-.685,-.725,-.556,-.704,-.442,0,0,0],[.176,0,-.116,0,1.173,.086,.113,.024,.43,-.21,.078,.209,-.251,.274,-.243,.293,-.43,.901,.052,-.088,-.166,.519,-.996,.043,.083,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.048,-.701,-.712,-.541,-.703,-.462,0,0,0],[.235,0,-.111,0,1.196,.082,.112,-.007,.441,-.203,.082,.213,-.253,.272,-.229,.3,-.461,.887,.021,-.09,-.175,.516,-.997,.04,.063,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.024,-.718,-.696,-.531,-.701,-.476,0,0,0],[.294,0,-.121,0,1.232,.083,.108,-.047,.448,-.185,.078,.219,-.257,.274,-.21,.313,-.497,.867,-.022,-.095,-.168,.517,-.996,.066,.059,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.008,-.743,-.669,-.537,-.701,-.469,0,0,0],[.353,0,-.136,0,1.285,.089,.096,-.099,.451,-.153,.065,.228,-.263,.279,-.198,.322,-.525,.849,-.055,-.1,-.156,.52,-.992,.107,.065,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.03,-.759,-.651,-.556,-.695,-.456,0,0,0],[.412,0,-.15,0,1.329,.086,.072,-.148,.453,-.113,.05,.238,-.259,.286,-.202,.321,-.537,.841,-.066,-.102,-.145,.522,-.984,.159,.083,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.031,-.751,-.66,-.589,-.676,-.443,0,0,0],[.471,0,-.152,0,1.298,.064,.063,-.119,.467,-.106,.054,.237,-.25,.292,-.228,.295,-.529,.848,-.031,-.099,-.13,.527,-.971,.213,.11,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.011,-.709,-.705,-.638,-.646,-.419,0,0,0],[.529,0,-.15,0,1.28,.052,.03,-.093,.474,-.084,.05,.235,-.244,.289,-.236,.283,-.5,.866,-.018,-.095,-.109,.531,-.957,.257,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.022,-.69,-.724,-.685,-.618,-.386,0,0,0],[.588,0,-.144,0,1.268,.062,.009,-.057,.461,-.072,.058,.232,-.255,.285,-.24,.275,-.468,.884,.006,-.089,-.082,.538,-.948,.282,.146,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.038,-.684,-.728,-.711,-.615,-.341,0,0,0],[.647,0,-.132,0,1.244,.078,-.01,-.021,.416,-.049,.067,.238,-.235,.28,-.244,.268,-.439,.897,.046,-.079,-.074,.539,-.947,.278,.164,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.057,-.681,-.73,-.71,-.63,-.315,0,0,0],[.706,0,-.127,0,1.211,.091,-.011,.012,.361,-.053,.068,.223,-.219,.277,-.255,.25,-.428,.897,.113,-.069,-.072,.537,-.94,.294,.173,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.096,-.661,-.744,-.703,-.644,-.3,0,0,0],[.765,0,-.131,0,1.167,.096,-.002,.046,.324,-.066,.068,.209,-.206,.272,-.259,.239,-.421,.894,.15,-.06,-.071,.539,-.937,.3,.18,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.121,-.651,-.749,-.696,-.659,-.286,0,0,0],[.824,0,-.148,0,1.11,.089,.021,.082,.312,-.094,.069,.196,-.201,.266,-.255,.241,-.427,.893,.142,-.053,-.075,.543,-.94,.287,.187,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.119,-.659,-.743,-.687,-.671,-.28,0,0,0],[.882,0,-.175,0,1.077,.072,.035,.096,.317,-.105,.068,.194,-.2,.262,-.248,.252,-.432,.895,.107,-.063,-.083,.538,-.954,.241,.18,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.102,-.675,-.731,-.668,-.677,-.308,0,0,0],[.941,0,-.191,0,1.064,.046,.036,.095,.342,-.104,.044,.204,-.2,.257,-.242,.263,-.434,.897,.079,-.083,-.104,.521,-.972,.183,.146,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.088,-.688,-.72,-.622,-.689,-.372,0,0,0],[1,0,-.184,0,1.097,.053,.079,.098,.365,-.164,.062,.2,-.225,.265,-.25,.268,-.418,.903,.097,-.086,-.12,.519,-.981,.135,.138,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.087,-.681,-.727,-.597,-.696,-.398,0,0,0]]),mc_walkL:z_([[0,0,-.203,0,1.435,.019,.013,-.088,.444,-.101,.035,.301,-.366,.231,-.193,.321,-.422,.907,.019,-.113,-.079,.499,-.981,.161,.105,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.065,-.74,-.67,-.618,-.692,-.374,0,0,0],[.051,0,-.191,0,1.402,.039,.036,-.057,.433,-.123,.041,.308,-.372,.23,-.201,.324,-.433,.901,.023,-.114,-.094,.495,-.985,.144,.092,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.06,-.733,-.678,-.591,-.702,-.397,0,0,0],[.103,0,-.174,0,1.357,.059,.059,-.03,.424,-.142,.042,.31,-.374,.234,-.209,.32,-.448,.893,.036,-.112,-.11,.494,-.987,.134,.085,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.047,-.721,-.691,-.57,-.707,-.418,0,0,0],[.154,0,-.155,0,1.316,.065,.067,-.01,.412,-.156,.048,.294,-.381,.238,-.216,.311,-.457,.888,.05,-.11,-.119,.494,-.989,.126,.083,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.031,-.71,-.703,-.555,-.712,-.43,0,0,0],[.205,0,-.144,0,1.286,.079,.07,-.004,.394,-.153,.052,.283,-.387,.238,-.221,.303,-.456,.888,.068,-.111,-.109,.497,-.989,.123,.082,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.02,-.7,-.714,-.557,-.719,-.415,0,0,0],[.256,0,-.147,0,1.251,.068,.064,.01,.393,-.142,.055,.289,-.366,.239,-.223,.3,-.458,.887,.065,-.109,-.104,.5,-.987,.134,.09,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.015,-.698,-.716,-.57,-.715,-.406,0,0,0],[.308,0,-.157,0,1.214,.059,.058,.03,.383,-.13,.054,.288,-.335,.24,-.222,.299,-.458,.887,.057,-.109,-.099,.501,-.985,.147,.095,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.012,-.7,-.714,-.583,-.708,-.399,0,0,0],[.359,0,-.176,0,1.173,.051,.05,.048,.369,-.115,.043,.28,-.288,.243,-.22,.297,-.462,.886,.046,-.11,-.096,.502,-.982,.164,.098,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.007,-.707,-.708,-.597,-.698,-.396,0,0,0],[.41,0,-.195,0,1.123,.039,.037,.071,.36,-.099,.032,.266,-.239,.247,-.219,.29,-.457,.889,.045,-.106,-.097,.507,-.979,.174,.109,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.007,-.707,-.707,-.611,-.687,-.392,0,0,0],[.462,0,-.197,0,1.072,.043,.036,.097,.341,-.102,.034,.22,-.213,.254,-.232,.271,-.44,.896,.067,-.092,-.105,.515,-.975,.177,.134,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.049,-.69,-.722,-.618,-.685,-.385,0,0,0],[.513,0,-.186,0,1.077,.065,.025,.096,.329,-.095,.042,.203,-.216,.258,-.249,.253,-.431,.897,.098,-.077,-.105,.524,-.973,.169,.159,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.11,-.676,-.729,-.62,-.695,-.364,0,0,0],[.564,0,-.166,0,1.135,.105,.002,.063,.313,-.081,.084,.216,-.272,.258,-.259,.236,-.406,.906,.119,-.067,-.11,.526,-.967,.189,.171,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.15,-.656,-.739,-.622,-.696,-.359,0,0,0],[.615,0,-.154,0,1.181,.124,-.022,.046,.316,-.072,.098,.217,-.322,.253,-.26,.234,-.399,.908,.127,-.077,-.107,.522,-.958,.239,.156,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.151,-.651,-.744,-.641,-.672,-.37,0,0,0],[.667,0,-.151,0,1.213,.112,-.04,.033,.337,-.067,.093,.233,-.351,.248,-.255,.235,-.382,.916,.124,-.085,-.092,.521,-.959,.24,.153,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.147,-.654,-.742,-.659,-.662,-.358,0,0,0],[.718,0,-.152,0,1.269,.096,-.052,.002,.358,-.076,.075,.224,-.376,.245,-.246,.24,-.38,.917,.119,-.09,-.079,.514,-.959,.24,.148,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.123,-.658,-.743,-.663,-.663,-.347,0,0,0],[.769,0,-.156,0,1.319,.081,-.061,-.03,.38,-.067,.064,.23,-.39,.244,-.231,.248,-.378,.92,.107,-.094,-.072,.514,-.962,.232,.14,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.093,-.676,-.731,-.666,-.663,-.342,0,0,0],[.821,0,-.167,0,1.354,.059,-.056,-.041,.403,-.076,.049,.238,-.385,.243,-.217,.259,-.388,.917,.093,-.099,-.063,.512,-.964,.229,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.062,-.697,-.714,-.671,-.661,-.335,0,0,0],[.872,0,-.186,0,1.39,.034,-.043,-.057,.43,-.084,.042,.25,-.386,.243,-.198,.271,-.397,.915,.067,-.102,-.053,.509,-.965,.223,.137,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.013,-.718,-.696,-.675,-.661,-.326,0,0,0],[.923,0,-.203,0,1.432,.006,-.024,-.086,.451,-.083,.049,.275,-.361,.24,-.189,.29,-.407,.912,.043,-.107,-.061,.505,-.971,.201,.131,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.03,-.731,-.681,-.664,-.665,-.343,0,0,0],[.974,0,-.206,0,1.441,.011,0,-.101,.449,-.091,.031,.293,-.362,.234,-.189,.314,-.418,.908,.024,-.111,-.072,.501,-.978,.173,.116,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.06,-.739,-.671,-.635,-.683,-.361,0,0,0],[1,0,-.203,0,1.435,.019,.013,-.088,.444,-.101,.035,.301,-.366,.231,-.193,.321,-.422,.907,.019,-.113,-.079,.499,-.981,.161,.105,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.065,-.74,-.67,-.618,-.692,-.374,0,0,0]]),mc_run:z_([[0,0,-.044,0,-.141,.447,-.047,.494,.386,.037,-.013,-.085,-.072,.026,-.158,.528,-.381,.877,-.293,-.075,.081,.54,-.981,.194,.014,.28,.8,.52,-.11,0,0,.11,0,0,.534,-.762,-.365,-.591,-.807,.005,0,0,0],[.048,0,-.03,0,-.11,.466,-.046,.555,.354,.034,-.025,-.058,-.097,.007,-.177,.522,-.345,.895,-.284,-.117,.115,.491,-.96,.271,-.064,.28,.8,.52,-.11,0,0,.11,0,0,.565,-.733,-.377,-.644,-.765,0,0,0,0],[.095,0,-.028,0,-.073,.448,-.028,.574,.348,-.014,-.026,-.061,-.122,-.003,-.188,.519,-.315,.908,-.277,-.131,.114,.479,-.941,.324,-.096,.28,.8,.52,-.11,0,0,.11,0,0,.597,-.705,-.382,-.682,-.73,-.047,0,0,0],[.143,0,-.042,0,-.046,.392,-.01,.545,.375,-.066,-.026,-.082,-.158,-.012,-.184,.52,-.293,.91,-.295,-.128,.06,.533,-.927,.363,-.091,.28,.8,.52,-.11,0,0,.11,0,0,.613,-.702,-.364,-.684,-.714,-.153,0,0,0],[.19,0,-.056,0,-.018,.336,.011,.517,.405,-.117,-.027,-.102,-.193,-.022,-.181,.521,-.269,.912,-.311,-.129,.002,.536,-.912,.402,-.075,.28,.8,.52,-.11,0,0,.11,0,0,.627,-.698,-.346,-.682,-.686,-.255,0,0,0],[.238,0,-.08,0,-.006,.292,.016,.438,.451,-.111,-.014,-.117,-.199,-.031,-.165,.525,-.246,.907,-.341,-.126,-.088,.53,-.909,.416,-.038,.28,.8,.52,-.11,0,0,.11,0,0,.615,-.722,-.316,-.631,-.677,-.379,0,0,0],[.286,0,-.104,0,.011,.28,.014,.309,.497,-.064,.003,-.125,-.167,-.027,-.143,.532,-.236,.894,-.38,-.109,-.174,.512,-.932,.362,.006,.28,.8,.52,-.11,0,0,.11,0,0,.585,-.756,-.293,-.547,-.684,-.483,0,0,0],[.333,0,-.119,0,.048,.293,.014,.137,.527,-.018,.017,-.135,-.121,-.005,-.119,.539,-.25,.868,-.429,-.091,-.248,.484,-.964,.265,.013,.28,.8,.52,-.11,0,0,.11,0,0,.546,-.79,-.28,-.43,-.686,-.587,0,0,0],[.381,0,-.119,0,.112,.316,.028,-.033,.545,-.017,.029,-.145,-.088,.022,-.094,.543,-.284,.828,-.484,-.098,-.319,.439,-.979,.198,-.051,.28,.8,.52,-.11,0,0,.11,0,0,.507,-.819,-.268,-.264,-.653,-.709,0,0,0],[.429,0,-.105,0,.188,.346,.056,-.16,.571,-.059,.057,-.139,-.078,.046,-.067,.546,-.325,.778,-.537,-.129,-.389,.358,-.967,.189,-.169,.28,.8,.52,-.11,0,0,.11,0,0,.472,-.847,-.246,-.048,-.568,-.822,0,0,0],[.476,0,-.091,0,.198,.339,.087,-.367,.573,-.045,.097,-.085,.052,.134,-.056,.526,-.383,.82,-.427,-.116,-.443,.264,-.982,.157,-.102,.28,.8,.52,-.11,0,0,.11,0,0,.45,-.84,-.302,-.076,-.359,-.93,0,0,0],[.524,0,-.079,0,.182,.355,.102,-.504,.54,-.03,.12,-.027,.116,.204,-.059,.498,-.409,.858,-.31,-.123,-.461,.16,-.99,.119,-.071,.28,.8,.52,-.11,0,0,.11,0,0,.481,-.783,-.393,-.134,-.16,-.978,0,0,0],[.571,0,-.067,0,.155,.376,.082,-.573,.488,-.002,.128,.004,.146,.247,-.067,.476,-.415,.881,-.227,-.128,-.458,.091,-.995,.089,-.043,.28,.8,.52,-.11,0,0,.11,0,0,.518,-.708,-.479,-.2,-.033,-.979,0,0,0],[.619,0,-.062,0,.125,.377,.061,-.58,.463,.022,.133,.008,.165,.265,-.079,.462,-.413,.892,-.183,-.117,-.455,.1,-.998,.058,.023,.28,.8,.52,-.11,0,0,.11,0,0,.52,-.67,-.529,-.284,-.019,-.959,0,0,0],[.667,0,-.065,0,.094,.348,.054,-.532,.483,.034,.13,-.006,.171,.262,-.088,.454,-.412,.896,-.163,-.081,-.451,.192,-.992,.032,.126,.28,.8,.52,-.11,0,0,.11,0,0,.493,-.688,-.533,-.386,-.121,-.914,0,0,0],[.714,0,-.076,0,.059,.304,.063,-.424,.531,.021,.12,-.037,.156,.243,-.088,.459,-.419,.893,-.166,-.029,-.429,.318,-.973,.043,.228,.28,.8,.52,-.11,0,0,.11,0,0,.467,-.732,-.496,-.486,-.296,-.822,0,0,0],[.762,0,-.089,0,.019,.271,.081,-.258,.581,-.033,.119,-.08,.119,.211,-.084,.475,-.435,.881,-.187,.002,-.354,.423,-.954,.117,.275,.28,.8,.52,-.11,0,0,.11,0,0,.465,-.766,-.443,-.559,-.479,-.677,0,0,0],[.81,0,-.099,0,-.032,.265,.091,-.061,.59,-.1,.131,-.132,.084,.174,-.084,.494,-.451,.866,-.216,.009,-.246,.494,-.953,.194,.232,.28,.8,.52,-.11,0,0,.11,0,0,.48,-.782,-.398,-.588,-.637,-.498,0,0,0],[.857,0,-.1,0,-.087,.293,.076,.121,.549,-.125,.13,-.169,.059,.137,-.094,.512,-.458,.855,-.243,.012,-.139,.534,-.969,.184,.165,.28,.8,.52,-.11,0,0,.11,0,0,.496,-.785,-.371,-.574,-.757,-.311,0,0,0],[.905,0,-.088,0,-.132,.345,.033,.268,.487,-.086,.088,-.17,.023,.099,-.114,.53,-.447,.854,-.268,.008,-.051,.549,-.982,.13,.134,.28,.8,.52,-.11,0,0,.11,0,0,.504,-.786,-.359,-.548,-.823,-.149,0,0,0],[.952,0,-.066,0,-.152,.402,-.016,.393,.43,-.014,.027,-.136,-.029,.059,-.135,.532,-.419,.861,-.287,-.02,.02,.551,-.987,.129,.094,.28,.8,.52,-.11,0,0,.11,0,0,.514,-.78,-.357,-.549,-.835,-.042,0,0,0],[1,0,-.044,0,-.141,.447,-.047,.494,.386,.037,-.013,-.085,-.072,.026,-.158,.528,-.381,.877,-.293,-.075,.081,.54,-.981,.194,.014,.28,.8,.52,-.11,0,0,.11,0,0,.534,-.762,-.365,-.591,-.807,.005,0,0,0]])},W_={k:.8,up:.7},G_=.2,K_=1.15,q_=2,J_=.04,X=new L,Y_=new L,X_=new L,Z_=1/240,Q_={free:.2,charge:.1,attack:.07,block:.09,hit:.05,stagger:.12,down:.08,dodge:.07,kneel:.18,victory:.3,pickup:.1,winded:.12,finish:.1,bind:.09,feat:.12},$_=V.thigh+V.shin,ev=.09,tv=$_*.992,nv=new L(0,.005,.072),rv=new L(0,V.ankleUp,V.ankleBack),iv=rv.clone().sub(nv),av=.012,ov=.985,sv=.25,cv=.4,lv=.6,uv=.3,dv=new L,fv=new L,pv=new L,mv=new L,hv=new L,gv=new L,_v=new L,vv=new L,yv=new L,bv=new L,xv=new H,Sv=new H,Cv=new H,wv=new t,Tv=new Ct,Ev=[new L(0,.02,-.115),new L(0,0,0),new L(0,.012,.18)],Dv=.004,Ov=new L,kv=new L;function Av(e,t,n){let r=e.lengthSq();if(r<=n*n)return 0;let i=e.dot(t),a=i*i-r+n*n;return Math.max(0,a<0?i:i-Math.sqrt(a))}var Z=new L,jv=new L,Mv=new L,Nv=new L,Pv=new L,Fv=new L,Q=new L,Iv=new L,Lv=new t,Rv=new H,zv=new L,Bv=new L,Vv=new L,Hv=new L,Uv={on:typeof location>`u`||new URLSearchParams(location.search).get(`dusus`)!==`0`},Wv=new L,Gv=new L,Kv=new L,qv=new L,Jv=new L;function Yv(e,t,n){Q.copy(t).normalize().negate(),Iv.copy(n).negate(),Iv.addScaledVector(Q,-Iv.dot(Q)),Iv.lengthSq()<1e-8&&(Iv.set(1,0,0),Iv.addScaledVector(Q,-Iv.dot(Q))),Iv.normalize(),Fv.crossVectors(Q,Iv),e.setFromRotationMatrix(Lv.makeBasis(Fv,Q,Iv))}function Xv(e,t,n){Q.copy(t).normalize(),Fv.copy(n),Fv.addScaledVector(Q,-Fv.dot(Q)),Fv.lengthSq()<1e-8&&(Fv.set(1,0,0),Fv.addScaledVector(Q,-Fv.dot(Q))),Fv.normalize(),Iv.crossVectors(Fv,Q),e.setFromRotationMatrix(Lv.makeBasis(Fv,Q,Iv))}function Zv(e,t,n){Iv.copy(t).normalize().negate(),Q.copy(n),Q.addScaledVector(Iv,-Q.dot(Iv)),Q.lengthSq()<1e-8&&(Q.set(0,1,0),Q.addScaledVector(Iv,-Q.dot(Iv))),Q.normalize(),Fv.crossVectors(Q,Iv),e.setFromRotationMatrix(Lv.makeBasis(Fv,Q,Iv))}function Qv(e,t,n){Fv.copy(t).normalize(),Q.copy(n).negate(),Q.addScaledVector(Fv,-Q.dot(Fv)),Q.lengthSq()<1e-8&&(Q.set(0,1,0),Q.addScaledVector(Fv,-Q.dot(Fv))),Q.normalize(),Iv.crossVectors(Fv,Q),e.setFromRotationMatrix(Lv.makeBasis(Fv,Q,Iv))}function $v(e,t,n,r,i,a,o){Nv.copy(t).sub(e);let s=Nv.length()||1e-6,c=Math.min(Math.max(s,Math.abs(n-r)+.02),(n+r)*.999);Nv.multiplyScalar(1/s);let l=(n*n-r*r+c*c)/(2*c),u=Math.sqrt(Math.max(0,n*n-l*l));Pv.copy(i).addScaledVector(Nv,-i.dot(Nv)),Pv.lengthSq()<1e-8&&Pv.set(0,0,-1).addScaledVector(Nv,Nv.z),Pv.normalize(),a.copy(e).addScaledVector(Nv,l).addScaledVector(Pv,u),o.copy(e).addScaledVector(Nv,c)}var ey={chest:[.275,.25,-.1,.41],hips:[.27,.225,-.36,.12],head:[.165,V.neck+.14],shoulder:.17,thigh:.21},ty=.035,ny=.03,ry=[0,.04,.08,.12,.16,.2],iy=e=>(e?.at??0)>.2?(e?.lo??0)+.06:.1,ay=.42,oy=.55,sy=.3,cy={on:typeof location>`u`||new URLSearchParams(location.search).get(`kalkansiz`)!==`0`,k:.6,most:.16,back:6,lean:.36},ly=.1,uy=.9,dy=.12,fy=.12,py={on:typeof location>`u`||new URLSearchParams(location.search).get(`mcblok`)!==`0`,out:.45};function my(e,t,n){let r=Math.max(-1,Math.min(1,e.dot(t))),i=Math.acos(r)*n;i<1e-5||(hy.crossVectors(e,t),hy.lengthSq()<1e-10&&(hy.crossVectors(e,gy.set(0,1,0)),hy.lengthSq()<1e-10&&hy.crossVectors(e,gy.set(1,0,0))),e.applyAxisAngle(hy.normalize(),i).normalize())}var hy=new L,gy=new L;function _y(e){return e===`l3`||e===`stab`||e===`riposte`?0:e===`l2`||e===`sweepR`||e===`rollcut`||e===`sg_kilic`||e===`sg_pala2`?1:-1}function vy(e,t,n,r){if(n<=1e-4)return;let i=Math.atan2(e.x,-e.z),a=Math.atan2(t.x,-t.z)-i;a-=Math.round(a/(2*Math.PI))*2*Math.PI,r>0&&a<0&&a<-.35?a+=2*Math.PI:r<0&&a>0&&a>.35&&(a-=2*Math.PI),Math.abs(a)>1.6*Math.PI&&(a-=Math.sign(a)*2*Math.PI);let o=Math.asin(Math.max(-1,Math.min(1,e.y))),s=Math.asin(Math.max(-1,Math.min(1,t.y))),c=i+a*n,l=o+(s-o)*n,u=Math.cos(l);e.set(Math.sin(c)*u,Math.sin(l),-Math.cos(c)*u).normalize()}function yy(e,t,n,r,i,a){return by.copy(t).sub(e).normalize(),xy.set(0,1,0).applyQuaternion(n),Sy.crossVectors(by,xy),Sy.lengthSq()<1e-8&&Sy.set(0,0,1).applyQuaternion(n),Sy.normalize(),xy.crossVectors(Sy,by),a?i.set(r.dot(by),r.dot(xy),r.dot(Sy)):i.set(0,0,0).addScaledVector(by,r.x).addScaledVector(xy,r.y).addScaledVector(Sy,r.z).normalize()}var by=new L,xy=new L,Sy=new L,$={on:typeof location>`u`||new URLSearchParams(location.search).get(`kilicic`)!==`0`,pad:.015,most:1.75,wrist:.4,wristCost:1.6,letGo:10,wristGo:3,armR:.4,hitIn:.04,missIn:.004,rivMost:.8,onGuard:.05,faceFrom:-.1,faceTo:.6,faceRate:10,holdX:1.1,holdMost:.9,backSpan:.3,backRate:4,sweepU0:.85,sweepAt1:.7,coneR:.3,coneRate:14,coneU:.6,pivotR:.24,pivotPad:.03,pivotMost:1.2,pivotRate:8},Cy=[[0,`ell`,[0,-.025,-.005,.13,.165,.145]],[1,`cyl`,[-.05,.34,0,-.015,.23,.225]],[1,`cyl`,[.34,.5,0,-.01,.22,.13]],[2,`cyl`,[-.2,.12,0,-.02,.2,.19]]],wy=new L,Ty=new L,Ey=new L,Dy=new L,Oy=new L,ky=new H;new H;var Ay=new t,jy={upper:.07,fore:.05,thigh:.085,shin:.065},My=new L,Ny=new L,Py=new L,Fy={dy:.025,n:24},Iy=Array.from({length:Fy.n},(e,t)=>Math.cos(t*2*Math.PI/Fy.n)),Ly=Array.from({length:Fy.n},(e,t)=>Math.sin(t*2*Math.PI/Fy.n)),Ry=new WeakMap;function zy(e,n){let r=0;e.traverse(e=>{e.isMesh&&e.visible&&(r+=(e.geometry?.attributes.position?.count??0)+1)});let i=Ry.get(e);if(i&&i.sig===r)return i;n.updateWorldMatrix(!0,!1);let a=new t().copy(n.matrixWorld).invert(),o=new L,s=[],c=1e9,l=-1e9;e.traverse(n=>{let r=n;if(!r.isMesh||!r.geometry?.attributes.position)return;for(let t=r;t&&t!==e.parent;t=t.parent)if(!t.visible)return;r.updateWorldMatrix(!0,!1);let i=new t().copy(a).multiply(r.matrixWorld),u=r.geometry.attributes.position;for(let e=0;e<u.count;e++)o.fromBufferAttribute(u,e).applyMatrix4(i),s.push(o.x,o.y,o.z),c=Math.min(c,o.y),l=Math.max(l,o.y)});let u=Math.max(0,Math.ceil((l-c)/Fy.dy)),d=Array(u).fill(null);for(let e=0;e<s.length;e+=3){let t=Math.min(u-1,Math.floor((s[e+1]-c)/Fy.dy)),n=d[t]??=new Float32Array(Fy.n).fill(-1e9);for(let t=0;t<Fy.n;t++)n[t]=Math.max(n[t],Iy[t]*s[e]+Ly[t]*s[e+2])}return i={y0:c,c:d,sig:r},Ry.set(e,i),i}function By(e){let t=[];e.helmet?.visible&&e.helmet.parent===e.head&&t.push([e.head,zy(e.helmet,e.head)]);for(let n of e.pauldron??[])n.visible&&t.push([n,zy(n,n)]);return t}function Vy(e,t,n,r){let i=e.c.length,a=r=>{let a=r>=0&&r<i?e.c[r]:null;if(!a)return-1;let o=-1e9;for(let e=0;e<Fy.n;e++)o=Math.max(o,Iy[e]*t.x+Ly[e]*t.z-a[e]);return n-o},o=(t.y-e.y0)/Fy.dy,s=Math.floor(o);if(o<-n/Fy.dy||o>i+n/Fy.dy)return 0;let c=Math.max(0,Math.min(i-1,s)),l=a(c);if(l<=0)return 0;let u=c;for(;u+1<i&&a(u+1)>0;)u++;let d=c;for(;d-1>=0&&a(d-1)>0;)d--;let f=e.y0+(u+1)*Fy.dy+n-t.y,p=t.y-(e.y0+d*Fy.dy)+n;if(f<=0||p<=0)return 0;let m=l,h=e.c[c],g=-1e9,_=0;for(let e=0;e<Fy.n;e++){let n=Iy[e]*t.x+Ly[e]*t.z-h[e];n>g&&(g=n,_=e)}return r.set(Iy[_],0,Ly[_]),f<m&&(m=f,r.set(0,1,0)),p<m&&(m=p,r.set(0,-1,0)),m}var Hy=0;function Uy(e,t,n,r,i,a,o=!0){let s=0;Hy=0;for(let[r,a,o]of Cy){let c=r===0?e.head:r===1?e.chest:e.hips;Ay.copy(c.matrixWorld).invert(),Dy.copy(t).applyMatrix4(Ay);let l=0;if(a===`ell`){let e=o[3]+n,t=o[4]+n,r=o[5]+n,i=(Dy.x-o[0])/e,a=(Dy.y-o[1])/t,s=(Dy.z-o[2])/r,c=Math.hypot(i,a,s);c<1&&(l=(1-c)*Math.min(e,t,r),c>.001?My.set(i/e,a/t,s/r):My.set(0,0,-1))}else{if(Dy.y<o[0]-n||Dy.y>o[1]+n)continue;let e=o[4]+n,t=o[5]+n,r=(Dy.x-o[2])/e,i=(Dy.z-o[3])/t,a=Math.hypot(r,i);a<1&&(l=(1-a)*Math.min(e,t),a>.001?My.set(r/e,0,i/t):My.set(0,0,-1))}l>s&&(s=l,i.copy(My).transformDirection(c.matrixWorld))}for(let[e,r]of a){Ay.copy(e.matrixWorld).invert(),Dy.copy(t).applyMatrix4(Ay);let a=Vy(r,Dy,n,My);a>s&&(s=a,Hy=0,i.copy(My).transformDirection(e.matrixWorld))}if(!o)return s;let c=(e,r,a,o)=>{e.getWorldPosition(Ny),r.getWorldPosition(Py).sub(Ny);let c=Py.lengthSq();if(c<1e-8)return;let l=Math.max(0,Math.min(1,My.copy(t).sub(Ny).dot(Py)/c));My.copy(t).sub(Ny.addScaledVector(Py,l));let u=a+n-My.length();u>s&&My.lengthSq()>1e-10&&(s=u,Hy=o,i.copy(My).normalize())};for(let t=0;t<2;t++)c(e.upper[t],e.fore[t],jy.upper,+(t===r)),t!==r&&c(e.fore[t],e.hand[t],jy.fore,0),c(e.thigh[t],e.shin[t],jy.thigh,0),c(e.shin[t],e.foot[t],jy.shin,0);return s}var Wy={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkic`)!==`0`,pad:.006,n:24,moves:[.005,.01,.02,.03],turns:[.02,.04,.06,.08],most:.18,turnMost:.6,lever:.5,tau:.08,elbow:35*Math.PI/180},Gy=(e,t)=>Jy.copy(e.upper[t].position).sub(e.fore[t].position).angleTo(qy.copy(e.hand[t].position).sub(e.fore[t].position)),Ky=new L,qy=new L,Jy=new L,Yy=new L,Xy=new L,Zy=new L,Qy=new L,$y=new H,eb=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)(e||t||n)&&eb.push(new L(e,t,n).normalize());function tb(e,t){let n=Math.min(0,e.hold?.lo??-.1),r=e.hold?.hi??.87;e.root.updateMatrixWorld(!0);let i=0;for(let a=0;a<=Wy.n;a++){let o=n+(r-n)*a/Wy.n;e.sword.localToWorld(qy.set(0,o,0)),i=Math.max(i,Uy(e,qy,Wy.pad,1,Jy,t,o>=.14))}return i}var nb=new H,rb=new L;function ib(e,t){e.root.updateMatrixWorld(!0),e.hand[1].getWorldPosition(t.t).sub(rb)}function ab(e,t,n,r){let i=By(e);if(e.root.updateMatrixWorld(!0),e.hand[1].getWorldPosition(rb),r>0){let e=Math.exp(-r/Wy.tau);n.t.multiplyScalar(e),n.q.slerp(nb.identity(),1-e)}n.t.lengthSq()>1e-8&&t.shiftGrip(Yy.copy(n.t)),Math.abs(n.q.w)<1-1e-7&&t.turnGrip(n.q);let a=tb(e,i);if(a<=1e-4){ib(e,n);return}let o=n.way;t.keepArms(!0);let s=1/0,c=a,l=0,u=-1,d=0,f=(n,r,a,f)=>{t.keepArms(!1),n===1?t.shiftGrip(Yy.copy(eb[r]).multiplyScalar(a)):t.turnGrip($y.setFromAxisAngle(p(r),a));let m=Gy(e,1)<Wy.elbow?1/0:tb(e,i),h=f+(m<=1e-4?.004*(1-(n===1?eb[r]:Zy).dot(o)):0);m<=1e-4&&h<s?(s=h,l=n,u=r,d=a):s===1/0&&m<c&&(c=m,l=n,u=r,d=a)};e.root.updateMatrixWorld(!0),Qy.set(0,1,0).transformDirection(e.sword.matrixWorld),Ky.set(0,1,0).cross(Qy),Ky.lengthSq()<1e-6&&Ky.set(1,0,0).cross(Qy),Ky.normalize(),Xy.crossVectors(Qy,Ky);let p=e=>Zy.copy(Ky).multiplyScalar(Math.cos(e*Math.PI/6)).addScaledVector(Xy,Math.sin(e*Math.PI/6)),m=0;for(let e of Wy.moves){for(;m<Wy.turns.length&&Wy.turns[m]*Wy.lever<=e;){let e=Wy.turns[m++];if(e*Wy.lever<s)for(let t=0;t<12;t++)f(2,t,e,e*Wy.lever)}if(e>=s)break;for(let t=0;t<eb.length;t++)f(1,t,e,e)}if(t.keepArms(!1),u<0){ib(e,n);return}l===1?(Yy.copy(eb[u]).multiplyScalar(d),t.shiftGrip(Yy),n.t.add(Yy),o.copy(eb[u])):($y.setFromAxisAngle(p(u),d),t.turnGrip($y),n.q.premultiply($y),o.copy(Zy));let h=n.t.length(),g=Wy.most;h>g&&n.t.multiplyScalar(g/h);let _=2*Math.acos(Math.min(1,Math.abs(n.q.w))),v=Wy.turnMost;_>v&&n.q.slerp(nb.identity(),1-v/_),ib(e,n),e.root.updateMatrixWorld(!0)}var ob=new L,sb=new L,cb=new H,lb=new H,ub=new H;function db(e,t,n){e.upper[t].getWorldPosition(ob);for(let r of[e.upper[t],e.fore[t],e.hand[t]]){r.getWorldPosition(sb).sub(ob).applyQuaternion(n).add(ob),r.getWorldQuaternion(lb).premultiply(n);let e=r.parent;e.updateWorldMatrix(!0,!1),r.position.copy(e.worldToLocal(sb)),r.quaternion.copy(e.getWorldQuaternion(ub).invert().multiply(lb)),r.updateMatrixWorld(!0)}}function fb(e,t,n){let r=e.hand[t];r.parent.getWorldQuaternion(lb),ub.copy(n).premultiply(lb.clone().invert()).multiply(lb),r.quaternion.premultiply(ub),r.updateMatrixWorld(!0)}var pb={arm:!0,q:new H},mb=new L,hb=new L,gb=new L,_b=new L,vb=new L,yb=new H,bb=new L,xb=new L,Sb=new L,Cb=new H,wb=new L,Tb=new L,Eb=new L,Db=new L,Ob=new L,kb=new H,Ab=Array.from({length:25},()=>new L),jb=Array.from({length:25},()=>new L),Mb=new H,Nb=new H,Pb=new H,Fb=new H,Ib=e=>2*Math.acos(Math.min(1,Math.abs(e.w))),Lb=[.03,.06,.1,.14,.19,.25,.31,.38,.46,.55,.65,.76,.88,1,1.15,1.3],Rb=16,zb=24,Bb={inv:[new t,new t,new t],hinv:[],hs:[],rods:[]},Vb=new L,Hb=new L,Ub=new L;function Wb(e,t,n,r){let i=0;for(let[r,a,o]of Cy)if(Hb.copy(t).applyMatrix4(e.inv[r]),a===`ell`){let e=o[3]+n,t=o[4]+n,r=o[5]+n,a=Math.hypot((Hb.x-o[0])/e,(Hb.y-o[1])/t,(Hb.z-o[2])/r);a<1&&(i=Math.max(i,(1-a)*Math.min(e,t,r)))}else if(Hb.y>=o[0]-n&&Hb.y<=o[1]+n){let e=o[4]+n,t=o[5]+n,r=Math.hypot((Hb.x-o[2])/e,(Hb.z-o[3])/t);r<1&&(i=Math.max(i,(1-r)*Math.min(e,t)))}for(let r=0;r<e.hs.length;r++)i=Math.max(i,Vy(e.hs[r],Hb.copy(t).applyMatrix4(e.hinv[r]),n,Ub));for(let[a,o,s,c]of e.rods){if(r&&c)continue;let e=o.lengthSq();if(e<1e-8)continue;let l=Math.max(0,Math.min(1,Vb.copy(t).sub(a).dot(o)/e));i=Math.max(i,s+n-Vb.copy(a).addScaledVector(o,l).distanceTo(t))}return i}function Gb(e,n,r){let i=Bb;[e.head,e.chest,e.hips].forEach((e,t)=>i.inv[t].copy(e.matrixWorld).invert()),i.hs.length=0,r.forEach(([e,n],r)=>{(i.hinv[r]??=new t).copy(e.matrixWorld).invert(),i.hs.push(n)}),i.rods.length=0;let a=(e,t,n,r)=>{let a=e.getWorldPosition(new L);i.rods.push([a,t.getWorldPosition(new L).sub(a),n,r])};for(let t=0;t<2;t++)a(e.upper[t],e.fore[t],jy.upper,t===n),t!==n&&a(e.fore[t],e.hand[t],jy.fore,!1),a(e.thigh[t],e.shin[t],jy.thigh,!1),a(e.shin[t],e.foot[t],jy.shin,!1);return i}var Kb=Array.from({length:25},()=>new L),qb=new L,Jb=new L,Yb=new L,Xb=new L,Zb=new L,Qb=new H,$b=new L;function ex(e,t,n,r,i,a,o){let s=e.hold?.hi??.87,c=Gb(e,t,n),l=$.pad;for(let t=0;t<=zb;t++)e.sword.localToWorld(Kb[t].set(0,.14+(s-.14)*t/zb,0));let u=0;for(let e=0;e<=zb;e++)u=Math.max(u,Wb(c,Kb[e],l,!1));if(u<=1e-4)return 0;let d=1/0,f=u,p=!1;for(let n of[!0,!1]){let s=n?r:i;if(s<.02)continue;(n?e.upper[t]:e.hand[t]).getWorldPosition($b),Jb.copy(Kb[zb]).sub($b);let u=Jb.length();if(!(u<.001)){Jb.divideScalar(u),Yb.set(0,1,0).cross(Jb),Yb.lengthSq()<1e-6&&Yb.set(1,0,0).cross(Jb),Yb.normalize(),Xb.crossVectors(Jb,Yb);for(let e of Lb){if(e>s+1e-6)break;let t=e*u*(n?1:$.wristCost);if(t>=d)break;for(let r=0;r<Rb;r++){let i=r*2*Math.PI/Rb;Zb.copy(Yb).multiplyScalar(Math.cos(i)).addScaledVector(Xb,Math.sin(i)),Qb.setFromAxisAngle(Zb,e);let s=0;for(let e=0;e<=zb&&s<=f;e++)s=Math.max(s,Wb(c,qb.copy(Kb[e]).sub($b).applyQuaternion(Qb).add($b),l,n));let u=t+(s<=1e-4?.01*(1-Zb.dot(a)):0);s<=1e-4&&u<d?(d=u,p=!0,o.arm=n,o.q.copy(Qb)):!p&&s<f&&(f=s,o.arm=n,o.q.copy(Qb))}}}}return p?1:f<u?2:0}function tx(e,t,n,r){let i=e.hold?.hi??.87;e.root.updateMatrixWorld(!0);let a=e.chest.getWorldQuaternion(Mb),o=By(e),s=(e,t)=>{let n=Ib(e);if(n<1e-5){e.identity();return}e.slerp(cb.identity(),1-Math.max(0,n-t*r)/n)};r>0&&(s(n.arm,$.letGo),s(n.wrist,$.wristGo)),Fb.copy(a).invert(),Nb.copy(a).multiply(n.arm).multiply(Fb),Pb.copy(a).multiply(n.wrist).multiply(Fb),Ib(Nb)>1e-5&&db(e,t,Nb),Ib(Pb)>1e-5&&fb(e,t,Pb);let c=Ib(Nb),l=Ib(Pb);for(let i=0;i<2;i++){ob.copy(n.ax).applyQuaternion(a);let i=ex(e,t,o,$.most-c,$.wrist-l,ob,pb);if(!i)break;pb.arm?(db(e,t,pb.q),Nb.premultiply(pb.q),c=Ib(Nb)):(fb(e,t,pb.q),Pb.premultiply(pb.q),l=Ib(Pb));let s=Math.sqrt(Math.max(0,1-pb.q.w*pb.q.w));if(s>1e-6&&r>0&&n.ax.set(pb.q.x/s,pb.q.y/s,pb.q.z/s).applyQuaternion(Fb),i===1)break}for(let n=0;n<10;n++){let n=0,r=0,a=0;for(let s=0;s<=24;s++){Ty.set(0,.14+(i-.14)*s/24,0),e.sword.localToWorld(Ty);let c=Uy(e,Ty,$.pad,t,Ey,o);c>n&&(n=c,Oy.copy(Ey),r=s,a=Hy)}if(n<=1e-4)break;Ty.set(0,.14+(i-.14)*r/24,0),e.sword.localToWorld(Ty);let s=a===0&&c<$.most-1e-4,u=l<$.wrist-1e-4,d=s&&(!u||e.upper[t].getWorldPosition(wy).distanceTo(Ty)>=$.armR);if(!d&&!u)break;(d?e.upper[t]:e.hand[t]).getWorldPosition(wy),Dy.copy(Ty).sub(wy);let f=Dy.length();if(f<.001||(Oy.addScaledVector(Dy,-Oy.dot(Dy)/(f*f)),Oy.lengthSq()<1e-8))break;let p=Math.min(d?$.most-c:$.wrist-l,Math.atan2(n+.002,f));Ey.crossVectors(Dy,Oy).normalize(),ky.setFromAxisAngle(Ey,p),d?(db(e,t,ky),Nb.premultiply(ky),c=Ib(Nb)):(fb(e,t,ky),Pb.premultiply(ky),l=Ib(Pb))}r<=0||(n.arm.copy(Fb).multiply(Nb).multiply(a),n.wrist.copy(Fb).multiply(Pb).multiply(a),n.armA=c,n.wristA=l)}var nx={on:typeof location>`u`||new URLSearchParams(location.search).get(`blok`)!==`0`},rx=9,ix=.35,ax=.3,ox={on:typeof location>`u`||new URLSearchParams(location.search).get(`kilicblok`)!==`0`,fade:.14},sx={in:.06,hold:.2,secs:.55,back:.34,up:.14,across:.2,blade:1.3,turn:.3,weight:.05},cx={more:.15,most:1.6},lx={in:.08,hold:.55,wide:.32,up:.12,back:.1,blade:1,turn:.38,head:.12,weight:.06},ux=.5;function dx(e,t,n,r=n){if(e<=1||e>=2)return e;let i=e-1,a=Math.max(.2,Math.min(.8,t));return i<a?1+a*(i/a)**+n:1+a+(1-a)*(1-(1-(i-a)/(1-a))**r)}var fx=1.4,px=.4,mx={past:.17,landed:.7,miss:.15,hips:.5},hx=e=>1.5+.9*Math.max(0,Math.min(1,((e.weight??1)-.72)/.7))+(e.heavy?.3:0),gx=new L,_x=new L,vx=new H,yx=new L,bx=new L,xx=new L,Sx=new L;function Cx(e,t,n,r,i,a){let o=t.x-e.x,s=t.y-e.y,c=t.z-e.z,l=r.x-n.x,u=r.y-n.y,d=r.z-n.z,f=e.x-n.x,p=e.y-n.y,m=e.z-n.z,h=o*o+s*s+c*c,g=o*l+s*u+c*d,_=l*l+u*u+d*d,v=o*f+s*p+c*m,y=l*f+u*p+d*m,b=h*_-g*g,x=b>1e-9?Math.max(0,Math.min(1,(g*y-_*v)/b)):0,S=_>1e-9?(g*x+y)/_:0;return S<0?(S=0,x=h>1e-9?Math.max(0,Math.min(1,-v/h)):0):S>1&&(S=1,x=h>1e-9?Math.max(0,Math.min(1,(g-v)/h)):0),i.set(e.x+o*x,e.y+s*x,e.z+c*x),a.set(n.x+l*S,n.y+u*S,n.z+d*S),i.distanceTo(a)}var wx=new L,Tx=new b,Ex=.01,Dx=.03,Ox=.12,kx=14,Ax=10,jx=new L,Mx=new L,Nx=new L,Px=new L,Fx=new L,Ix=new L,Lx=new L,Rx=new L,zx=new H,Bx=new H,Vx=new t,Hx=.05,Ux=new L,Wx=new L,Gx=.18,Kx=[.5,-.5,1,-1,1.5,-1.5,2.1,-2.1,2.8,-2.8],qx=new L,Jx=new L,Yx=new L,Xx=new L,Zx=new L,Qx=new L,$x=new L;function eS(e,t,n,r,i,a){if(qx.copy(e).applyMatrix4(t),qx.y<r[2]||qx.y>r[3])return 0;let o=r[0]+i,s=r[1]+i,c=qx.x/o,l=qx.z/s,u=Math.hypot(c,l);if(u>=1)return 0;u<.05?(c=0,l=-1):(c/=u,l/=u),qx.set(c*o*(1-u),0,l*s*(1-u));let d=qx.length();return a.add(qx.applyQuaternion(n)),d}function tS(e,t,n,r){let i=V.ankleBack*Math.cos(n)-V.ankleUp*Math.sin(n),a=V.ankleBack*Math.sin(n)+V.ankleUp*Math.cos(n);return r.set(e.x+i*Math.sin(t),e.y+a,e.z+i*Math.cos(t))}var nS=1.7,rS={on:typeof location>`u`||new URLSearchParams(location.search).get(`mocap`)!==`0`},iS={on:typeof location>`u`||new URLSearchParams(location.search).get(`mcblok`)!==`0`,in:.12,out:.25,from:.3,to:.85},aS=.16,oS={l1:`mc_slash`,l2:`mc_l2`,l3:`mc_l3`,stab:`mc_l3`,heavy:`mc_heavy`},sS={on:!1},cS=.02,lS={inS:.04,outS:.14},uS={on:typeof location>`u`||new URLSearchParams(location.search).get(`anim`)!==`0`},dS={k:typeof location>`u`?1:+(new URLSearchParams(location.search).get(`titre`)??1)||0,push:.12,across:.9,rise:.6,tilt:.19,roll:.13,lean:.05,w:38,tau:.17,secs:.42,more:.06,buzz:.05,buzzHz:21,buzzTau:.06},fS={on:typeof location>`u`||new URLSearchParams(location.search).get(`blokyuru`)!==`0`,len:.65,dur:.7,lift:.55,land:.8},pS=new L,mS=new L,hS=new L,gS=new L,_S=new H,vS=new H,yS={on:typeof location>`u`||new URLSearchParams(location.search).get(`kalkis`)!==`0`},bS={on:(()=>{if(typeof location>`u`)return!1;let e=new URLSearchParams(location.search),t=e.get(`kalkma`);return t?t===`1`:e.get(`mocap`)===`1`})()},xS={on:typeof location<`u`&&new URLSearchParams(location.search).get(`olme2`)===`1`},SS={on:typeof location>`u`||new URLSearchParams(location.search).get(`olumyer`)!==`0`},CS={on:typeof location>`u`||new URLSearchParams(location.search).get(`bilek`)===`1`,up:31*Math.PI/180,down:50*Math.PI/180,roll:21*Math.PI/180,twist:26*Math.PI/180,sand:.03,ball:.12,knee:.13,sink:.012},wS=new H,TS=new H,ES=new H,DS=new H,OS=new Ct,kS=new L,AS=new L,jS=new L,MS=new L,NS=new L,PS=new L,FS=new L,IS=new L,LS=[new L(0,.006,-.06),new L(0,.006,.13)],RS=new L(0,V.ankleUp,V.ankleBack),zS=[[new L(0,.064,-.047),.058],[new L(0,.064,.118),.058],[new L(0,.091,.126),.08]],BS=new L,VS=new L;function HS(e,t,n){let r=e.thigh[t],i=e.shin[t],a=e.foot[t],o=r.position,s=i.position,c=V.thigh,l=V.shin,u=PS.copy(n).sub(o),d=u.length();if(d<1e-5||d>c+l-.002)return!1;u.divideScalar(d),d=Math.max(Math.abs(c-l)+.001,d);let f=FS.copy(s).sub(o);if(f.addScaledVector(u,-f.dot(u)),f.lengthSq()<1e-8)return!1;f.normalize();let p=(c*c-l*l+d*d)/(2*d),m=Math.sqrt(Math.max(0,c*c-p*p)),h=kS.copy(o).addScaledVector(u,p).addScaledVector(f,m),g=AS.copy(o).addScaledVector(u,d);r.quaternion.premultiply(wS.setFromUnitVectors(NS.copy(s).sub(o).normalize(),MS.copy(h).sub(o).normalize()));let _=NS.set(0,-1,0).applyQuaternion(i.quaternion);return i.position.copy(h),i.quaternion.premultiply(wS.setFromUnitVectors(_,MS.copy(g).sub(h).normalize())),a.position.copy(g).sub(IS.copy(RS).applyQuaternion(a.quaternion)),!0}var US=e=>{let t=9;for(let[n,r]of zS)t=Math.min(t,kS.copy(n).applyQuaternion(e.quaternion).add(e.position).y-r);return t},WS=new WeakMap;function GS(e){let n=0;e.traverse(()=>{n++});let r=WS.get(e);if(r&&r.n===n)return r.p;let i=[];e.updateMatrixWorld(!0);let a=new t().copy(e.matrixWorld).invert(),o=new t,s=new L;e.traverse(e=>{let t=e.isMesh?e.geometry?.attributes?.position:null;if(!t)return;o.multiplyMatrices(a,e.matrixWorld);let n=Math.max(1,Math.floor(t.count/300));for(let e=0;e<t.count;e+=n)s.fromBufferAttribute(t,e).applyMatrix4(o),i.push(s.x,s.y,s.z)});let c=new Float32Array(i);return WS.set(e,{n,p:c}),c}var KS=new L,qS=new H,JS=new L,YS=new L,XS=new L;function ZS(e,t,n){let r=GS(e);qS.copy(n).multiply(e.quaternion),JS.copy(e.position).sub(t).applyQuaternion(n).add(t);let i=9;for(let e=0;e<r.length;e+=3)i=Math.min(i,KS.set(r[e],r[e+1],r[e+2]).applyQuaternion(qS).add(JS).y);return r.length?i:JS.y}var QS=.16,$S=.005,eC=.11,tC=.75,nC=.01,rC=.5,iC=.2,aC=new H,oC=new H,sC=new L,cC=new L,lC=e=>Math.min(1,Math.max(0,e));function uC(e,t,n,r,i){e.quaternion.premultiply(i),t.position.sub(r).applyQuaternion(i).add(r),t.quaternion.premultiply(i),n.position.sub(r).applyQuaternion(i).add(r),n.quaternion.premultiply(i)}function dC(e){e.root.updateMatrixWorld(!0);let t=e.head.getWorldPosition(XS).y-e.root.position.y,n=e.hips.getWorldPosition(XS).y-e.root.position.y,r=lC((.58-t)/QS),i=lC((tC-n)/QS);if(!(r<=0&&i<=0))for(let t=0;t<2;t++){let n=e.thigh[t],a=e.shin[t],o=e.foot[t],s=n.position,c=r*lC((rC-s.y)/QS);if(c>0&&ZS(o,s,aC.identity())>.006&&(sC.copy(o.position).sub(s).cross(fC),sC.lengthSq()>1e-8)){sC.normalize();let e=e=>cC.copy(a.position).sub(s).applyQuaternion(oC.setFromAxisAngle(sC,-e)).add(s).y,t=e=>ZS(o,s,oC.setFromAxisAngle(sC,-e)),r=.8;if(!(t(r)>$S&&e(r)>=eC)){let n=0,i=r;for(let r=0;r<14;r++){let r=(n+i)/2;t(r)>$S&&e(r)>=eC?n=r:i=r}r=n}let i=r*c;i>=1e-4&&uC(n,a,o,s,aC.setFromAxisAngle(sC,-i))}let l=c*lC((iC-a.position.y)/.08);if(l>0&&ZS(o,s,aC.identity())>.006){let e=a.position,t=KS.copy(RS).applyQuaternion(o.quaternion).add(o.position),n=JS.copy(e).sub(s).normalize(),r=YS.copy(t).sub(e).normalize(),i=Math.acos(Math.max(-1,Math.min(1,n.dot(r))));if(i>=.05){let t=sC.crossVectors(r,n).normalize(),s=n=>ZS(o,e,oC.setFromAxisAngle(t,n)),c=i/24,u=0,d=s(0);for(let e=1;e<=24&&d>$S;e++){let t=s(e*c);if(t>=d)break;if(t<=$S){let t=u,n=e*c;for(let e=0;e<10;e++){let e=(t+n)/2;s(e)>$S?t=e:n=e}u=t;break}u=e*c,d=t}let f=u*l;f>=1e-4&&(aC.setFromAxisAngle(t,f),a.quaternion.premultiply(aC),o.position.sub(e).applyQuaternion(aC).add(e),o.quaternion.premultiply(aC))}}if(i>0){let e=e=>KS.set(0,-V.shin,0).applyQuaternion(a.quaternion).add(a.position).sub(s).applyQuaternion(e).y+s.y;if(e(aC.identity())>s.y-nC&&(sC.copy(o.position).sub(s).cross(fC),sC.lengthSq()>1e-8)){sC.normalize();let t=e=>cC.copy(a.position).sub(s).applyQuaternion(oC.setFromAxisAngle(sC,-e)).add(s).y,r=0,c=1.2;if(e(oC.setFromAxisAngle(sC,-c))>s.y-nC&&t(c)>=eC)r=c;else for(let n=0;n<14;n++){let n=(r+c)/2;e(oC.setFromAxisAngle(sC,-n))>s.y-nC&&t(n)>=eC?r=n:c=n}let l=c*i;l>=1e-4&&uC(n,a,o,s,aC.setFromAxisAngle(sC,-l))}let t=s.y-nC;if(e(aC.identity())>t){let e=a.position,n=JS.copy(e).sub(s).normalize(),r=YS.set(0,-1,0).applyQuaternion(a.quaternion),c=Math.acos(Math.max(-1,Math.min(1,n.dot(r))));if(sC.crossVectors(r,n),sC.lengthSq()>1e-8){sC.normalize();let n=t=>KS.set(0,-V.shin,0).applyQuaternion(oC.setFromAxisAngle(sC,t).multiply(a.quaternion)).y+e.y,r=n(.02)<n(-.02)?1:-1,s=r>0?c:Math.max(0,2.4-c),l=0,u=Math.min(s,.8);if(n(r*u)>t)l=u;else for(let e=0;e<14;e++){let e=(l+u)/2;n(r*e)>t?l=e:u=e}let d=u*i;d>=1e-4&&(aC.setFromAxisAngle(sC,r*d),a.quaternion.premultiply(aC),o.position.sub(e).applyQuaternion(aC).add(e),o.quaternion.premultiply(aC))}}}}}var fC=new L(0,1,0);function pC(e,t){let n=e.root;n.updateMatrixWorld(!0);let r=n.position.y;for(let n=0;n<2;n++){let i=e.shin[n],a=e.foot[n];for(let o=0;o<5;o++){let o=wS.copy(i.quaternion).invert().multiply(a.quaternion);OS.setFromQuaternion(o,`XYZ`);let s=Math.max(-CS.down,Math.min(CS.up,OS.x)),c=Math.max(-CS.twist,Math.min(CS.twist,OS.y)),l=Math.max(-CS.roll,Math.min(CS.roll,OS.z));if(Math.abs(s-OS.x)+Math.abs(c-OS.y)+Math.abs(l-OS.z)<1e-4)break;let u=kS.copy(LS[0]).applyQuaternion(a.quaternion).add(a.position),d=AS.copy(LS[1]).applyQuaternion(a.quaternion).add(a.position),f=u.y<d.y?u:d,p=a.position.y+r<CS.ball,m=jS.copy(p?a.position:f),h=Math.min(f.y,a.position.y)+r<CS.sand,g=i.position.y+r<CS.knee;if(h&&Math.abs(c-OS.y)>1e-4){i.quaternion.premultiply(wS.setFromAxisAngle(MS.set(0,-1,0).applyQuaternion(i.quaternion),(c-OS.y)*t));continue}let _=TS.copy(i.quaternion).multiply(wS.setFromEuler(OS.set(s,h?OS.y:c,l,`XYZ`)));t<1&&_.slerp(a.quaternion,1-t);let v=NS.copy(RS).applyQuaternion(a.quaternion).add(a.position);if(!(p||h)||g){a.quaternion.copy(_),a.position.copy(v).sub(kS.copy(RS).applyQuaternion(_));break}let y=MS.copy(m).sub(a.position).applyQuaternion(wS.copy(a.quaternion).invert()),b=ES.copy(a.quaternion),x=BS,S=!1;for(let t of[1,.75,.5,.25])if(DS.copy(b).slerp(_,t),x.copy(RS).applyQuaternion(DS).add(m).sub(PS.copy(y).applyQuaternion(DS)),x.distanceTo(e.thigh[n].position)<V.thigh+V.shin-.002){S=!0;break}if(!S)break;if(a.quaternion.copy(DS),!HS(e,n,x)){a.quaternion.copy(b);break}}let o=US(a)+r;if(o<-CS.sink){if(i.position.y+r>=CS.knee){let r=BS.copy(RS).applyQuaternion(a.quaternion).add(a.position);r.y+=(-o-CS.sink*.5)*t,HS(e,n,r)}else{let e=VS.copy(RS).applyQuaternion(a.quaternion).add(a.position),n=ES.copy(a.quaternion);OS.setFromQuaternion(wS.copy(i.quaternion).invert().multiply(n),`XYZ`);let s=OS.x,c=OS.y,l=OS.z,u=o,d=!1;search:for(let t=3;t<=60;t+=3)for(let n of[1,-1]){let o=s+n*t*Math.PI/180;if(o>CS.up||o<-CS.down)continue;a.quaternion.copy(i.quaternion).multiply(wS.setFromEuler(OS.set(o,c,l,`XYZ`))),a.position.copy(e).sub(kS.copy(RS).applyQuaternion(a.quaternion));let f=US(a)+r;if(f>u+1e-4&&(u=f,DS.copy(a.quaternion),d=!0),f>=-CS.sink*.5)break search}a.quaternion.copy(d?n.slerp(DS,t):n),a.position.copy(e).sub(kS.copy(RS).applyQuaternion(a.quaternion))}}}}var mC=.6,hC=.24,gC=.45,_C=.2,vC=[.24,.2],yC=.95,bC=.55,xC=[.1,.12],SC=[2.1,.3],CC=.2,wC=.45,TC=1.25;function EC(e){let t=(e.cmu??-1)>=0?TC:1,n=vC[0]*t,r=vC[1]*t,i=e.st,a=e.u>1e-4?e.st/e.u:1.8,o=n+r,s=Math.max(bC,Math.min(yC,a-o-.12)),c=Math.max(0,a-o-s);return i<n?i/n*.12:i<o?.12+.1*((i-n)/r):i<o+c?.22+.28*((i-o)/Math.max(.001,c)):Math.min(1,.5+.5*((i-o-c)/s))}var DC=St.drop,OC=St.up;function kC(e){let t=e.st,n=e.u>1e-4?e.st/e.u:.8,r=Math.min(OC,Math.max(.3,n-DC)),i=Math.max(0,n-DC-r);return t<DC?t/DC*.3:t<DC+i?.3+.25*((t-DC)/Math.max(.001,i)):Math.min(1,.55+.45*((t-DC-i)/r))}var AC=.14,jC=.06,MC=.1,NC=[.75,-.6,.15],PC=new L,FC={fall:3.6,sink:2.2,rise:1.5,stand:-.08,low:.08,fwd:.42,back:.3,side:.3},IC=new Set([`free`,`attack`,`charge`,`hit`,`stagger`,`block`,`bind`,`winded`,`feat`,`victory`]),LC=e=>({p:Array(e).fill(0),v:Array(e).fill(0)});function RC(e,t,n,r,i){let a=Math.max(1,Math.ceil(r*240)),o=r/a;for(let r=0;r<a;r++)for(let r=0;r<e.p.length;r++)e.v[r]+=(t*t*((i?i[r]:0)-e.p[r])-2*n*t*e.v[r])*o,e.p[r]+=e.v[r]*o}var zC={left:[.22,-.13,.18],right:[-.22,-.13,-.18],high:[.05,.24,0],thrust:[0,.28,0],"":[.1,-.26,0]},BC={left:[.9,-.5],right:[-.9,-.5],high:[0,-.4],thrust:[0,-1.3],"":[0,-1.1]},VC=(V.upper+V.fore)*.94,HC=new L,UC=new L,WC=new H,GC=.62,KC=(e,t)=>e.set(t[0],t[1],-t[2]),qC=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2,JC=class{m;pose=Xm(q);cine=null;cineK=0;from=Xm(q);target=Xm(q);work=Xm(q);tmp=Xm(q);fadeT=1;fadeDur=.1;key=``;feet=[];drop=0;odrop=0;sway=0;osway=0;acc=0;rx=0;rz=0;ryaw=0;tabF=0;tabB=0;thighA=[0,0];rimA=[0,0];need=[0,0];inv=new t;reb=Xm(q);time=Math.random()*10;parryT=-1;dareT=-999;dareW=0;hits=0;hitClip=`hit`;rHand=new L;bDir=new L;lastLanded=1;off=new Set;mChest=new t;invChest=new t;swivel=[0,0];out=0;qChest=new H;ball=[new L,new L];ankle=[new L,new L];slip=[];maxDrop=0;onStep;plate;mc2;foe=null;constructor(e){this.m=e,this.mc2=Ta.on&&Aa()?new ns(e):null;let t=ey.shoulder;for(let n of e.pauldron)n.updateWorldMatrix(!0,!0),Tx.setFromObject(n),n.getWorldPosition(qx),Tx.isEmpty()||(t=Math.max(t,Tx.max.z-qx.z,qx.z-Tx.min.z,Tx.max.y-qx.y,qx.y-Tx.min.y));this.plate=Math.min(t,.27);for(let e=0;e<2;e++)this.feet.push({x:0,z:0,yaw:0,planted:!0,fx:0,fz:0,fyaw:0,t:0,dur:.25,pitch:0,liftPitch:0,h:.08,sx:0,sz:0,drift:0,by:0,ox:0,oz:0,oyaw:0,oby:0,opitch:0})}defT=9;defDir=``;deflect(e){this.defT=0,this.defDir=e}settle(){this.fadeT=this.fadeDur,this.raised=!0}raised=!1;floor=-9;prone=!1;gait=0;gaitA=Xm(q);gaitB=Xm(q);stand(e,t,n,r){nh(U_.mc_idle,this.time/H_%1,r);let i=eh(Math.min(1,Math.max(0,(t-.25)/.9)));if(i<=0)return;let a=Math.cos(e.yaw),o=Math.sin(e.yaw),s=(e.vx*a-e.vz*o)/t,c=(-e.vx*o-e.vz*a)/t,l=Math.abs(c),u=Math.abs(s);nh(c>=0?U_.mc_walkF:U_.mc_walkB,this.gait,this.gaitA),u>.01&&(nh(s>=0?U_.mc_walkR:U_.mc_walkL,this.gait,this.gaitB),$m(this.gaitA,this.gaitA,this.gaitB,u/(l+u))),$m(r,r,this.gaitA,i),n>0&&(nh(U_.mc_run,this.gait,this.gaitB),$m(r,r,this.gaitB,n))}sTurn=0;sPts=null;sKey=``;shieldUp(e,n){let r=this.m,i=r.shield,a=r.fore[0],o=``;if(i.traverse(e=>{e.isMesh&&(o+=e.geometry.uuid)}),o!==this.sKey&&(this.sKey=o,this.sPts=null),!this.sPts){let e=[],n=new t;i.updateWorldMatrix(!0,!0),n.copy(i.matrixWorld).invert(),i.traverse(t=>{let r=t.geometry?.attributes?.position;if(!t.isMesh||!r)return;let i=Vx.multiplyMatrices(n,t.matrixWorld),a=Math.max(1,Math.floor(r.count/300));for(let t=0;t<r.count;t+=a)e.push(new L(r.getX(t),r.getY(t),r.getZ(t)).applyMatrix4(i))}),this.sPts=e}let s=this.sPts;if(!s.length)return;let c=jx.set(0,-1,0).applyQuaternion(a.quaternion).normalize(),l=Mx.copy(a.position).addScaledVector(c,Nx.copy(i.position).sub(a.position).dot(c));r.hips.updateMatrix(),r.chest.updateMatrix();let u=Fx.copy(r.hips.position),d=Ix.set(0,.25,0).applyMatrix4(r.chest.matrix).applyMatrix4(r.hips.matrix),f=Lx.copy(d).sub(u),p=f.lengthSq()||1e-9,m=e=>{zx.setFromAxisAngle(c,e);let t=Bx.copy(zx).multiply(i.quaternion),n=Nx.copy(i.position).sub(l).applyQuaternion(zx).add(l),r=9,a=0;for(let e of s){let a=n.y+Px.copy(e).multiply(i.scale).applyQuaternion(t).y;a<r&&(r=a)}let o=Math.max(0,Ex-r);for(let e of s){let r=Px.copy(e).multiply(i.scale).applyQuaternion(t).add(n);r.y+=o;let s=Math.max(0,Math.min(1,Rx.copy(r).sub(u).dot(f)/p)),c=Ox-r.distanceTo(Rx.copy(u).addScaledVector(f,s));c>a&&(a=c)}return[r,a]},h=0;if(e){let[e,t]=m(0);if(e<Ex||t>Dx){let n=-9,r=0,i=t<=Dx,a=e;for(let e=1;e<=Ax;e++)for(let t of[1,-1]){let o=t*e*(Math.PI/18),[s,c]=m(o);c<=Dx&&(!i||a<Ex&&s>a+.02)&&(h=o,a=s,i=!0);let l=-c-.02*Math.abs(o-this.sTurn);if(!i&&l>n&&(n=l,r=o),i&&a>=Ex){e=99;break}}i||(h=r)}}this.sTurn+=(h-this.sTurn)*(n>0?Math.min(1,n*kx):0),zx.setFromAxisAngle(c,this.sTurn),i.position.sub(l).applyQuaternion(zx).add(l),i.quaternion.premultiply(zx);let g=m(0)[0];g<Ex&&(i.position.y+=Ex-g);for(let e=0;e<2;e++){let e=0;for(let t of s){let n=Px.copy(t).multiply(i.scale).applyQuaternion(i.quaternion).add(i.position),r=Math.max(0,Math.min(1,Rx.copy(n).sub(u).dot(f)/p)),a=Rx.copy(u).addScaledVector(f,r),o=Ox-n.distanceTo(a);o>e&&(e=o,Nx.copy(n).sub(a))}if(e<=Dx)break;Nx.y=0;let t=Nx.length();if(t<1e-4)break;i.position.addScaledVector(Nx,(e-Dx+.005)/t)}}cmuBare(e){return!this.bare||!rS.on?(this.cmuGone=!1,!1):(this.mc2?.now.startsWith(`cmu`)&&(this.cmuGone=!0),e.state===`down`&&(e.cmu??-1)>=0||this.cmuGone)}cmuGone=!1;fistRec(e){return!this.bare||!rS.on||!this.mc2?!1:e.state===`attack`&&!!fo[e.clip]||this.mc2.w>0&&Object.values(fo).includes(this.mc2.now)}get mocap(){return rS.on&&!this.bare&&(this.m.hold?.book??this.m.hold?.grip??`shield`)===`shield`}get deathRec(){return SS.on?rS.on&&(this.m.hold?.book??this.m.hold?.grip??`shield`)===`shield`:this.mocap}deadT=0;lieDead=!1;wasState=``;wardG=null;landed=!1;landX=0;landZ=0;deadAt(e){return SS.on?Math.max(e.st,this.deadT):e.st}get lyingDead(){return this.lieDead}pull=new L;get guardPull(){return this.pull}short=new L;lean=new L;sink=0;sinkOn=!1;pullHand=1;meetA=new L;meetB=new L;meetW=0;meetHand=-1;meetStrike=!1;stepDt=1/60;meet(e,t,n,r=-1,i=!1,a=ly){this.meetA.copy(e),this.meetB.copy(t),this.meetW=n,this.meetHand=r,this.meetStrike=i,this.meetGive=a}meetGive=ly;meetStand=J_;paused=!1;freshIn=!1;meetPart=null;acrossOn=!1;acrossDir=new L;acrossW=0;meetAcross(e){this.acrossOn=!!e,e&&this.acrossDir.copy(e)}strikeW=0;strikeDir=new L;strikeFace=0;strikeD=0;strikeB=0;kic={arm:new H,wrist:new H,armA:0,wristA:0,ax:new L};kicK=-1;goSt={t:new L,q:new H,way:new L};kicHold=!1;kicHand=-1;holdTh=0;foeChest=new L(0,-99,0);pivotTh=0;pivotWas=!1;coneOn=!1;coneHas=!1;coneSide=new L;conePrev=new L;pivotOnGuard(e,t,n,r){let i=r>=1;if(this.foeChest.y<-50){this.pivotTh=0;return}if(r<0){let r=this.pivotTh;if(n>0&&(r=Math.sign(r)*Math.max(0,Math.abs(r)-$.pivotRate*n),this.pivotTh=r),Math.abs(r)<1e-4)return;let i=mb.copy(this.strikeT);e.root.worldToLocal(i),yb.setFromAxisAngle(t,r),Z.sub(i).applyQuaternion(yb).add(i),this.bDir.applyQuaternion(yb).normalize();return}let a=mb.copy(this.strikeT);e.root.worldToLocal(a);let o=hb.copy(this.foeChest);e.root.worldToLocal(o);let s=e.hold?.hi??.87,c=$.pivotR+$.pivotPad,l=gb.copy(Z).sub(a),u=e=>{yb.setFromAxisAngle(t,e),_b.copy(l).applyQuaternion(yb).add(a),vb.copy(this.bDir).applyQuaternion(yb);let n=0,r=Math.max(.14,-l.dot(this.bDir));for(let e=0;e<=10;e++){let t=r+(s-r)*e/10,i=_b.x+vb.x*t-o.x,a=_b.z+vb.z*t-o.z,l=_b.y+vb.y*t-o.y;Math.abs(l)>.4||(n=Math.max(n,c-Math.hypot(i,a)))}return n},d=0;if(n<=0&&this.pivotWas)d=this.pivotTh;else if(u(0)>0){let e=u(0);for(let t=1;t<=18&&e>0;t++)for(let n of[1,-1]){let r=n*t*$.pivotMost/18,i=u(r);(i<e-1e-4||i<=0&&e>0)&&(e=i,d=r)}}if(!i)d*=r;else if(n>0&&this.pivotWas){let e=$.pivotRate*n;d=this.pivotTh+Math.max(-e,Math.min(e,d-this.pivotTh)),this.pivotTh=d}n>0&&(this.pivotTh=d,this.pivotWas=!0),!(Math.abs(d)<1e-4)&&(yb.setFromAxisAngle(t,d),Z.copy(l).applyQuaternion(yb).add(a),this.bDir.applyQuaternion(yb).normalize())}holdClear(e,t){let n=this.m,r=this.kicHand;if(r<0)return!1;n.root.updateMatrixWorld(!0),e.root.updateMatrixWorld(!0);let i=n.hold?.hi??.87,a=e.hold?.hi??.87,o=Ab;for(let e=0;e<=24;e++)n.sword.localToWorld(o[e].set(0,.14+(i-.14)*e/24,0));let s=1e9,c=-1;for(let t=0;t<=16;t++){e.sword.localToWorld(wy.set(0,a*t/16,0));for(let e=0;e<=24;e++){let t=o[e].distanceTo(wy);t<s&&(s=t,c=e)}}if(s>$.onGuard||c<=0)return this.holdTh=0,this.kicHold&&(tx(n,r,this.kic,0),n.root.updateMatrixWorld(!0)),!1;n.upper[r].getWorldPosition(Ob);let l=wb.copy(o[c]).sub(Ob);if(l.lengthSq()<1e-6)return!0;l.normalize(),e.sword.localToWorld(Eb.set(0,0,0)),e.sword.localToWorld(Tb.set(0,a,0));let u=Tb.sub(Eb).normalize(),d=Gb(n,r,By(n)),f=By(e),p=$.pad,m=Eb.copy(o[24]).sub(o[0]).normalize(),h=Math.acos(Math.min(1,Math.abs(m.dot(u)))),g=Math.min(h,$.holdX),_=n=>{kb.setFromAxisAngle(l,n);let r=0,i=0;for(let e=0;e<=24;e++)jb[e].copy(o[e]).sub(Ob).applyQuaternion(kb).add(Ob),r=Math.max(r,Wb(d,jb[e],p,!0));for(let t=c;t<=24;t++)i=Math.max(i,Uy(e,jb[t],0,-1,Ey,f));let a=Math.acos(Math.min(1,Math.abs(Db.copy(jb[24]).sub(jb[0]).normalize().dot(u))));return 20*r+20*Math.max(0,i-t)+(a<g-.001?5*(g-a):0)+.02*Math.abs(n)+.05*Math.abs(n-this.holdTh)},v=0,y=_(0);for(let e=1;e<=30;e++)for(let t of[1,-1]){let n=t*e*$.holdMost/30,r=_(n);r<y-1e-6&&(y=r,v=n)}return this.holdTh=v,Math.abs(v)>=1e-4&&(ky.setFromAxisAngle(l,v),db(n,r,ky),n.root.updateMatrixWorld(!0),n.chest.getWorldQuaternion(Mb),this.kic.arm.copy(Mb).invert().multiply(ky).multiply(Mb)),!0}offRival(e,t){let n=this.m,r=this.kicK>=0?this.kicK:this.kicHand;if(r<0)return;n.root.updateMatrixWorld(!0),e.root.updateMatrixWorld(!0);let i=By(e),a=n.hold?.hi??.87,o=e=>{for(let t=0;t<=24;t++)n.sword.localToWorld(e[t].set(0,.14+(a-.14)*t/24,0));return e},s=t=>{let n=0;for(let r of t)n=Math.max(n,Uy(e,r,0,-1,Ey,i));return n},c=o(Ab),l=s(c);if(l<=t+1e-4)return;let u=0,d=1e9,f=-1;for(let t=0;t<=12;t++){e.sword.localToWorld(wy.set(0,.14+((e.hold?.hi??.87)-.14)*t/12,0));for(let e=0;e<=24;e++){let t=c[e].distanceTo(wy);t<d&&(d=t,f=e)}}if(d<$.onGuard&&f>0){n.upper[r].getWorldPosition(ob);let e=Dy.copy(c[f]).sub(ob).normalize(),i=0,a=l;for(let n of[.05,.1,.16,.23,.31,.4,.5,.62,.75,.9]){if(n>$.rivMost)break;for(let t of[1,-1]){ky.setFromAxisAngle(e,t*n);for(let e=0;e<=24;e++)jb[e].copy(c[e]).sub(ob).applyQuaternion(ky).add(ob);let r=s(jb);r<a-1e-4&&(a=r,i=t*n)}if(a<=t+1e-4)break}if(i&&db(n,r,ky.setFromAxisAngle(e,i)),a<=t+1e-4)return;u=Math.abs(i)}let p=u;for(let o=0;o<8;o++){let o=0,s=0;for(let t=0;t<=16;t++){Ty.set(0,.14+(a-.14)*t/16,0),n.sword.localToWorld(Ty);let r=Uy(e,Ty,0,-1,Ey,i);r>o&&(o=r,Oy.copy(Ey),s=t)}if(o<=t+1e-4||p>=$.rivMost-1e-4)break;Ty.set(0,.14+(a-.14)*s/16,0),n.sword.localToWorld(Ty),n.upper[r].getWorldPosition(wy),Dy.copy(Ty).sub(wy);let c=Dy.length();if(c<.001||(Oy.addScaledVector(Dy,-Oy.dot(Dy)/(c*c)),Oy.lengthSq()<1e-8))break;let l=Math.min($.rivMost-p,Math.atan2(o-t+.002,c));ky.setFromAxisAngle(Ey.crossVectors(Dy,Oy).normalize(),l),db(n,r,ky),p+=l}}accSnap=null;accIn=[0,0];accOut=[0,0];strikeT=new L;strikeMode=0;get strikeComing(){return this.strikeMode===1}strikeFar=1;strikeNear=.5;strikeG=new L;strikeSq=1;strikeMeet=-1;sweepFrom=new L;strikeOn(e,t,n,r=1,i=.5,a=1,o=-1){this.strikeMode=e,this.strikeMeet=o,e&&(this.strikeT.copy(t),this.strikeG.copy(n),this.strikeFar=r,this.strikeNear=i,this.strikeSq=a)}pull0=new L;carryD=new L;sWant=new L;sPull=new L;sOn=!1;nudge=new L;nudgeHand=1;aimT=new L;aimR=0;aimStab=!1;aimOn=!1;aimW=0;aimAt(e,t=0,n=!1){e?(this.aimT.copy(e),this.aimR=t,this.aimStab=n,this.aimOn=!0):this.aimOn=!1}meetShield(e){e?(this.sWant.copy(e),this.sOn=!0):this.sOn=!1}kickAt(e,t,n=!1){e&&t?(this.kT.copy(e),this.kN.copy(t),this.kOn=!0,this.kBoard=n):this.kOn=!1}kT=new L;kN=new L;kOn=!1;kBoard=!1;kBall=new L;kQ=new H;kSlide=0;kThrust=0;kickPlan(e,t,n,r){let i=this.m,a=e.clip===`gkick`,o=eh(Math.max(0,Math.min(1,(t.kick[2]-df)/(ff-df))));if(dv.set(t.kick[0],t.kick[1],-t.kick[2]),xv.setFromAxisAngle(mv.set(1,0,0),uv),this.kOn){let t=this.kT.x-e.x,i=this.kT.z-e.z;fv.set(t*n-i*r,this.kT.y,t*r+i*n),pv.set(this.kN.x*n-this.kN.z*r,this.kN.y,this.kN.x*r+this.kN.z*n).normalize()}else fv.set(t.kick[0],t.kick[1],-t.kick[2]-.15),pv.set(0,0,1);hv.set(0,1,0).addScaledVector(pv,-pv.y),hv.lengthSq()<1e-4&&hv.set(0,0,-1),hv.normalize().negate(),mv.crossVectors(pv,hv).normalize(),hv.crossVectors(mv,pv),wv.makeBasis(mv,pv,hv),Cv.setFromRotationMatrix(wv),gv.copy(fv).addScaledVector(pv,av),_v.copy(iv).applyQuaternion(Cv).add(gv),Z.set(V.hipX,-V.hipDrop,0).applyMatrix4(i.hips.matrix),vv.copy(_v).sub(Z),yv.set(vv.x,0,vv.z);let s=0,c=0;if(yv.lengthSq()>1e-6){yv.normalize();let e=tv*ov,t=this.kOn?a?bS.on?xC[1]:lv:cv:0;s=Math.min(a&&bS.on?xC[0]:sv,Av(vv,yv,e)),vv.addScaledVector(yv,-s),c=Math.min(t,Av(vv,yv,e))}let l=a&&bS.on?eh(Math.max(0,Math.min(1,e.u)))*(1-eh(Math.max(0,Math.min(1,(e.u-SC[0])/SC[1])))):o;if(this.kThrust=s*l,this.kSlide=c*l,s>0&&(i.hips.position.addScaledVector(yv,s*l),i.hips.updateMatrix()),c>0&&(gv.addScaledVector(yv,-c*l),i.root.position.x+=(yv.x*n+yv.z*r)*c*l,i.root.position.z+=(-yv.x*r+yv.z*n)*c*l),bv.copy(nv).applyQuaternion(xv).add(dv),bv.lerp(gv,o),this.kQ.slerpQuaternions(xv,Cv,o),this.kBall.copy(nv).applyQuaternion(this.kQ).negate().add(bv),this.kOn&&this.kBoard&&o>0){kv.copy(fv),c>0&&kv.addScaledVector(yv,-c*o);let e=9;for(let t of Ev)e=Math.min(e,Ov.copy(t).applyQuaternion(this.kQ).add(this.kBall).sub(kv).dot(pv));e<Dv&&this.kBall.addScaledVector(pv,Dv-e)}return!0}carried=!1;carry(e){if(!e){this.carried=!1;return}this.carried||=(this.pull0.copy(this.pull),!0),this.carryD.copy(e)}pullLen(){return this.pull.length()}fixL=new L;fixD=new L(0,1,0);fixW=0;fixOn=!1;bindFix(e,t){if(!e||!t){this.fixOn=!1;return}let n=vx.copy(this.m.root.quaternion).invert();this.fixL.copy(e).sub(this.m.root.position).applyQuaternion(n),this.fixD.copy(t).applyQuaternion(n).normalize(),this.fixOn=!0}fixing(){return this.fixW}hitDir=``;struck(e,t=1,n=null){this.hitDir=e,this.hitK=t,this.shiver=t,this.key=``,this.reactIn=n}reactIn=null;react=null;joltT=9;joltK=0;beat(e,t=1){this.beatT=0,this.beatS=e===`right`?1:e===`left`?-1:0,this.beatHigh=e===`high`,this.beatK=Math.min(cx.most,1+cx.more*Math.max(0,t-1))}beatK=1;opened(e,t){this.openT=0,this.openSecs=Math.max(.2,t),this.openS=e===`left`?1:e===`right`||this.hits%2?-1:1}openT=9;openSecs=.5;openS=1;opening(e){let t=this.openT,n=this.openSecs*lx.hold,r=t<lx.in?eh(t/lx.in):t<n?1:1-eh((t-n)/(this.openSecs-n)),i=this.openS;e.rh[0]+=i*lx.wide*r,e.rh[1]+=lx.up*r,e.rh[2]-=lx.back*r,e.blade[1]+=lx.blade*r,e.chest[0]+=i*lx.turn*r,e.head[0]+=i*lx.head*r,e.hip[2]-=lx.weight*r}beatT=9;beatS=0;beatHigh=!1;beaten(e){let t=this.beatT,n=t<sx.in?eh(t/sx.in):t<sx.hold?1:1-eh((t-sx.hold)/(sx.secs-sx.hold)),r=this.beatS;n*=this.beatK,e.rh[2]-=sx.back*n,e.rh[1]+=(this.beatHigh?-sx.up:sx.up)*n,e.rh[0]-=r*sx.across*n,e.blade[1]+=sx.blade*n,e.chest[0]-=r*sx.turn*n,e.hip[2]-=sx.weight*n}jolt(e){this.joltT=0,this.joltK=e,this.ward.v[0]+=e*30,this.shiver=.5*e}shieldShake(e,t,n,r=``){if(!(dS.k>0)||this.off.has(`shield`))return;let i=Math.hypot(t,n)||1;this.shk.t=0,this.shk.k=e*dS.k,this.shk.x=t/i,this.shk.z=n/i,this.shk.side=r===`left`?1:r===`right`?-1:0,this.shk.up=r===`high`?-1:r===`thrust`?0:.5,this.shk.secs=dS.secs+dS.more*Math.max(0,Math.min(1,e-1))}shk={t:9,k:0,x:0,z:1,secs:0,side:0,up:.5};shakeShield(e){let t=this.shk,n=dS,r=this.m;if(e>0&&t.t<9&&(t.t+=e),this.shook[0]=this.shook[1]=0,t.t>=t.secs||this.off.has(`shield`)||!r.shield.visible)return;let i=t.t,a=Math.exp(-i/n.tau)*Math.min(1,(t.secs-i)/.08),o=Math.atan(n.w*n.tau)/n.w,s=a*(1-Math.cos(n.w*i))/2/Math.exp(-Math.PI/n.w/n.tau),c=n.push*t.k*s,l=n.lean*t.k*s,u=n.tilt*t.k*a*Math.sin(n.w*i)/(Math.exp(-o/n.tau)*Math.sin(n.w*o)),d=n.roll*t.k*a*Math.sin(n.w*i-.9),f=n.buzz*t.k*Math.exp(-i/n.buzzTau)*Math.sin(2*Math.PI*n.buzzHz*i);_S.copy(r.root.quaternion).invert();let p=pS.set(t.x,0,t.z).applyQuaternion(_S);p.y=0,p.normalize();let m=r.upper[0],h=r.fore[0],g=r.hand[0],_=r.shield;mS.copy(_.position),vS.copy(_.quaternion);let v=mS.x,y=mS.y,b=mS.z,x=vS.clone();if(hS.copy(h.position),gS.copy(g.position),c>1e-4&&(mS.crossVectors(Q.set(0,1,0),p).multiplyScalar(t.side*n.across).add(p).addScaledVector(Q,t.up*n.rise).normalize(),Wv.copy(hS).addScaledVector(mS,c*.75),Gv.copy(gS).addScaledVector(mS,c),_S.setFromUnitVectors(Z.copy(hS).sub(m.position).normalize(),jv.copy(Wv).sub(m.position).normalize()),m.quaternion.premultiply(_S),vS.setFromUnitVectors(Z.copy(gS).sub(hS).normalize(),jv.copy(Gv).sub(Wv).normalize()),h.position.copy(Wv),h.quaternion.premultiply(vS),g.position.copy(Gv),g.quaternion.premultiply(vS),_.position.sub(hS).applyQuaternion(vS).add(Wv),_.quaternion.premultiply(vS)),_S.setFromAxisAngle(Z.crossVectors(Q.set(0,1,0),p).normalize(),u),vS.setFromAxisAngle(p,d*(t.side||1)),_.quaternion.premultiply(vS.multiply(_S)),Math.abs(f)>1e-4&&_.quaternion.multiply(_S.setFromAxisAngle(mS.set(.35,0,1).normalize(),f)),l>1e-4){_S.setFromAxisAngle(Z.crossVectors(Q.set(0,1,0),p).normalize(),l);let e=hS.set(0,V.waist,0).applyQuaternion(r.hips.quaternion).add(r.hips.position),t=[r.upper[0],r.upper[1],r.fore[0],r.fore[1],r.hand[0],r.hand[1],_,...this.off.has(`pauldrons`)?[]:r.pauldron];for(let n of t)n.position.sub(e).applyQuaternion(_S).add(e),n.quaternion.premultiply(_S);vS.copy(r.hips.quaternion).invert().multiply(_S).multiply(r.hips.quaternion),r.chest.quaternion.premultiply(vS),r.chest.updateMatrix()}this.shook[0]=Math.hypot(_.position.x-v,_.position.y-y,_.position.z-b),this.shook[1]=_.quaternion.angleTo(x)}shook=[0,0];hitK=1;trunk=LC(3);skull=LC(3);shove=LC(2);ward=LC(1);recoil=LC(3);lagC=LC(3);lagB=LC(3);lagO=LC(3);lagOn=!1;held=!1;armKeep=0;armPlan=!1;easeT=9;shiver=0;stilled=!1;flourT=9;flourS=0;flourK=0;limpOn=!1;limb=[new L,new L];limbV=[new L,new L];lastX=0;lastZ=0;repelled(e,t){let n=t===`left`?-1:t===`right`?1:this.hits%2?-1:1;this.recoil.v[0]+=n*e*15,this.recoil.v[1]+=e*13,this.recoil.v[2]+=e*12}flourish(e,t){this.flourT=0,this.flourS=e===`left`?-1:+(e===`right`),this.flourK=t}thrown(e,t){let n=zC[e]??zC[``],r=BC[e]??BC[``],i=e?1:this.hits%2?-1:1;for(let e=0;e<3;e++){let r=n[e]*t*(e===1?1:i);this.trunk.v[e]+=r*21,this.skull.v[e]+=r*12}let a=this.m.hold?.grip,o=!this.bare&&(a===`two`||a===`pole`),s=Ve.on&&!o?Ze.shove:1;this.shove.v[0]+=r[0]*t*s,this.shove.v[1]+=r[1]*t*s}phys(e,t,n){let r=this.time,i=e.state,a=this.bare?`shield`:this.m.hold?.grip??`shield`,o=a===`shield`||a===`pair`,s=(a===`two`||a===`pole`)&&!this.bare;if(s||!this.lagOn||i===`block`||i===`bind`||i===`down`||i===`kneel`||i===`pickup`||i===`dodge`){for(let e=0;e<3;e++)this.lagC.p[e]=t.chest[e],this.lagB.p[e]=t.blade[e],this.lagO.p[e]=t.off[e],this.lagC.v[e]=this.lagB.v[e]=this.lagO.v[e]=0;this.lagOn=!0}else if(n>0){let r=i===`attack`&&e.hitU>0;if(this.held?this.easeT=0:this.easeT+=n,this.held)for(let e=0;e<3;e++)this.lagB.v[e]=this.lagC.v[e]=this.lagO.v[e]=0;else if(this.easeT<ix){let e=1-Math.exp(-n*rx);for(let n=0;n<3;n++)this.lagB.p[n]+=(t.blade[n]-this.lagB.p[n])*e,this.lagC.p[n]+=(t.chest[n]-this.lagC.p[n])*e,this.lagO.p[n]+=(t.off[n]-this.lagO.p[n])*e,this.lagB.v[n]=this.lagC.v[n]=this.lagO.v[n]=0}else RC(this.lagC,24,r?.9:.42,n,t.chest),RC(this.lagB,30,r?1:.36,n,t.blade),RC(this.lagO,30,r?1:.36,n,t.off)}for(let e=0;e<3;e++)t.chest[e]=this.lagC.p[e],t.blade[e]=this.lagB.p[e],t.off[e]=this.lagO.p[e];let c=i===`kneel`&&(this.deathRec&&e.clip!==`fall`||this.lieDead),l=i===`kneel`&&!c,u=l&&e.clip!==`fall`;if(n>0)this.shiver=0,RC(this.trunk,l||c?7.5:12.5,l||c?.24:.3,n),RC(this.skull,l||c?5.5:8.5,l||c?.2:.28,n),RC(this.shove,10,.5,n),RC(this.ward,22,.26,n),RC(this.recoil,13,.34,n);else if(this.stilled&&this.shiver>0){let e=Math.sin(performance.now()*.11)*Math.min(1.3,this.shiver);t.hip[0]+=.012*e,t.chest[0]+=.04*e,t.chest[2]+=.02*e,t.head[2]-=.04*e}let d=this.trunk.p[0],f=Math.max(-.3,this.trunk.p[1]),p=this.trunk.p[2],m=Math.hypot(d,f,p);if(m>1e-4&&i!==`down`){let e=s?.35*f:f;t.chest[0]+=d,t.chest[1]+=e,t.chest[2]+=p,t.hipRot[0]+=.3*d,t.hipRot[1]+=.3*e,t.hipRot[2]+=.35*p,t.hip[1]-=.12*m,t.hip[0]+=this.shove.p[0],t.hip[2]+=this.shove.p[1];for(let e=0;e<3;e++)t.head[e]+=this.skull.p[e]-.6*this.trunk.p[e];o&&!l&&(t.rh[0]+=.3*m,t.rh[1]+=.12*m,t.lh[0]-=.22*m,t.blade[0]+=.5*m)}let h=this.ward.p[0];Math.abs(h)>1e-4&&(i===`block`||i===`free`||i===`bind`)&&(e.shielded?(t.lh[2]-=.13*h,t.lh[1]-=.05*h,t.lh[0]+=.03*h,t.shield[1]+=.3*h,t.shield[0]+=.12*h):(t.rh[2]-=.09*h,t.rh[1]-=.03*h,t.blade[1]+=.2*h),t.chest[1]-=.12*h,t.head[1]+=.08*h,t.chest[0]+=.06*h,t.hip[2]-=.09*h,t.hip[1]-=.05*Math.max(0,h),t.hipRot[1]-=.08*h,this.joltK>.9&&h>0&&((t.homeL[1]<t.homeR[1]?t.homeL:t.homeR)[1]-=.14*h));let g=this.recoil.p[0],_=this.recoil.p[1],v=this.recoil.p[2];if(Math.abs(g)+Math.abs(_)+Math.abs(v)>1e-4&&i!==`down`&&!l&&(t.blade[0]+=.9*g,t.blade[1]+=.5*Math.abs(_),t.blade[2]-=.3*_,t.rh[0]+=.12*g,t.rh[1]+=.08*_,t.rh[2]-=.15*_,t.chest[0]+=.28*g,t.chest[1]-=.14*v,t.head[1]-=.08*v,t.head[0]-=.12*g,t.hip[2]-=.07*v,t.hip[1]-=.035*Math.abs(v),t.hipRot[2]+=.08*g,t.hip[0]+=.04*g,o&&(t.lh[0]-=.1*Math.abs(v),t.lh[1]-=.06*v)),this.flourT+=n,this.flourT<.46&&(i===`block`||i===`free`)){let n=this.flourT/.46,r=Math.sin(Math.PI*Math.min(1,n*1.25))*this.flourK,i=this.flourS||.6;t.hip[2]+=.08*r,t.hip[1]-=.05*r,t.hipRot[0]+=.14*i*r,t.chest[0]+=.3*i*r,t.head[0]-=.22*i*r,t.chest[1]+=.07*r,e.shielded&&o&&(t.lh[0]+=.1*i*r,t.lh[2]+=.07*r,t.shield[0]+=.5*i*r,t.rh[2]-=.12*r,t.rh[1]+=.1*r,t.blade[2]+=.5*r,t.blade[1]-=.2*r)}if(!l)this.limpOn=!1;else{let i=eh(Math.min(1,e.st/.3)),a=Math.cos(e.yaw),o=Math.sin(e.yaw);WC.copy(this.qChest).invert();for(let r=0;r<2;r++){let s=r===0?-1:1,c=r===0?t.lh:t.rh,l=this.limb[r],u=this.limbV[r];if(UC.set(s*V.shoulderX,V.shoulderY,0).applyMatrix4(this.mChest),!this.limpOn)KC(l,c).applyQuaternion(this.qChest).add(UC),u.set(this.shove.v[0]*2+s*.6,1.2,-this.shove.v[1]*2);else if(n>0){let t=Math.max(-.2,Math.min(.2,e.x-this.lastX)),r=Math.max(-.2,Math.min(.2,e.z-this.lastZ));l.x-=t*a-r*o,l.z-=t*o+r*a;let i=Math.max(1,Math.ceil(n*240)),c=n/i;for(let e=0;e<i;e++){u.y-=9.8*c,u.multiplyScalar(Math.exp(-2.2*c)),l.addScaledVector(u,c),HC.copy(l).sub(UC);let e=HC.length();if(e>VC||e<.22){let t=e>VC?VC:.22;HC.multiplyScalar(1/(e||1)),l.copy(UC).addScaledVector(HC,t);let n=u.dot(HC);e>VC==n>0&&u.addScaledVector(HC,-n)}HC.copy(l).applyMatrix4(this.invChest),HC.y<V.shoulderY&&HC.x*s<.21&&(HC.x=s*.21,l.copy(HC).applyMatrix4(this.mChest)),l.y<.07&&(l.y=.07,u.y<0&&(u.y*=-.15),u.x*=Math.exp(-12*c),u.z*=Math.exp(-12*c))}}HC.copy(l).sub(UC).applyQuaternion(WC),c[0]+=(HC.x-c[0])*i,c[1]+=(HC.y-c[1])*i,c[2]+=(-HC.z-c[2])*i,r===1&&(HC.normalize(),UC.set(0,-.8,0).applyQuaternion(WC),HC.add(UC).normalize(),t.blade[0]+=(HC.x-t.blade[0])*i*.85,t.blade[1]+=(HC.y-t.blade[1])*i*.85,t.blade[2]+=(-HC.z-t.blade[2])*i*.85)}if(this.limpOn=!0,u){let n=eh(Math.min(1,Math.max(0,(e.st-1.15)/.5))),a=Math.sin(r*5.4);t.head[1]+=.26*i,t.chest[1]+=.1*i,t.chest[1]+=.06*n*a,t.hip[1]+=.012*n*a,t.head[1]+=.035*n*Math.sin(r*5.4-.6)}else e.st>.9&&(t.chest[1]+=.035*Math.sin(r*4.6))}this.lastX=e.x,this.lastZ=e.z}rocked(e){if(!uS.on)return;let t=this.hits++%2?-1:1;this.ward.v[0]+=e*18,this.trunk.v[0]+=t*.08*e*21,this.trunk.v[1]-=.16*e*21,this.trunk.v[2]+=t*.06*e*21,this.skull.v[1]-=.14*e*12,this.skull.v[0]-=t*.1*e*12,this.shove.v[1]-=1.1*e}cock=new L;cocked=!1;heft(e,t){let n=this.book.guard,r=this.m.hold?.grip??`shield`,i=r===`shield`||r===`pair`,a=e.weight??1,o=+!!i,s=i?1:.35,c=Math.max(.3,Math.min(1.15,.7+.9*(a-1)))*(e.heavy?1.35:1),l=e.state===`charge`?e.u/.85:e.u;if(l<1){let e=eh(Math.min(1,l/.85));t.hip[2]-=.08*c*e*(i?1:.6),t.hip[1]-=.07*c*e*s,t.hip[0]+=.03*c*e*s,t.chest[0]+=(t.chest[0]-n.chest[0])*.55*c*e*o,t.hipRot[0]+=(t.hipRot[0]-n.hipRot[0])*.4*c*e*o,t.chest[1]-=.06*c*e*o,this.cock.set(t.blade[0],t.blade[1],t.blade[2]),this.cocked=!0;return}if(l>=1&&this.given(e,t,i),l<2){let n=l-1,r=Math.sin(Math.PI*Math.min(1,n*1.1)),a=Math.max(0,1-n*2.5);if(t.hip[2]+=(.12*c*r-.08*c*Math.max(0,1-n*3))*(i?1:.5),t.hip[1]-=(.07*c*a+.05*c*r)*s,t.hip[0]+=.03*c*a*s,t.hipRot[1]+=.12*c*r*o,t.chest[1]+=.12*c*r*o,t.homeL[1]+=.16*c*eh(Math.min(1,n*2.5)),this.cocked&&e.hitU===0&&n<.4){let e=Math.min(.75,.7*c)*(1-n/.4)**2;for(let n=0;n<3;n++)t.blade[n]+=(this.cock.getComponent(n)-t.blade[n])*e*o}return}let u=Math.min(1,l-2),d=1-eh(u);if(Lt.on){let r=Math.sign(t.chest[0]-n.chest[0])||1,o=e.hitU===0,s=u<.45?Math.sin(Math.PI*u/.45):0,l=o?u<.2?u/.2:u<.5?1:1-eh((u-.5)/.5):0,d=(mx.past*(o?1:mx.landed)*s+mx.miss*l)*Math.min(1.4,c/.7),f=i&&o?1-Math.min(1,Math.max(.15,Math.min(.85,(a-.8)*1.4))*(e.heavy?1.2:1)*l*1.6):1,p=i?1:px;t.chest[0]+=r*d*p*f,t.hipRot[0]+=r*d*mx.hips*p*f}let f=u<.15?u/.15:u<.5?1:1-eh((u-.5)/.5),p=u>.45?Math.sin(Math.PI*Math.min(1,(u-.45)/.55)):0;if(t.homeL[1]+=.16*c*d,t.hip[2]+=.1*c*d*d,t.hipRot[1]+=.1*c*d*d*o,t.hip[1]-=.05*c*p,t.chest[1]-=.05*c*p*o,e.hitU===0){let r=Math.max(.15,Math.min(.85,(a-.8)*1.4))*(e.heavy?1.2:1);if(i&&(t.blade[1]+=(-.92-t.blade[1])*Math.min(1,r*f),t.rh[1]-=.1*r*f,t.rh[2]+=.06*r*f),t.chest[0]+=(t.chest[0]-n.chest[0])*.25*c*f*o,t.hip[2]+=.06*c*f,t.hipRot[1]+=.08*c*f*o,t.hipRot[2]+=.05*c*f*o,i)for(let e=0;e<3;e++)t.rh[e]+=(t.rh[e]-n.rh[e])*.12*c*f;if(yS.on){let e=t.homeL[1]<t.homeR[1]?t.homeL:t.homeR;e[1]+=.34*Math.min(1,c)*f}}}aimBlade(e){X.copy(this.aimT),this.m.root.worldToLocal(X),X.sub(e);let t=X.length();if(t<1e-4)return;X.divideScalar(t),X_.copy(this.bDir).addScaledVector(X,-this.bDir.dot(X)),X_.lengthSq()<1e-6&&X_.set(0,1,0).addScaledVector(X,-X.y),X_.normalize();let n=this.aimStab?0:Math.asin(Math.min(1,this.aimR/t));Y_.copy(X).multiplyScalar(Math.cos(n)).addScaledVector(X_,Math.sin(n)),this.bDir.lerp(Y_,eh(this.aimW)).normalize()}giveT=9;giveM=0;give(e){Lt.on&&uS.on&&(this.giveT=0,this.giveM=e)}given(e,t,n){let r=this.giveT;if(!Lt.on||r>.12)return;let i=this.giveM*(r<.03?r/.03:1-eh((r-.03)/.09));n?(t.rh[2]-=i,t.rh[1]+=.3*i,t.blade[1]+=2.4*i,t.chest[1]-=.8*i):(t.hip[2]-=.6*i,t.hipRot[1]-=.5*i)}hipY=NaN;weigh(e,t,n){if(this.override){this.hipY=NaN;return}if(IC.has(e.state)&&!this.cine&&(e.state!==`attack`||e.clip!==`gkick`)&&e.clip!==`buckle`){let e=(e,t)=>t*Math.tanh(e/t);t.hip[1]<FC.stand&&(t.hip[1]=FC.stand-e(FC.stand-t.hip[1],FC.low));let n=this.m.hold?.grip,r=!this.bare&&(n===`two`||n===`pole`),i=r?0:t.hipRot[1]+t.chest[1],a=r?0:t.hipRot[2]+t.chest[2];if(Math.abs(i)>1e-4){let n=e(i,i>0?FC.fwd:FC.back)/i;t.hipRot[1]*=n,t.chest[1]*=n}if(Math.abs(a)>1e-4){let n=e(a,FC.side)/a;t.hipRot[2]*=n,t.chest[2]*=n}}if(Number.isNaN(this.hipY))this.hipY=t.hip[1];else if(n>0){let r=e.state===`down`||e.state===`kneel`||e.clip===`buckle`;this.hipY=Math.max(this.hipY-(r?FC.fall:FC.sink)*n,Math.min(this.hipY+FC.rise*n,t.hip[1]))}t.hip[1]=this.hipY}bounceT=9;bounceK=0;bounce(e){this.bounceT=0,this.bounceK=e,uS.on&&(this.recoil.v[1]+=e*7,this.recoil.v[2]+=e*6)}missT=9;missK=0;miss(e){this.missT=0,this.missK=e}parry(){this.parryT=0}dare(e=0){this.dareT=-e}get book(){return this.bare?rh.shield:rh[this.m.hold?.book??this.m.hold?.grip??`shield`]}bare=!1;detach(e){this.off.add(e)}attachAll(){this.off.clear()}reset(e){this.key=``,this.mc2&&(this.mc2.w=0),this.bare=!e.armed,this.swivel[0]=this.swivel[1]=0,this.out=0,this.fadeT=1,this.drop=0,this.sway=0,this.hipY=NaN,this.fixW=0,this.fixOn=!1,this.lagOn=this.limpOn=!1,this.shiver=0,this.flourT=9,sS.on=!1,this.prone=!1;for(let e of[this.trunk,this.skull,this.shove,this.ward,this.recoil])e.p.fill(0),e.v.fill(0);this.pick(e,this.target),Zm(this.pose,this.target),Zm(this.from,this.target),this.key=e.state+`:`+e.clip;for(let t=0;t<2;t++){let n=this.feet[t],r=t===0?this.pose.homeL:this.pose.homeR,i=Math.cos(e.yaw),a=Math.sin(e.yaw),o=r[0],s=-(r[1]+ev);n.x=e.x+o*i+s*a,n.z=e.z-o*a+s*i,n.yaw=e.yaw-r[2],n.planted=!0,n.pitch=0,n.sx=n.x,n.sz=n.z,n.drift=0,n.by=0}this.acc=0,this.rx=e.x,this.rz=e.z,this.ryaw=e.yaw,this.tabF=this.tabB=0,this.rimA[0]=this.rimA[1]=0,Zm(this.work,this.pose),this.tick(e,this.work,e.x,e.z,e.yaw,0,!0),this.keep(),this.slip.length=0,this.maxDrop=0}clear(e,t,n,r=!1){let i=eS(e,this.invChest,this.qChest,ey.chest,t,n)+eS(e,this.inv,this.m.hips.quaternion,ey.hips,t,n);qx.set(0,ey.head[1],0).applyMatrix4(this.mChest);let a=qx.distanceTo(e),o=ey.head[0]+t+(r?.04:0);if(a<o&&(n.addScaledVector(qx.subVectors(e,qx).normalize(),o-a),i+=o-a),r)for(let r=0;r<4;r++){let a=(r<2?this.m.thigh:this.m.shin)[r%2].position,o=(r<2?this.m.shin:this.m.foot)[r%2].position;zv.subVectors(o,a);let s=Math.max(0,Math.min(1,qx.subVectors(e,a).dot(zv)/zv.lengthSq()));qx.copy(a).addScaledVector(zv,s);let c=qx.distanceTo(e),l=ey.thigh+t;c<l&&c>1e-4&&(n.addScaledVector(qx.subVectors(e,qx).normalize(),l-c),i+=l-c)}if(r)for(let r of[-1,1]){qx.set(r*(V.shoulderX+.04),V.shoulderY+.04,0).applyMatrix4(this.mChest);let a=qx.distanceTo(e),o=(this.off.has(`pauldrons`)?ey.shoulder:this.plate)+t;a<o&&(n.addScaledVector(qx.subVectors(e,qx).normalize(),o-a),i+=o-a)}return i}inBody(e,t,n){let r=0;for(let n of[.5,.75,1])r+=this.clear(zv.lerpVectors(e,t,n),ny,Qx);for(let e of[.25,.5,.75])r+=this.clear(zv.lerpVectors(t,n,e),ny,Qx);return r}least(e,t,n){$v(e,t,V.upper,V.fore,n,Yx,Xx);let r=this.inBody(e,Yx,Xx);if(Zx.copy(t).sub(e).normalize(),r>0){for(let i of Kx)if($v(e,t,V.upper,V.fore,Jx.copy(n).applyAxisAngle(Zx,i),Yx,Xx),r=Math.min(r,this.inBody(e,Yx,Xx)),r===0)break}return r}wristOf(e,t){Wx.copy(t).sub(e).normalize(),Wx.addScaledVector(this.bDir,-Wx.dot(this.bDir)),Wx.lengthSq()<1e-6&&(Wx.set(1,0,0).applyQuaternion(this.qChest),Wx.addScaledVector(this.bDir,-Wx.dot(this.bDir))),Wx.normalize()}arm(e,t,n,r,i,a,o){$v(t,n,V.upper,V.fore,r,a,o);let s=0,c=this.inBody(t,a,o);if(Zx.copy(n).sub(t).normalize(),c>0)for(let e of Kx){$v(t,n,V.upper,V.fore,Jx.copy(r).applyAxisAngle(Zx,e),Yx,Xx);let i=this.inBody(t,Yx,Xx);if(i<c-1e-4&&(s=e,c=i,i===0))break}this.swivel[e]+=(s-this.swivel[e])*(i>0?1-Math.exp(-i*14):1),Math.abs(this.swivel[e])>.001&&$v(t,n,V.upper,V.fore,Jx.copy(r).applyAxisAngle(Zx,this.swivel[e]),a,o)}override=null;pick(e,t){if(this.override){Zm(t,this.override);return}let n=this.book;switch(e.state){case`free`:{let r=Math.hypot(e.vx,e.vz),i=e.locked?0:Math.min(1,Math.max(0,(r-3.3)/.8)),a=e.armed?n.guard:n.clips.fists.keys[0][1];if(this.mocap||this.cmuGone){this.stand(e,r,i,t);break}i>0?$m(t,a,n.run,i):Zm(t,a);break}case`charge`:nh(e.armed?this.mocap?U_.mc_heavy:n.clips.heavy:n.clips.hook,e.u,t);break;case`attack`:{let r=e.clip===`quake`?n.clips.sg_cekic?`sg_cekic`:`heavy`:e.clip,i=(this.mocap?U_[oS[r]]:void 0)??(bS.on&&r===`gkick`?n.clips.gkickM:void 0)??n.clips[r]??(e.clip.startsWith(`rp_`)?n.clips.riposte:void 0)??n.clips.l1,a=nx.on&&e===this.accSnap&&e.u===this.accOut[0]&&e.hitU===this.accOut[1],o=a?this.accIn[0]:e.u,s=a?this.accIn[1]:e.hitU;if(_t.on&&uS.on&&e.armed&&!/^(bash|shove|kick|gkick|shoulder|punch|hook)/.test(e.clip)){let t=hx(e),n=Lt.on&&(s>0||this.m.hold?.grip===`two`||this.m.hold?.grip===`pole`)?t+fx:t;e.u=dx(o,e.touch??.5,t,n),e.hitU=s>0?dx(s,e.touch??.5,t,n):s,this.accSnap=e,this.accIn[0]=o,this.accIn[1]=s,this.accOut[0]=e.u,this.accOut[1]=e.hitU}if(Tt.on&&(e.hitKind===1||e.hitKind===3)&&e.hitU>0&&e.u>e.hitU&&e.armed)nh(i,e.u,t);else if(e.hitU>0&&e.u>e.hitU){let n=e.hitKind===2?.26:e.hitKind===3?cS:.1;e.u<2?nh(i,e.hitU-n*Math.sin((e.u-e.hitU)/(2-e.hitU)*Math.PI*.5),t):(nh(i,e.hitU-n,this.reb),$m(t,this.reb,i.keys[i.keys.length-1][1],eh(Math.min(1,e.u-2))))}else nh(i,e.u,t);e.u=o,e.hitU=s;break}case`block`:{if(this.mocap&&e.shielded){nh(U_.mc_block,this.raised?1:Math.min(1,e.st/aS),t);break}let r=e.armed&&!e.shielded&&e.guard?n.clips[`wg_`+e.guard]:void 0;Zm(t,r?r.keys[0][1]:!e.armed&&!e.shielded?n.clips.cover.keys[0][1]:!e.shielded&&this.m.hold?.grip===void 0||!e.shielded&&this.m.hold?.grip===`shield`?n.clips.wblock.keys[0][1]:n.block);break}case`pickup`:nh(n.clips.pickup,e.u,t);break;case`winded`:nh(n.clips.pant,e.u,t);break;case`bind`:{let r=eh(Math.min(1,e.st/.12)),i=Math.sin(e.st*31)*.02,a=Fe.on&&(this.m.hold?.grip??`shield`)===`shield`&&!e.shielded&&e.armed?n.clips.fbind:void 0;Zm(t,a?a.keys[0][1]:(this.m.hold?.grip??`shield`)===`shield`&&e.shielded?n.clips.bind.keys[0][1]:n.block),t.hip[2]+=.07*r+i,t.hip[1]-=.05*r,t.hipRot[1]+=.2*r+i,t.chest[1]+=.1*r;break}case`finish`:if(this.mocap){nh(U_.mc_roar,e.u,t),e.u>.85&&$m(t,t,n.clips.victory.keys[1][1],eh(Math.min(1,(e.u-.85)/.15)));break}if(sS.on){nh(n.clips.victory,Math.min(1,e.u*1.6),t);break}nh(n.clips[`finish_`+(this.m.hold?.grip??`shield`)],e.u,t);break;case`hit`:if(this.react){Zm(t,e.armed?n.guard:n.clips.fists.keys[0][1]),pt(t,this.react,kt(e.u,this.react.heavy));break}if(this.mocap){let n=this.hitClip===`hitR`||this.hitClip===`hit_left`||this.hitClip===`hit_high`;nh(e.hard?n?U_.mc_hardB:U_.mc_hardA:n?U_.mc_hitB:U_.mc_hitA,e.u,t);break}nh(n.clips[e.hard?this.hitClip.replace(/^hitR?/,`hitHard`):this.hitClip]??n.clips.hit,e.u,t);break;case`stagger`:if(e.clip===`buckle`&&n.clips.buckle){nh(n.clips.buckle,kC(e),t);break}e.u>.8?$m(t,n.stagger,n.guard,eh((e.u-.8)/.2)):Zm(t,n.stagger);break;case`down`:{if(e.clip===`face`&&(e.cmu??-1)>=0){Zm(t,n.guard);break}let r=e.clip===`knee`;if(bS.on&&(r?n.clips.downKneeM:n.clips.downM)){nh(r?n.clips.downKneeM:n.clips.downM,EC(e),t);break}nh(r?n.clips.downKnee:n.clips.down,e.u,t);break}case`dodge`:nh(e.clip===`rise`?bS.on&&n.clips.riseM||n.clips.rise:n.clips.dodge,e.u,t);break;case`kneel`:{if(this.lieDead){Zm(t,n.clips.fall.keys[n.clips.fall.keys.length-1][1]);break}let r=this.deadAt(e);if(this.deathRec&&e.clip!==`fall`){this.prone?nh(U_.mc_death2,Math.min(1,r/V_),t):nh(U_.mc_death,Math.min(1,r/B_),t);break}uS.on&&e.clip!==`fall`?nh(n.clips.kneel2,Math.min(1,r/1.15),t):nh(e.clip===`fall`?n.clips.fall:n.clips.kneel,Math.min(1,r/.7),t);break}case`victory`:nh(n.clips.victory,Math.min(1,e.st/.5),t);break;case`feat`:if(e.clip===`dare`){nh(n.clips.dare,Math.min(1,e.u*1.1),t);break}if(this.mocap){nh(U_.mc_roar,e.u,t);break}nh(n.clips.victory,Math.min(1,e.u*1.6),t)}if(this.defT<ay&&e.armed&&(e.state===`block`||e.state===`free`)){let e=n.clips[`wd_`+this.defDir];e&&nh(e,this.defT/ay,t)}}update(e,t){this.bare=!e.armed,t>0&&(this.fixW=Math.max(0,Math.min(1,this.fixW+(this.fixOn?t:-t)/AC)));let n=this.m;this.time+=t,t>0&&(this.stepDt=t),e.state===`kneel`&&SS.on?this.wasState===`kneel`?this.deadT+=t:(this.deadT=0,this.landed=!1,this.lieDead=this.wasState===`down`||this.wasState!==``&&n.hips.position.y<mC):this.lieDead=!1,this.wasState=e.state;let r=e.state+`:`+e.clip;if(r!==this.key&&(uS.on&&(e.state===`hit`||(e.state===`stagger`||e.state===`kneel`||e.state===`down`)&&this.hitDir)&&this.thrown(this.hitDir,(e.state===`hit`?e.hard?1.25:1.1:e.state===`kneel`?.9:.4)*Math.min(Ve.on?Ze.most:1.3,this.hitK)),(e.state===`hit`||e.state===`stagger`||e.state===`kneel`||e.state===`down`&&this.hitDir)&&jg(n,e.state===`hit`?e.hard?1.3:1:1.5),this.react=e.state===`hit`?this.reactIn:null,this.reactIn=null,e.state===`hit`&&(this.hitClip=this.hitDir===`left`||this.hitDir===`right`||this.hitDir===`high`||this.hitDir===`thrust`?`hit_`+this.hitDir:this.hits++%2?`hitR`:`hit`),e.state===`kneel`&&(this.prone=xS.on&&(this.hitDir===`high`||this.hitDir===`right`),this.deathRec&&e.clip!==`fall`&&(sS.on=!0)),this.hitDir=``,Zm(this.from,this.pose),this.fadeT=0,this.fadeDur=Q_[e.state],this.easeT<.05&&(this.fadeDur=Math.max(this.fadeDur,ax)),yS.on&&e.state===`dodge`&&e.clip===`rise`&&(this.fadeDur=.16),bS.on&&e.state===`down`&&(this.fadeDur=.2),this.lieDead&&(this.fadeDur=gC),this.freshIn&&=(this.fadeDur=0,!1),this.key=r,this.raised=!1),ox.on&&e.state===`block`&&e.armed&&!e.shielded){let t=e.guard??``;this.wardG!==null&&t!==this.wardG&&(Zm(this.from,this.pose),this.fadeT=0,this.fadeDur=Math.max(this.fadeDur,ox.fade)),this.wardG=t}else this.wardG=null;if(this.defT+=t,t>0&&e.state===`free`){let n=this.feet[0],r=this.feet[1],i=Math.hypot(e.vx,e.vz)>.3,a=n.planted?r.planted?i?this.gait<.5?.5:1:-1:.5+.45*r.t:.45*n.t;if(a>=0){let e=a-this.gait;e-=Math.floor(e),e<.6&&(this.gait=(this.gait+Math.min(e,t*(n.planted&&r.planted?1.2:6)))%1)}}this.pick(e,this.target),this.carried||(this.fadeT+=t);let i=this.meetHand>=0?this.meetHand:e.guard?n.hold?.grip===`pair`&&n.offhand&&(e.guard===`left`||e.guard===`thrust`)?0:1:this.pullHand;if(i!==this.pullHand&&(this.pullHand=i,this.pull.set(0,0,0)),this.meetW>0&&e.armed){let e=i===0?n.offhand:n.sword;if(yx.set(0,this.meetStrike?Math.max(.15,(n.hold?.at??0)+.15):iy(n.hold),0).applyMatrix4(e.matrixWorld),bx.set(0,n.hold?.hi??.87,0).applyMatrix4(e.matrixWorld),!this.meetStrike&&this.meetPart){let t=iy(n.hold),r=n.hold?.hi??.87;yx.set(0,t+(r-t)*this.meetPart[0],0).applyMatrix4(e.matrixWorld),bx.set(0,t+(r-t)*this.meetPart[1],0).applyMatrix4(e.matrixWorld)}let r=Cx(yx,bx,this.meetA,this.meetB,xx,Sx),a=ge.on&&!this.bare&&(n.hold?.grip===`two`||n.hold?.grip===`pole`)?Math.max(0,r-this.meetStand)/(r||1):1;Sx.sub(xx).multiplyScalar(this.meetW*a);let o=t>0?t:Ve.on&&this.meetStrike?this.stepDt:0;(!this.meetStrike||Ve.on)&&o>0&&Sx.length()>7*o&&Sx.setLength(7*o),ox.on&&this.paused&&!this.meetStrike&&t<=0&&Sx.set(0,0,0),this.pull.add(Sx);let s=this.meetStrike?this.meetGive:oy;this.pull.length()>s&&this.pull.setLength(s),this.pull.sub(this.short),this.meetStrike||this.lean.addScaledVector(this.short,.6*this.meetW),this.lean.y=0,this.lean.length()>(cy.on&&this.sinkOn?cy.lean:sy)&&this.lean.setLength(cy.on&&this.sinkOn?cy.lean:sy),cy.on&&this.sinkOn&&this.mc2&&!this.meetStrike&&t>0&&(this.sink=Math.min(cy.most,Math.max(0,this.sink-this.short.y*cy.k*this.meetW)))}else if(this.carried)this.pull.copy(this.pull0).add(this.carryD),this.pull.length()>oy&&this.pull.setLength(oy);else{let e=t>0?Math.exp(-t*12):1;this.pull.multiplyScalar(e),this.lean.multiplyScalar(e)}!(this.sinkOn&&this.meetW>0&&e.armed)&&t>0&&(this.sink*=Math.exp(-t*cy.back)),this.sOn&&e.shielded?t>0&&(Sx.copy(this.sWant).sub(this.sPull),Sx.length()>7*1.6*t&&Sx.setLength(7*1.6*t),this.sPull.add(Sx)):t>0&&this.sPull.multiplyScalar(Math.exp(-t*10)),this.short.set(0,0,0),$m(this.pose,this.from,this.target,this.fadeDur>0?eh(Math.min(1,this.fadeT/this.fadeDur)):1);let a=this.work;if(Zm(a,this.pose),this.lean.lengthSq()>1e-6&&(xx.copy(this.lean).applyQuaternion(vx.copy(n.root.quaternion).invert()),a.hip[0]+=xx.x,a.hip[2]-=xx.z),this.sink>1e-4&&(a.hip[1]-=this.sink),this.nudge.lengthSq()>1e-10&&(xx.copy(this.nudge).applyQuaternion(vx.copy(n.root.quaternion).invert()),a.hip[0]+=xx.x*ux,a.hip[1]+=xx.y*ux,a.hip[2]-=xx.z*ux),e.limp&&(e.state===`free`||e.state===`block`)){let t=Math.min(1,Math.hypot(e.vx,e.vz)/1.5);a.hipRot[2]+=.07,a.chest[2]-=.05,a.hip[1]-=.02+.05*t*Math.abs(Math.sin(this.time*7))}if(this.parryT>=0&&(this.parryT+=t,Zm(this.tmp,a),$m(a,this.tmp,this.book.parry,Math.sin(Math.min(1,this.parryT/.3)*Math.PI)),this.parryT>.3&&(this.parryT=-1)),this.dareT>-900){this.dareT+=t;let n=e.state===`free`&&Math.hypot(e.vx,e.vz)<.6&&this.dareT<nS;this.dareW+=((n&&this.dareT>0?1:0)-this.dareW)*Math.min(1,t*10),this.dareT>0&&!n&&this.dareW<.01?(this.dareT=-999,this.dareW=0):this.dareW>.001&&(nh(this.book.clips.dare,Math.max(0,this.dareT)/nS,this.reb),Zm(this.tmp,a),$m(a,this.tmp,this.reb,this.dareW))}_t.on&&uS.on&&e.armed&&(e.state===`attack`||e.state===`charge`)&&!/^(bash|shove|kick|gkick|shoulder|punch|hook)/.test(e.clip)?this.heft(e,a):this.cocked=!1,this.beatT<sx.secs&&e.armed&&this.beaten(a),this.openT<this.openSecs&&e.armed&&this.opening(a);let o=this.time,s=Math.cos(e.yaw),c=Math.sin(e.yaw),l=Math.hypot(e.vx,e.vz),u=e.vx*s-e.vz*c,d=-e.vx*c-e.vz*s,f=Math.sin(o*1.9);if((e.state===`free`||e.state===`block`||e.state===`charge`)&&(a.chest[1]+=f*.014,a.rh[1]+=f*.006,a.lh[1]+=f*.005,a.hip[1]+=f*.004,a.blade[0]+=Math.sin(o*1.3)*.03,a.off[0]-=Math.sin(o*1.3+1)*.03),e.state===`free`&&l<.4&&!this.mocap){let e=Math.sin(o*.85),t=Math.sin(o*1.9-.6);a.hip[0]+=e*.016,a.hipRot[2]+=e*.022,a.chest[2]-=e*.018,a.hip[1]-=Math.abs(e)*.006,a.chest[1]+=f*.01,a.rh[1]+=t*.007,a.lh[1]+=t*.008,a.head[0]+=Math.sin(o*.47)*.06,a.shield[0]+=Math.sin(o*.7)*.04}if(this.joltT+=t,this.beatT+=t,this.openT+=t,this.bounceT+=t,this.missT+=t,this.giveT+=t,this.aimW=this.aimOn?Math.min(1,this.aimW+t/lS.inS):Math.max(0,this.aimW-t/lS.outS),t>0&&!this.strikeMode&&(this.strikeW=Math.max(0,this.strikeW-t/(py.on?py.out:fy))),!uS.on&&this.joltT<.5){let t=this.joltK*Math.min(1,this.joltT/.035)*Math.exp(-this.joltT*10);a.hip[2]-=.08*t,a.hip[1]-=.03*t,a.hipRot[1]-=.1*t,a.chest[1]-=.16*t,a.head[1]-=.1*t,e.shielded&&(a.lh[2]-=.12*t,a.lh[1]-=.04*t)}if(this.bounceT<.45&&(e.state===`attack`||e.state===`free`)){let e=this.bounceK*Math.min(1,this.bounceT/.035)*Math.exp(-this.bounceT*9);a.rh[2]-=.2*e,a.rh[1]+=.1*e,a.blade[1]+=.7*e,a.blade[2]-=.3*e,a.chest[0]+=.14*e,a.chest[1]-=.08*e}if(this.missT<.6&&(e.state===`attack`||e.state===`free`)){let e=this.missK*Math.min(1,this.missT/.08)*Math.exp(-this.missT*6);a.hip[2]+=.12*e,a.hip[1]-=.06*e,a.hipRot[1]+=.2*e,a.chest[1]+=.24*e,a.head[1]+=.12*e,a.rh[1]-=.08*e}if(e.state===`stagger`&&e.clip!==`buckle`&&(a.hipRot[2]+=Math.sin(o*5.2)*.1,a.chest[0]+=Math.sin(o*3.4)*.16,a.head[2]+=Math.sin(o*4.1)*.15,a.rh[1]+=Math.sin(o*4.4)*.04,a.hip[0]+=Math.sin(o*2.6)*.03),e.state===`victory`){let e=Math.sin(o*7);a.rh[1]+=e*.035,a.lh[1]+=e*.02,a.hip[1]+=Math.max(0,e)*.02,a.chest[1]-=Math.max(0,e)*.03}if(e.state===`dodge`){let t=bS.on&&e.clip===`rise`?0:yS.on&&e.clip===`rise`?eh(Math.min(1,Math.max(0,(e.u-.45)/.3))):1;a.hipRot[1]+=(.1+e.dodgeF*.32-a.hipRot[1])*t,a.hipRot[2]+=e.dodgeR*.4*t,a.chest[2]+=e.dodgeR*.15*t}let p=Math.max(-1,Math.min(1,d/4.5)),m=Math.max(-1,Math.min(1,u/4.5));if(a.hipRot[1]+=p*.1,a.hipRot[2]+=m*.1,a.chest[1]+=p*.05,this.floor=e.state===`kneel`&&(SS.on||this.mocap&&e.clip!==`fall`)?hC:-9,bS.on&&(e.state===`down`||e.state===`attack`&&e.clip===`gkick`||e.state===`dodge`&&e.clip===`rise`)&&(this.floor=Math.max(this.floor,CC)),this.cine&&this.cineK>0)for(let e in this.cine){let t=this.cine[e],n=a[e];for(let e=0;e<3;e++)n[e]+=(t[e]-n[e])*this.cineK}if(uS.on&&this.phys(e,a,t),yS.on&&this.weigh(e,a,t),SS.on&&e.state===`kneel`&&(!this.landed&&V.hipY+a.hip[1]<=.29&&(this.landed=!0,this.landX=a.hip[0],this.landZ=a.hip[2]),this.landed&&(a.hip[0]=this.landX+(a.hip[0]-this.landX)*_C,a.hip[2]=this.landZ+(a.hip[2]-this.landZ)*_C)),n.root.position.set(e.x,0,e.z),n.root.rotation.y=e.yaw,t>0){this.acc+=t;let n=Math.min(48,Math.floor(this.acc/Z_));for(let r=1;r<=n;r++){let n=Math.max(0,Math.min(1,1-(this.acc-r*Z_)/t));this.keep(),this.tick(e,a,this.rx+(e.x-this.rx)*n,this.rz+(e.z-this.rz)*n,this.ryaw+qC(e.yaw-this.ryaw)*n,Z_,!1)}this.acc-=n*Z_,this.acc>Z_&&(this.acc=0)}this.rx=e.x,this.rz=e.z,this.ryaw=e.yaw;let h=Math.min(1,this.acc/Z_),g=this.odrop+(this.drop-this.odrop)*h,_=this.osway+(this.sway-this.osway)*h;n.hips.position.set(a.hip[0]+_,Math.max(this.floor,V.hipY+a.hip[1]-g),-a.hip[2]),n.hips.rotation.set(-a.hipRot[1],-a.hipRot[0],-a.hipRot[2]),n.hips.updateMatrix();let v=uf.on&&a.kick[1]>.004&&this.kickPlan(e,a,s,c);v||(this.kSlide=0,this.kThrust=0),this.inv.copy(n.hips.matrix).invert();let y=this.ball,b=this.ankle,x=[0,0],S=[0,0],C=0;for(let t=0;t<2;t++){let r=this.feet[t],i=r.ox+(r.x-r.ox)*h,o=r.oz+(r.z-r.oz)*h,l=i-e.x,u=o-e.z;if(y[t].set(l*s-u*c,r.oby+(r.by-r.oby)*h,l*c+u*s),x[t]=r.oyaw+qC(r.yaw-r.oyaw)*h-e.yaw,S[t]=r.opitch+(r.pitch-r.opitch)*h,t===1&&a.kick[1]>.004&&(C=eh(Math.min(1,a.kick[1]/.25)),v?(Sv.setFromEuler(Tv.set(-S[1],x[1],0)),y[1].lerp(this.kBall,C),Sv.slerp(this.kQ,C),x[1]=0,S[1]=0):(y[1].x+=(a.kick[0]-y[1].x)*C,y[1].y+=(a.kick[1]-y[1].y)*C,y[1].z+=(-a.kick[2]-y[1].z)*C,x[1]*=1-C,S[1]+=(-.75-S[1])*C)),this.floor>-9){let e=1;Uv.on&&(Hv.set((t===0?-1:1)*V.hipX,-V.hipDrop,0).applyMatrix4(n.hips.matrix),e=eh(Math.min(1,Math.max(0,(Math.hypot(y[t].x-Hv.x,y[t].z-Hv.z)-.55)/.25))));let r=a.hipRot[1],i=e*eh(Math.min(1,Math.max(0,(Math.abs(r)-.75)/.5)));i>0&&(S[t]+=((r>0?2.6:-1.25)-S[t])*i,y[t].y+=((r>0?.08:.17)-y[t].y)*i,x[t]*=1-i)}t===1&&v&&C>0?b[1].copy(rv).applyQuaternion(Sv).add(y[1]):tS(y[t],x[t],S[t],b[t])}let w=0;for(let e=0;e<2;e++){if(!this.feet[e].planted||e===1&&C>0)continue;Z.set((e===0?-1:1)*V.hipX,-V.hipDrop,0).applyMatrix4(n.hips.matrix);let t=Z.y-b[e].y,r=Math.hypot(Z.x-b[e].x,Z.z-b[e].z),i=tv*.998;w=Math.max(w,r<i?t-Math.sqrt(i*i-r*r):.3)}w>0&&(n.hips.position.y=Math.max(this.floor,n.hips.position.y-Math.min(.3,w)),n.hips.updateMatrix(),this.maxDrop=Math.max(this.maxDrop,g+Math.min(.3,w))),this.inv.copy(n.hips.matrix).invert();let T=this.floor>-9&&Uv.on?eh(Math.min(1,Math.max(0,(Math.abs(a.hipRot[1])-.5)/.4))):0;T>0&&Bv.set(0,0,-1).applyQuaternion(n.hips.quaternion);let E=0,D=0;for(let t=0;t<2;t++){let r=this.feet[t],i=t===0?-1:1;if(Z.set(i*V.hipX,-V.hipDrop,0).applyMatrix4(n.hips.matrix),Kv.set(-Math.sin(x[t])*.6+i*.14,.05,-Math.cos(x[t])*.6-.4),T>0&&Kv.lerp(Vv.copy(Bv).addScaledVector(Hv.set(i*.14,0,0).applyQuaternion(n.hips.quaternion),1),T),t===1&&v&&C>0&&Kv.set(.08,.5*C+.05,-1),$v(Z,b[t],V.thigh,V.shin,Kv,Wv,Gv),Mv.copy(Gv).sub(b[t]),y[t].add(Mv),n.thigh[t].position.copy(Z),Yv(n.thigh[t].quaternion,jv.copy(Wv).sub(Z),Kv),n.shin[t].position.copy(Wv),Yv(n.shin[t].quaternion,jv.copy(Gv).sub(Wv),Kv),n.foot[t].position.copy(y[t]),t===1&&v&&C>0?n.foot[1].quaternion.copy(Sv):n.foot[t].rotation.set(-S[t],x[t],0),r.planted&&!(t===1&&C>0)){let n=e.x+y[t].x*s+y[t].z*c,i=e.z-y[t].x*c+y[t].z*s;r.drift=Math.max(r.drift,Math.hypot(n-r.sx,i-r.sz))}Mv.copy(Wv).applyMatrix4(this.inv);let a=Mv.y+V.hipDrop,o=Mv.z;Mv.x-=i*V.hipX,Mv.y-=V.flapUp-V.hipDrop,Mv.z>0&&(Mv.z*=.2),Yv(n.flap[t].quaternion,Mv,jv.set(0,0,-1));let l=Math.atan2(-o,-a);this.thighA[t]=l,t===0?(E=l,D=-l):(E=Math.max(E,l),D=Math.max(D,-l))}let O=t>0?1-Math.exp(-t*16):1;if(this.tabF+=(Math.max(0,Math.min(1.5,E))*.82-this.tabF)*O,this.tabB+=(Math.max(0,Math.min(1.3,D))*.9-this.tabB)*O,n.tabF.rotation.x=this.tabF,n.tabB.rotation.x=-this.tabB,n.rim)for(let e=0;e<2;e++)this.rimA[e]+=(Math.max(0,Math.min(q_,this.thighA[e])-G_)*K_-this.rimA[e])*O,n.rim[e].rotation.x=this.rimA[e];n.chest.rotation.set(-a.chest[1],-a.chest[0],-a.chest[2]),n.chest.updateMatrix(),n.head.rotation.set(-a.head[1]+(a.hipRot[1]+a.chest[1])*.55,-a.head[0]+(a.hipRot[0]+a.chest[0])*.85,-a.head[2]+(a.hipRot[2]+a.chest[2])*.5),this.mChest.multiplyMatrices(n.hips.matrix,n.chest.matrix),this.qChest.setFromRotationMatrix(this.mChest),Jv.set(0,0,-1).applyQuaternion(this.qChest);let k=n.hold,A=k?.grip??`shield`,j=(A===`two`||A===`pole`)&&!this.bare,ee=k?.at??0;this.invChest.copy(this.mChest).invert();let M=ee;for(let r=0;r<2;r++){let i=1-r,o=i===0?-1:1,s=i===0?a.lh:a.rh;qv.set(o*V.shoulderX,V.shoulderY,0).applyMatrix4(this.mChest),i===0&&j?Z.copy(this.rHand).addScaledVector(this.bDir,M):KC(Z,s).applyQuaternion(this.qChest).add(qv);let c=i===this.pullHand&&(i===1||!j)&&this.pull.lengthSq()>1e-8;if(c&&(Z.add(_x.copy(this.pull).applyQuaternion(vx.copy(n.root.quaternion).invert())),gx.copy(Z)),i===this.nudgeHand&&(i===1||!j)&&this.nudge.lengthSq()>1e-10&&(Z.add(_x.copy(this.nudge).multiplyScalar(.5).applyQuaternion(vx.copy(n.root.quaternion).invert())),c&&gx.copy(Z)),i===0&&!j&&this.sPull.lengthSq()>1e-8&&Z.add(_x.copy(this.sPull).applyQuaternion(vx.copy(n.root.quaternion).invert())),i===1){KC(this.bDir,a.blade).applyQuaternion(this.qChest).normalize();{let e=!j&&!this.bare&&this.pullHand===1&&this.acrossOn&&this.meetW>0&&!this.meetStrike?Math.min(1,this.meetW):0;t>0&&(this.acrossW+=Math.max(-t/dy,Math.min(t/dy,e-this.acrossW))),this.acrossW>.001&&!j&&!this.bare&&(X.copy(this.acrossDir).applyQuaternion(vx.copy(n.root.quaternion).invert()),this.bDir.lerp(X,uy*eh(this.acrossW)).normalize())}if(j&&ge.on&&this.meetW>0&&!this.meetStrike&&(X.copy(this.meetB).sub(this.meetA).applyQuaternion(vx.copy(n.root.quaternion).invert()),X.lengthSq()>1e-8)){X.normalize(),X_.copy(this.bDir).addScaledVector(X,-this.bDir.dot(X));let e=X_.length();e<.5&&(Y_.set(0,1,0).cross(X),Y_.lengthSq()<1e-6&&Y_.set(1,0,0),Y_.normalize(),Y_.dot(this.bDir)<0&&Y_.negate(),Y_.multiplyScalar(1-W_.up),Y_.y+=W_.up,Y_.addScaledVector(X,-Y_.dot(X)).normalize(),e>1e-6?X_.divideScalar(e):X_.copy(Y_),X_.lerp(Y_,1-e/.5)),X_.lengthSq()>1e-8&&this.bDir.lerp(X_.normalize(),W_.k*Math.min(1,this.meetW)).normalize()}if(j&&this.fixW>0){let e=eh(Math.min(1,this.fixW));Z.lerp(this.fixL,e),this.bDir.lerp(this.fixD,e).normalize()}if(this.aimW>0&&!this.bare&&this.aimBlade(Z),(this.strikeMode||this.strikeW>.001)&&!j&&!this.bare){X.copy(this.strikeT),n.root.worldToLocal(X),X.sub(Z);let r=X.length(),i=Math.max(0,Math.min(1,(this.strikeFar-r)/(this.strikeFar-this.strikeNear))),a=this.strikeMode===2?1:this.strikeMode===1?Math.max(this.strikeW,i*i*(3-2*i)):0;t>0&&this.strikeMode&&(this.strikeW=a);let o=this.strikeMode?a:this.strikeW;t>0&&this.strikeMode===2&&(this.strikeD=r,this.strikeB=1);let s=!1;if($.on&&this.strikeMode===1&&this.strikeMeet>1.02&&r>.01&&!e.heavy){let r=Math.min($.sweepU0,this.strikeMeet-.15);if(e.u>=r&&this.sweepFrom.lengthSq()>.5&&(X_.copy(this.strikeG).applyQuaternion(vx.copy(n.root.quaternion).invert()),X.addScaledVector(X_,-X.dot(X_)*this.strikeSq),X.lengthSq()>1e-4)){X.normalize();let i=$.sweepAt1,a=Math.max(0,Math.min(1,(e.u-r)/Math.max(.001,1-r))),o=Math.max(0,Math.min(1,(e.u-1)/Math.max(.001,this.strikeMeet-1))),c=e.u<=1?i*a*a*(3-2*a):i+(1-i)*o,l=_y(e.clip);yy(qv,Z,this.qChest,this.sweepFrom,this.bDir,!1),l?vy(this.bDir,X,c,l):my(this.bDir,X,c),this.pivotOnGuard(n,X_,t,c),t>0&&(yy(qv,Z,this.qChest,X,this.strikeDir,!0),this.strikeFace=1),s=!0}}if(!s){if(!this.strikeMode&&py.on){let e=$.on?Math.max(0,Math.min(1,1-(r-this.strikeD)/$.backSpan)):1;$.on&&(e=Math.max(Math.min(e,this.strikeB),this.strikeB-(t>0?t:0)*$.backRate),t>0&&(this.strikeB=e));let i=o*e*e*(3-2*e);$.on&&this.pivotTh!==0&&this.pivotOnGuard(n,X_.copy(this.strikeG).applyQuaternion(vx.copy(n.root.quaternion).invert()),t,-1),i>.001&&this.strikeDir.lengthSq()>.5&&my(this.bDir,yy(qv,Z,this.qChest,this.strikeDir,X_,!1),i)}else if(r>.01&&o>.001&&(X_.copy(this.strikeG).applyQuaternion(vx.copy(n.root.quaternion).invert()),X.addScaledVector(X_,-X.dot(X_)*this.strikeSq),X.lengthSq()>1e-4)){X.normalize();let r=o,i=this.strikeMode===2?1:-1;if($.on&&this.strikeMode===1&&!e.heavy){let e=Math.max(0,Math.min(1,(this.bDir.dot(X)-$.faceFrom)/($.faceTo-$.faceFrom))),n=e*e*(3-2*e);t>0&&(this.strikeFace=Math.max(this.strikeFace,Math.min(n,this.strikeFace+t*$.faceRate))),r=o*(t>0?this.strikeFace:Math.max(this.strikeFace,n))}py.on?my(this.bDir,X,r):this.bDir.lerp(X,r).normalize(),$.on&&this.pivotOnGuard(n,X_,t,i),t>0&&yy(qv,Z,this.qChest,$.on&&this.strikeMode===2?this.bDir:X,this.strikeDir,!0)}}}if(t>0&&this.strikeMode!==1&&(this.strikeFace=0),t>0&&this.strikeMode!==2&&(this.pivotWas=!1),$.on&&!j&&!this.bare&&(e.state===`free`||e.state===`attack`&&!e.heavy&&e.u<$.coneU)){n.chest.getWorldPosition(bb),n.root.worldToLocal(bb),bb.sub(Z);let e=bb.length();if(e>.05){bb.divideScalar(e);let r=Math.asin(Math.min(.95,$.coneR/e)),i=this.bDir.dot(bb);xb.copy(this.bDir).addScaledVector(bb,-i);let a=xb.length(),o=i>Math.cos(r);if(!this.coneOn&&o&&this.coneHas&&(this.coneSide.copy(this.conePrev).addScaledVector(bb,-this.conePrev.dot(bb)),this.coneSide.lengthSq()<1e-6&&this.coneSide.copy(a>1e-4?xb:Sb.set(0,1,0).addScaledVector(bb,-bb.y)),this.coneSide.normalize(),this.coneOn=!0),this.coneOn){this.coneSide.addScaledVector(bb,-this.coneSide.dot(bb)),this.coneSide.lengthSq()<1e-6&&this.coneSide.set(0,1,0).addScaledVector(bb,-bb.y),this.coneSide.normalize(),a>1e-4?xb.divideScalar(a):xb.copy(this.coneSide);let e=Math.atan2(Sb.crossVectors(this.coneSide,xb).dot(bb),this.coneSide.dot(xb));if(this.foeChest.y>-50&&(gb.copy(this.foeChest),n.root.worldToLocal(gb),gb.sub(Z),gb.addScaledVector(bb,-gb.dot(bb)),gb.lengthSq()>1e-6)){let t=e-Math.sign(e)*2*Math.PI,n=e=>Sb.copy(this.coneSide).applyQuaternion(Cb.setFromAxisAngle(bb,e/2)).dot(gb);Math.abs(e)>.3&&n(t)>n(e)&&(e=t)}let s=t>0?Math.max(-$.coneRate*t,Math.min($.coneRate*t,e)):0;s&&this.coneSide.applyQuaternion(Cb.setFromAxisAngle(bb,s)).normalize();let c=Math.abs(e-s);if(!o&&c<.05)t>0&&(this.coneOn=!1);else{let e=Math.max(Math.acos(Math.max(-1,Math.min(1,i))),r);this.bDir.copy(bb).multiplyScalar(Math.cos(e)).addScaledVector(this.coneSide,Math.sin(e)).normalize()}}}t>0&&(this.conePrev.copy(this.bDir),this.coneHas=!0)}else t>0&&(this.coneOn=!1,this.coneHas=!1);if(t>0&&$.on&&!j&&!this.bare&&!(this.strikeMode===1&&this.strikeMeet>1.02&&!e.heavy&&e.u>=Math.min($.sweepU0,this.strikeMeet-.15))&&yy(qv,Z,this.qChest,this.bDir,this.sweepFrom,!0),j){jv.set(-V.shoulderX,V.shoulderY,0).applyMatrix4(this.mChest);let e=(V.upper+V.fore)*.97,n=k.lo,r=k.hi;for(let t=0;t<3;t++){Mv.copy(Z).sub(qv);let t=Mv.length();if(t>e&&Z.addScaledVector(Mv,-(t-e)/t),M=ee,ee>Gx)for(;M>Gx&&Mv.copy(Z).addScaledVector(this.bDir,M).distanceTo(jv)>e;)M-=.02;Mv.copy(Z).addScaledVector(this.bDir,M).sub(jv);let i=Mv.length();i>e&&Z.addScaledVector(Mv,-(i-e)/i);let a=0;for(let e=n;e<=r;e+=.06){let t=this.clear(Mv.copy(Z).addScaledVector(this.bDir,e),ty,Qx.set(0,0,0),!0);t>a&&(a=t,$x.copy(Qx))}if(a===0)break;Z.add($x)}let i=()=>{Mv.copy(Z).sub(qv);let t=Mv.length();if(t>e&&Z.addScaledVector(Mv,-(t-e)/t),M=ee,ee>Gx)for(;M>Gx&&Mv.copy(Z).addScaledVector(this.bDir,M).distanceTo(jv)>e;)M-=.02;Mv.copy(Z).addScaledVector(this.bDir,M).sub(jv);let n=Mv.length();n>e&&Z.addScaledVector(Mv,-(n-e)/n)};wx.copy(Z);let o=0,s=1/0,c=0;for(let e of ry){Z.copy(wx).addScaledVector(Jv,e),i(),KC(Kv,a.rElb).applyQuaternion(this.qChest);let t=this.least(qv,Z,Kv);if(KC(Kv,a.lElb).applyQuaternion(this.qChest),t+=this.least(jv,Mv.copy(Z).addScaledVector(this.bDir,M),Kv),e===0&&(c=t),t<s-1e-4&&(e===0||t<c*.5)&&(s=t,o=e),t<.004)break}this.out+=(o-this.out)*(t>0?1-Math.exp(-t*20):1),Z.copy(wx).addScaledVector(Jv,this.out),i();let l=0;for(let e=n;e<=r;e+=.06){let t=this.clear(Mv.copy(Z).addScaledVector(this.bDir,e),ty,Qx.set(0,0,0),!0);t>l&&(l=t,$x.copy(Qx))}l>0&&Z.add($x)}}if(!j&&(A!==`pair`||Zt.on)&&!e.shielded&&Oe.on&&this.clear(Z,A===`pair`?MC:jC,Qx.set(0,0,0))>0&&Z.add(Qx),this.fixW>0&&!j){let t=eh(Math.min(1,this.fixW));i===1?(Z.lerp(this.fixL,t),this.bDir.lerp(this.fixD,t).normalize()):!e.shielded&&A!==`pair`&&Z.lerp(Mv.copy(this.rHand).addScaledVector(this.bDir,-.1),t)}KC(Kv,i===0?a.lElb:a.rElb).applyQuaternion(this.qChest),this.fixW>0&&!j&&Oe.on&&Kv.lerp(PC.set(o*NC[0],NC[1],NC[2]).applyQuaternion(this.qChest),eh(Math.min(1,this.fixW))).normalize();let l=0;if(j&&A===`pole`&&i===1){let e=(V.upper+V.fore)*.995;(t=>{$v(qv,Z,V.upper,V.fore,Kv,Wv,Gv);for(let n=0;n<3;n++){this.wristOf(Wv,Gv);let r=Math.abs(Mv.copy(Gv).sub(Wv).normalize().dot(this.bDir)),i=Math.max(0,Math.min(1,(r-.3)/.4));for(l=t*i*i*(3-2*i);l>0&&Ux.copy(Z).addScaledVector(Wx,-l).distanceTo(qv)>e;l=Math.max(0,l-.01));Ux.copy(Z).addScaledVector(Wx,-l),n<2&&$v(qv,Ux,V.upper,V.fore,Kv,Wv,Gv)}})(Hx),this.arm(i,qv,Ux,Kv,t,Wv,Gv);let n=this.inBody(qv,Wv,Gv);Yx.copy(Wv),Xx.copy(Gv);for(let e=0;e<2;e++)this.wristOf(Wv,Gv),Ux.copy(Z).addScaledVector(Wx,-l),Zx.copy(Ux).sub(qv).normalize(),$v(qv,Ux,V.upper,V.fore,Jx.copy(Kv).applyAxisAngle(Zx,this.swivel[i]),Wv,Gv);this.inBody(qv,Wv,Gv)>n+1e-4&&(Wv.copy(Yx),Gv.copy(Xx),Ux.set(1e9,0,0))}else j?this.arm(i,qv,Z,Kv,t,Wv,Gv):$v(qv,Z,V.upper,V.fore,Kv,Wv,Gv);if(n.upper[i].position.copy(qv),Yv(n.upper[i].quaternion,jv.copy(Wv).sub(qv),Jv),n.fore[i].position.copy(Wv),Mv.copy(Gv).sub(Wv).normalize(),Yv(n.fore[i].quaternion,Mv,Jv),n.hand[i].position.copy(Gv),j&&A===`pole`&&i===1&&(Gv.distanceTo(Ux)<.004?n.hand[i].position.copy(Z):(this.wristOf(Wv,Gv),n.hand[i].position.addScaledVector(Wx,l))),c&&this.short.copy(gx).sub(n.hand[i].position).applyQuaternion(n.root.quaternion),i===1?(Xv(n.hand[1].quaternion,this.bDir,Mv),this.rHand.copy(n.hand[1].position)):(this.off.has(`shield`)||(KC(jv,a.shield).applyQuaternion(this.qChest).normalize(),Zv(n.shield.quaternion,jv,Mv),n.shield.position.copy(Wv).addScaledVector(Mv,V.fore*.62).addScaledVector(jv,.07)),A===`shield`?n.hand[0].quaternion.copy(n.fore[0].quaternion):(A===`pair`?KC(jv,a.off).applyQuaternion(this.qChest):jv.copy(this.bDir),Qv(n.hand[0].quaternion,jv,Mv))),n.hair&&(n.hair.visible=this.off.has(`helmet`)||!!n.bareHead),n.shirt&&i===0){let e=n.shirt.open||this.off.has(`chest`);for(let t of n.shirt.loose)t.visible=e;for(let t of n.shirt.fit)t.visible=!e}this.off.has(`pauldrons`)||(n.pauldron[i].position.set(o*(V.shoulderX+.012),V.shoulderY+.03,0).applyMatrix4(this.mChest),n.pauldron[i].quaternion.copy(this.qChest).slerp(Rv.copy(n.upper[i].quaternion),.3))}let N=0;if(this.mc2&&iS.on){if(this.armPlan&&e.state===`attack`&&e.armed&&!this.bare){let n=Math.max(0,Math.min(1,(e.u-iS.from)/(iS.to-iS.from))),r=n*n*(3-2*n);N=t>0?Math.min(r,this.armKeep+t/iS.in):r}else N=t>0?Math.max(0,this.armKeep-t/iS.out):this.armKeep;t>0&&(this.armKeep=N)}if(this.mc2&&(this.mc2.own=N),this.mc2&&(this.mc2.great=xo.on&&!this.bare&&this.m.hold?.book===`great`),this.mc2&&(this.cmuBare(e)||this.mocap||this.fistRec(e)||this.mc2.great)&&!Ta.paused&&(this.mc2.apply({state:e.state,clip:e.clip,u:e.u,hitU:e.hitU,st:e.state===`kneel`?this.deadAt(e):e.st,touch:e.touch,hitDir:this.hitDir,prone:this.prone,lie:this.lieDead,shielded:e.shielded,armed:e.armed,x:n.root.position.x,z:n.root.position.z,yaw:e.yaw,hard:e.hard,aw:e.aw??0,aa:e.aa??0,ar:e.ar??0,cmu:e.cmu??-1,react:this.react},t,this.foe,this.off.has(`shield`),this.off.has(`pauldrons`)),Wy.on&&this.mc2.great&&this.mc2.w>0&&this.mc2.now.startsWith(`gs`)?ab(n,this.mc2,this.goSt,t):(this.goSt.t.set(0,0,0),this.goSt.q.identity())),CS.on&&this.mc2?.now.startsWith(`cmu`)&&this.mc2.w>0&&pC(n,this.mc2.w),Uv.on&&(e.state===`down`||e.state===`kneel`)&&dC(n),this.shakeShield(t),e.shielded&&!this.off.has(`shield`)&&(e.state===`down`||this.mc2?.now.startsWith(`cmu`)||Math.abs(this.sTurn)>.001)?this.shieldUp(e.state===`down`||!!this.mc2?.now.startsWith(`cmu`),t):this.sTurn=0,this.kicK=-1,this.kicHand=-1,$.on&&e.armed&&!this.bare&&n.hold?.grip!==`two`&&n.hold?.grip!==`pole`&&e.state!==`down`&&!this.override){let e=n.sword.parent,r=-1;for(;e&&r<0;)r=n.hand.indexOf(e),e=e.parent;this.kicHand=r,this.kicHold&&(this.kic.arm.identity(),this.kic.wrist.identity(),r=-1),r>=0&&tx(n,r,this.kic,t),this.kicK=r}let te=n.glint,P=te.material;P.opacity=e.warn,te.scale.setScalar(.01+e.warn*(e.heavy?.75:.45)*(.85+.15*Math.sin(o*40))),P.color.setHex(e.heavy?16747068:16777215),t>0&&Mg(n,t,this.off.has(`chest`))}keep(){for(let e of this.feet)e.ox=e.x,e.oz=e.z,e.oyaw=e.yaw,e.oby=e.by,e.opitch=e.pitch;this.odrop=this.drop,this.osway=this.sway}tick(e,t,n,r,i,a,o){let s=this.m,c=Math.cos(i),l=Math.sin(i),u=Math.hypot(e.vx,e.vz),d=e.vx*c-e.vz*l,f=.3-.1*Math.min(1,u/4.5),p=u>.01?e.vx/u:0,m=u>.01?e.vz/u:0,h=u>.01?Math.abs(d)/u:0,g=fS.on&&e.state===`block`,_=Math.min(.42,u*f*.62)*(1-.28*h)*(g?fS.len:1),v=[t.homeL,t.homeR],y=[0,0],b=[0,0],x=[0,0],S=[0,0],C=[0,0],w=[0,0],T=e.air>0,E=-1;for(let e=0;e<2;e++){let t=v[e],a=t[0],o=-(t[1]+ev);y[e]=n+a*c+o*l,b[e]=r-a*l+o*c,x[e]=i-t[2];let s=this.feet[e];if(!s.planted){E=e;continue}let d=s.x-y[e],f=s.z-b[e],h=Math.hypot(d,f),g=Math.abs(qC(s.yaw-x[e])),T=-(d*p+f*m);S[e]=(u>.35?Math.max(T/Math.max(_,.1),h/.5):h/.13)+g/.7,C[e]=T,w[e]=h}let D=(e,t,n)=>{let r=this.feet[e];this.slip.push(r.drift),r.planted=!1,r.fx=r.x,r.fz=r.z,r.fyaw=r.yaw,r.t=0,r.liftPitch=r.pitch,r.dur=t,r.h=n,E=e},O=(u>.35?f:.24)*(g?fS.dur:1),k=Math.min(.2,.055+.03*u)*(g?fS.lift:1),A=this.need[0]>this.need[1]?0:1;if(bS.on&&(e.state===`down`||e.state===`attack`&&e.clip===`gkick`||e.state===`dodge`&&e.clip===`rise`&&e.u<wC))for(let e=0;e<2;e++){let t=this.feet[e];t.planted||(t.planted=!0,t.t=1,t.by=0),t.x+=(y[e]-t.x)*1,t.z+=(b[e]-t.z)*1,t.yaw+=qC(x[e]-t.yaw)*1,t.sx=t.x,t.sz=t.z,t.drift=0}else if(T)for(let t=0;t<2;t++)this.feet[t].planted&&D(t,Math.max(.05,e.air),e.state===`dodge`?.2:.12);else if(E<0&&this.need[A]>.004&&w[A]>.1)D(A,Math.min(O,.2),k);else if(E>=0&&this.feet[1-E].planted&&this.need[1-E]>.05)D(1-E,Math.min(O,.18),k);else if(E<0){let e=S[0]>S[1]+.02||Math.abs(S[0]-S[1])<=.02&&this.lastLanded===1?0:1;(S[e]>=1||u>.35&&C[0]>.07&&C[1]>.07)&&D(e,O,k)}else{let e=1-E;this.feet[e].planted&&(u>3.2&&S[e]>=1.3||w[e]>.52)&&D(e,O,k)}for(let t=0;t<2;t++){let n=this.feet[t];if(n.planted)continue;n.t=Math.min(1,n.t+a/n.dur);let r=g&&n.t>=fS.land,i=n.dur*(1-n.t),o=eh(g?Math.min(1,n.t/fS.land):n.t),s=r?n.x:y[t]+e.vx*i+p*_*.95,c=r?n.z:b[t]+e.vz*i+m*_*.95;r||(n.x=n.fx+(s-n.fx)*o,n.z=n.fz+(c-n.fz)*o),n.yaw=n.fyaw+qC(x[t]-n.fyaw)*o,n.t>=1&&(n.planted=!0,n.x=s,n.z=c,n.sx=s,n.sz=c,n.drift=0,n.pitch=0,n.by=0,this.lastLanded=t,this.onStep?.(s,c,u))}let j=this.feet[0].planted?this.feet[1].planted?0:-.028:.028;this.sway+=(j-this.sway)*Math.min(1,a*9),s.hips.position.set(t.hip[0]+this.sway,Math.max(this.floor,V.hipY+t.hip[1]-this.drop),-t.hip[2]),s.hips.rotation.set(-t.hipRot[1],-t.hipRot[0],-t.hipRot[2]),s.hips.updateMatrix();let ee=-1;for(let e=0;e<2;e++){let t=this.feet[e],u=e===0?-1:1,d=t.x-n,f=t.z-r,p=t.yaw-i;if(Z.set(u*V.hipX,-V.hipDrop,0).applyMatrix4(s.hips.matrix),t.planted){Mv.set(d*c-f*l,0,d*l+f*c);let n=0;for(;n<1.15&&tS(Mv,p,n,jv).distanceTo(Z)>tv*.975;)n+=.06;o?t.pitch=n:(t.pitch+=(n-t.pitch)*Math.min(1,a*20),n>t.pitch+.25&&(t.pitch=n-.25)),tS(Mv,p,t.pitch,jv);let r=Z.y-jv.y,i=Math.hypot(Z.x-jv.x,Z.z-jv.z),s=i<tv?r-Math.sqrt(tv*tv-i*i):.3;ee=Math.max(ee,Math.min(.3,s)),this.need[e]=s+this.drop}else{this.need[e]=0;let n=t.t;t.by=Math.sin(Math.PI*n)*t.h,t.pitch=t.liftPitch*(1-n)*(1-n)+.55*Math.sin(Math.PI*n)*(1-n)-.22*Math.sin(Math.PI*Math.min(1,Math.max(0,(n-.5)/.5)))}}ee>0?this.drop=Math.min(.32,this.drop+(o?ee:Math.min(ee,a*5))):this.drop>0&&(this.drop-=Math.min(this.drop,ee>-1?-ee:1,a*.9)),this.maxDrop=Math.max(this.maxDrop,this.drop)}slipAll(){return[...this.slip,...this.feet.filter(e=>e.planted).map(e=>e.drift)]}nodes(e){return ae(this.m,e)}};function YC(e){let t=new ba({canvas:e,antialias:!0,powerPreference:`high-performance`});return t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=2,t.toneMapping=7,t.toneMappingExposure=.95,t.outputColorSpace=Gt,t}function XC(e){try{let t=e.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`);return String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER)??``)}catch{return``}}function ZC(e){let t=e.toLowerCase();return/\barc\b|nvidia|geforce|quadro|radeon (rx|pro|r\d|hd)|\brx \d/.test(t)?!1:/swiftshader|llvmpipe|softpipe|software|microsoft basic/.test(t)||/intel|iris|\buhd\b|\bhd graphics/.test(t)||/radeon\(tm\) graphics|radeon graphics|vega \d+ graphics/.test(t)||/mali|adreno|powervr|immortalis|xclipse|videocore/.test(t)?!0:/apple/.test(t)?typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches:!1}function QC(){return{x:0,z:0,yaw:0,vx:0,vz:0,state:`free`,st:0,clip:``,u:0,locked:!0,dodgeR:0,dodgeF:0,warn:0,heavy:!1,hitU:0,hitKind:0,air:0,hard:!1,armed:!0,shielded:!0,limp:!1,guard:``}}var $C=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2;function ew(e,t,n,r){let i=n?1:t,a=n?0:t*_-_;r.x=e.px+(e.x-e.px)*i,r.z=e.pz+(e.z-e.pz)*i,r.yaw=e.pyaw+$C(e.yaw-e.pyaw)*i,r.vx=e.vx+e.kx,r.vz=e.vz+e.kz,r.state=e.state,r.st=Math.max(0,e.st+a),r.clip=e.state===`attack`&&e.atk?e.atk.clip:e.state===`dodge`&&e.rose?`rise`:e.state===`kneel`&&e.fell?`fall`:e.state===`feat`?e.featClip:``,r.armed=e.armed,r.shielded=e.has(`shield`),r.limp=e.wounds.leg,r.guard=e.guard,r.weight=e.wpn.time,r.touch=e.atk?.touch??.5,r.aw=e.atkWind,r.aa=e.atk?.active??0,r.ar=e.atkRec,r.u=e.phase(Math.max(-e.st,a)),r.locked=e.locked||!e.isPlayer;let o=Math.cos(r.yaw),s=Math.sin(r.yaw);if(r.dodgeR=e.dodgeX*o-e.dodgeZ*s,r.dodgeF=-e.dodgeX*s-e.dodgeZ*o,r.heavy=!!e.atk?.heavy||e.state===`charge`,r.hitU=e.state===`attack`?e.hitU:0,r.hitKind=e.hitKind,r.follow=e.state===`attack`?e.follow:0,r.air=0,r.hard=e.state===`hit`&&e.dur>.42,r.cmu=e.state===`down`?e.cmu:-1,e.state===`dodge`&&!(e.rose&&bS.on)&&r.u>.12&&r.u<.62)r.air=(GC-r.u)*e.dur;else if(e.state===`attack`&&e.atk?.spin){let t=e.atkWind*.5,n=e.atkWind+e.atk.active*.85;r.st>t&&r.st<n&&(r.air=n-r.st)}return r.warn=0,e.state===`attack`&&e.atk&&r.u<1?e.isPlayer?e.atk.heavy&&(r.warn=.8):r.warn=e.atk.heavy?.35+.65*r.u:Math.max(0,1-Math.abs(r.st-.14)/.14):e.state===`charge`&&(r.warn=Math.max(0,(e.chargeT-.25)/.15)*.8),r}var tw=[{id:`missio`,fight:1,bout:`s1`,line:`rule.missio`,crowd:!0},{id:`mud`,fight:2,bout:`s3`,line:`rule.mud`},{id:`sword`,fight:3,bout:`s4`,line:`rule.sword`}],nw=(e,t)=>t>0||!e?void 0:tw.find(t=>t.bout===e),rw=e=>tw.find(t=>t.id===e),iw={need:.6,most:1,hold:1.2},aw={to:1.85,secs:75},ow={x:2.6,z:.9,cut:.45,most:1.3,sink:.2,tilt:[-.25,.16]};function sw(e){switch(e){case`missio`:return{id:e,used:0,spare(e){return this.used>=iw.most||!(e.ovations>0||e.favour>=ue.full*iw.need)?!1:(this.used++,e.spareHold=iw.hold,!0)}};case`mud`:return{id:e,used:0,begin(e){e.mudScale=1},tick(e){e.mudScale=1+(aw.to-1)*Math.min(1,Math.max(0,e.time-e.startedAt)/aw.secs),this.used=+(e.mudScale>1.001)}};case`sword`:{let t=!1;return{id:e,used:0,begin(n){let r=n.p;r.armed=!1,r.disarmed=!0,r.dropX=ow.x,r.dropZ=ow.z,t=!1,n.events.push({type:`rule`,a:r,skill:e})},tick(e){!t&&e.p.armed&&(t=!0,e.p.disarmed=!1,this.used++)},steer(e,t,n){let r=e.p;if(r.armed||!t.armed||e.e2)return;let i=r.x-r.dropX,a=r.z-r.dropZ,o=Math.hypot(i,a);if(o<.3)return;let s=Math.min(ow.most,o*ow.cut)/o,c=r.dropX+i*s-t.x,l=r.dropZ+a*s-t.z,u=Math.hypot(c,l);u<.4||Math.hypot(r.x-t.x,r.z-t.z)<1.7||(t.wishX=c/u*n*1.05,t.wishZ=l/u*n*1.05)}}}}}var cw={hook:null};export{xl as $,Xl as A,dl as B,uf as C,Kl as D,Yl as E,el as F,Ol as G,cl as H,$c as I,Al as J,Fl as K,nl as L,tl as M,El as N,Zl as O,Zc as P,Pl as Q,Qc as R,N_ as S,Vl as T,ll as U,fl as V,il as W,hl as X,Ml as Y,kl as Z,Cx as _,nw as a,qc as at,E_ as b,YC as c,Ta as ct,sS as d,Dn as dt,pl as et,JC as f,iy as g,uS as h,rw as i,vl as it,rl as j,Ql as k,ew as l,ka as lt,iS as m,cw as n,bl as nt,QC as o,Fc as ot,$ as p,gl as q,sw as r,yl as rt,XC as s,Jc as st,ow as t,Cl as tt,ZC as u,wa as ut,D_ as v,Ll as w,n_ as x,T_ as y,ul as z};