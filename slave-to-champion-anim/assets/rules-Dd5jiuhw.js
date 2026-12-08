import{$a as e,$i as t,$n as n,$r as r,An as i,Ar as a,Ba as o,Bn as s,Br as c,Bt as l,Ca as u,Cn as d,Da as f,Dn as p,Dr as m,Ea as h,En as g,Er as _,Et as v,Fa as y,Fn as b,Fr as x,G as S,Ga as C,Gn as w,Gr as T,Gt as E,Ha as D,Hn as O,Hr as k,Ht as A,Ia as j,Ir as M,Ja as N,Ji as ee,Jn as P,Jr as te,Jt as F,Ka as ne,Kn as re,Kt as ie,La as I,Lr as L,M as ae,Mn as R,Mr as oe,Na as se,Nn as ce,Nr as le,O as ue,Oa as de,On as fe,Or as pe,Pa as me,Pr as he,Qa as ge,Qn as _e,Qr as ve,Qt as ye,R as be,Ra as z,Rr as xe,Rt as Se,Sa as Ce,Sn as we,Sr as Te,Tr as Ee,Ua as De,Un as Oe,Ur as ke,Ut as B,Va as Ae,Vn as je,Vr as V,Vt as Me,Wa as Ne,Wn as Pe,Wr as H,Wt as Fe,Xa as Ie,Xi as U,Xn as Le,Xr as Re,Y as ze,Ya as Be,Yi as Ve,Yn as He,Yr as Ue,Yt as We,Z as Ge,Za as Ke,Zi as qe,Zn as Je,Zr as Ye,Zt as Xe,_ as Ze,_a as Qe,_i as $e,_n as W,ai as et,ar as tt,b as nt,ba as rt,br as it,bt as at,c as ot,ca as st,ci as ct,cr as lt,d as ut,di as dt,dr as ft,ea as pt,ei as mt,eo as ht,et as gt,ga as _t,gr as vt,ha as yt,hr as bt,ii as xt,ir as St,ja as Ct,jn as wt,jr as Tt,k as Et,ka as Dt,kn as Ot,kr as kt,la as At,li as G,ma as jt,mr as Mt,n as Nt,ni as Pt,nn as Ft,nr as It,oi as Lt,or as Rt,p as zt,pi as Bt,qa as Vt,qn as Ht,qr as Ut,qt as Wt,r as Gt,ri as Kt,rr as qt,s as Jt,sa as Yt,si as Xt,ta as Zt,ti as Qt,tr as $t,u as en,ua as tn,ui as nn,ur as rn,va as an,vi as on,vr as sn,wn as cn,wr as ln,x as un,xa as dn,xn as fn,xr as pn,xt as mn,ya as hn,yr as gn,za as _n,zn as vn,zr as yn,zt as bn}from"./tepki-DUA_WGms.js";function xn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Cn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},K={common:{diffuse:{value:new s(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new c},alphaMap:{value:null},alphaMapTransform:{value:new c},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new c}},envmap:{envMap:{value:null},envMapRotation:{value:new c},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new c}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new c}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new c},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new c},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new c},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new c}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new c}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new c}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new s(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new s(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new c},alphaTest:{value:0},uvTransform:{value:new c}},sprite:{diffuse:{value:new s(16777215)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new c},alphaMap:{value:null},alphaMapTransform:{value:new c},alphaTest:{value:0}}},wn={basic:{uniforms:Ke([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:Cn.meshbasic_vert,fragmentShader:Cn.meshbasic_frag},lambert:{uniforms:Ke([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new s(0)},envMapIntensity:{value:1}}]),vertexShader:Cn.meshlambert_vert,fragmentShader:Cn.meshlambert_frag},phong:{uniforms:Ke([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new s(0)},specular:{value:new s(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cn.meshphong_vert,fragmentShader:Cn.meshphong_frag},standard:{uniforms:Ke([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new s(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cn.meshphysical_vert,fragmentShader:Cn.meshphysical_frag},toon:{uniforms:Ke([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new s(0)}}]),vertexShader:Cn.meshtoon_vert,fragmentShader:Cn.meshtoon_frag},matcap:{uniforms:Ke([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:Cn.meshmatcap_vert,fragmentShader:Cn.meshmatcap_frag},points:{uniforms:Ke([K.points,K.fog]),vertexShader:Cn.points_vert,fragmentShader:Cn.points_frag},dashed:{uniforms:Ke([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cn.linedashed_vert,fragmentShader:Cn.linedashed_frag},depth:{uniforms:Ke([K.common,K.displacementmap]),vertexShader:Cn.depth_vert,fragmentShader:Cn.depth_frag},normal:{uniforms:Ke([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:Cn.meshnormal_vert,fragmentShader:Cn.meshnormal_frag},sprite:{uniforms:Ke([K.sprite,K.fog]),vertexShader:Cn.sprite_vert,fragmentShader:Cn.sprite_frag},background:{uniforms:{uvTransform:{value:new c},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cn.background_vert,fragmentShader:Cn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new c}},vertexShader:Cn.backgroundCube_vert,fragmentShader:Cn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cn.cube_vert,fragmentShader:Cn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cn.equirect_vert,fragmentShader:Cn.equirect_frag},distance:{uniforms:Ke([K.common,K.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cn.distance_vert,fragmentShader:Cn.distance_frag},shadow:{uniforms:Ke([K.lights,K.fog,{color:{value:new s(0)},opacity:{value:1}}]),vertexShader:Cn.shadow_vert,fragmentShader:Cn.shadow_frag}};wn.physical={uniforms:Ke([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new c},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new c},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new c},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new c},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new c},sheen:{value:0},sheenColor:{value:new s(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new c},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new c},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new c},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new c},attenuationDistance:{value:0},attenuationColor:{value:new s(0)},specularColor:{value:new s(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new c},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new c},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new c}}]),vertexShader:Cn.meshphysical_vert,fragmentShader:Cn.meshphysical_frag};var Tn={r:0,b:0,g:0},En=new V,Dn=new c;Dn.set(-1,0,0,0,1,0,0,0,1);function On(e,t,n,r,i,a){let o=new s(0),c=i===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(o,c):i&&i.isColor&&(_(i,1),r=!0);let s=e.xr.getEnvironmentBlendMode();s===`additive`?n.buffers.color.setClear(0,0,0,1,a):s===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&(i.isCubeTexture||i.mapping===306)?(u===void 0&&(u=new k(new wt(1,1,1),new tn({name:`BackgroundCubeMaterial`,uniforms:Ne(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(En.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Dn),u.material.toneMapped=je.getTransfer(i.colorSpace)!==st,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new k(new xt(2,2),new tn({name:`BackgroundMaterial`,uniforms:Ne(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=je.getTransfer(i.colorSpace)!==st,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(Tn,Be(e)),n.buffers.color.setClear(Tn.r,Tn.g,Tn.b,r,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),c=t,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(o,c)},render:h,addToRenderList:g,dispose:v}}function kn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function An(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function jn(t,n,r,i){let a;function o(){if(a!==void 0)return a;if(n.has(`EXT_texture_filter_anisotropic`)===!0){let e=n.get(`EXT_texture_filter_anisotropic`);a=t.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(e){return e===1023||i.convert(e)===t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT)}function c(e){let r=e===1016&&(n.has(`EXT_color_buffer_half_float`)||n.has(`EXT_color_buffer_float`));return!(e!==1009&&e!==1015&&!r&&i.convert(e)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(e){if(e===`highp`){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return`highp`;e=`mediump`}return e===`mediump`&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let u=r.precision===void 0?`highp`:r.precision,d=l(u);d!==u&&(e(`WebGLRenderer:`,u,`not supported, using`,d,`instead.`),u=d);let f=r.logarithmicDepthBuffer===!0,p=r.reversedDepthBuffer===!0&&n.has(`EXT_clip_control`);r.reversedDepthBuffer===!0&&p===!1&&e(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),h=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),v=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),S=t.getParameter(t.MAX_SAMPLES),C=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function Mn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Kt,s=new c,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=d(e,t,0)},this.setState=function(t,o,s){let c=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||c===null||c.length===0||a&&!p)a?d(null):u();else{let e=a?0:r,t=e*4,i=m.clippingState||null;l.value=i,i=d(c,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function d(e,n,r,i){let a=e===null?0:e.length,c=null;if(a!==0){if(c=l.value,i!==!0||c===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(c===null||c.length<t)&&(c=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(c,n),c[n+3]=o.constant}l.value=c,l.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,c}}var Nn=4,Pn=6,Fn=20,In=256,Ln=new Qt,Rn=new s,zn=null,Bn=0,Vn=0,Hn=!1,Un=new z,Wn=new z,Gn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Un}=i;zn=this._renderer.getRenderTarget(),Bn=this._renderer.getActiveCubeFace(),Vn=this._renderer.getActiveMipmapLevel(),Hn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zn,Bn,Vn),this._renderer.xr.enabled=Hn,e.scissorTest=!1,Jn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zn=this._renderer.getRenderTarget(),Bn=this._renderer.getActiveCubeFace(),Vn=this._renderer.getActiveMipmapLevel(),Hn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:ft,format:$e,colorSpace:oe,depthBuffer:!1},r=qn(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qn(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Kn(r)),this._blurMaterial=Xn(r,e,t),this._ggxMaterial=Yn(r,e,t)}return r}_compileMaterial(e){let t=new k(new ce,e);this._renderer.compile(t,Ln)}_sceneToCubeUV(e,t,n,r,i){let a=new Pt(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Rn),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new k(new wt,new ke({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Rn),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Jn(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Jn(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Ln)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Nn?n-d+Nn:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Jn(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Ln),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Jn(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Ln)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];Jn(t,3*l*(r>this._lodMax-Nn?r-this._lodMax+Nn:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Ln)}};function Kn(e){let t=[],n=[],r=e,i=e-Nn+1+Pn;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Wn.set(1,r,n):e===1?Wn.set(-n,1,-r):e===2?Wn.set(-n,r,1):e===3?Wn.set(-1,r,-n):e===4?Wn.set(-n,-1,r):Wn.set(n,r,-1),Wn.toArray(l,(e*6+t)*3)}}let u=new ce;u.setAttribute(`position`,new R(c,3)),u.setAttribute(`outputDirection`,new R(l,3)),n.push(new k(u,null)),r>Nn&&r--}return{lodMeshes:n,sizeLods:t}}function qn(e,t,n){let r=new D(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Jn(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Yn(e,t,n){return new tn({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:In,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$n(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xn(e,t,n){return new tn({name:`SphericalGaussianBlur`,defines:{SAMPLES:Fn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:$n(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Zn(){return new tn({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:$n(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Qn(){return new tn({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$n(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function $n(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var er=class extends D{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new w(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wt(5,5,5),i=new tn({name:`CubemapFromEquirect`,uniforms:Ne(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new k(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=kt),new Oe(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function tr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new er(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Gn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Gn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function nr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ht(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rr(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?f:h)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ir(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function ar(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Vt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function or(e,t,n){let r=new WeakMap,i=new _n;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new P(h,p,m,u);g.type=Rt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new I(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function sr(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var cr={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lr(e,t,n,r,i,a){let o=new D(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new ce;l.setAttribute(`position`,new tt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new tt([0,2,0,0,2,0],2));let u=new U({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new k(l,u),f=new Qt(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new D(t,n,{type:ft,depthBuffer:!1,stencilBuffer:!1}),c=new D(t,n,{type:ft,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},je.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=cr[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var ur=new dn,dr=new _e(1,1),fr=new P,pr=new Ht,mr=new w,hr=[],gr=[],_r=new Float32Array(16),vr=new Float32Array(9),yr=new Float32Array(4);function br(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hr[i];if(a===void 0&&(a=new Float32Array(i),hr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cr(e,t){let n=gr[t];n===void 0&&(n=new Int32Array(t),gr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xr(n,t))return;e.uniform2fv(this.addr,t),Sr(n,t)}}function Er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xr(n,t))return;e.uniform3fv(this.addr,t),Sr(n,t)}}function Dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xr(n,t))return;e.uniform4fv(this.addr,t),Sr(n,t)}}function Or(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sr(n,t)}else{if(xr(n,r))return;yr.set(r),e.uniformMatrix2fv(this.addr,!1,yr),Sr(n,r)}}function kr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sr(n,t)}else{if(xr(n,r))return;vr.set(r),e.uniformMatrix3fv(this.addr,!1,vr),Sr(n,r)}}function Ar(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sr(n,t)}else{if(xr(n,r))return;_r.set(r),e.uniformMatrix4fv(this.addr,!1,_r),Sr(n,r)}}function jr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xr(n,t))return;e.uniform2iv(this.addr,t),Sr(n,t)}}function Nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xr(n,t))return;e.uniform3iv(this.addr,t),Sr(n,t)}}function Pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xr(n,t))return;e.uniform4iv(this.addr,t),Sr(n,t)}}function Fr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xr(n,t))return;e.uniform2uiv(this.addr,t),Sr(n,t)}}function Lr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xr(n,t))return;e.uniform3uiv(this.addr,t),Sr(n,t)}}function Rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xr(n,t))return;e.uniform4uiv(this.addr,t),Sr(n,t)}}function zr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(dr.compareFunction=n.isReversedDepthBuffer()?518:515,a=dr):a=ur,n.setTexture2D(t||a,i)}function Br(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pr,i)}function Vr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||mr,i)}function Hr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fr,i)}function Ur(e){switch(e){case 5126:return wr;case 35664:return Tr;case 35665:return Er;case 35666:return Dr;case 35674:return Or;case 35675:return kr;case 35676:return Ar;case 5124:case 35670:return jr;case 35667:case 35671:return Mr;case 35668:case 35672:return Nr;case 35669:case 35673:return Pr;case 5125:return Fr;case 36294:return Ir;case 36295:return Lr;case 36296:return Rr;case 35678:case 36198:case 36298:case 36306:case 35682:return zr;case 35679:case 36299:case 36307:return Br;case 35680:case 36300:case 36308:case 36293:return Vr;case 36289:case 36303:case 36311:case 36292:return Hr}}function Wr(e,t){e.uniform1fv(this.addr,t)}function Gr(e,t){let n=br(t,this.size,2);e.uniform2fv(this.addr,n)}function Kr(e,t){let n=br(t,this.size,3);e.uniform3fv(this.addr,n)}function qr(e,t){let n=br(t,this.size,4);e.uniform4fv(this.addr,n)}function Jr(e,t){let n=br(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Yr(e,t){let n=br(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Xr(e,t){let n=br(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Zr(e,t){e.uniform1iv(this.addr,t)}function Qr(e,t){e.uniform2iv(this.addr,t)}function $r(e,t){e.uniform3iv(this.addr,t)}function ei(e,t){e.uniform4iv(this.addr,t)}function ti(e,t){e.uniform1uiv(this.addr,t)}function ni(e,t){e.uniform2uiv(this.addr,t)}function ri(e,t){e.uniform3uiv(this.addr,t)}function ii(e,t){e.uniform4uiv(this.addr,t)}function ai(e,t,n){let r=this.cache,i=t.length,a=Cr(n,i);xr(r,a)||(e.uniform1iv(this.addr,a),Sr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?dr:ur;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function oi(e,t,n){let r=this.cache,i=t.length,a=Cr(n,i);xr(r,a)||(e.uniform1iv(this.addr,a),Sr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pr,a[e])}function si(e,t,n){let r=this.cache,i=t.length,a=Cr(n,i);xr(r,a)||(e.uniform1iv(this.addr,a),Sr(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||mr,a[e])}function ci(e,t,n){let r=this.cache,i=t.length,a=Cr(n,i);xr(r,a)||(e.uniform1iv(this.addr,a),Sr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fr,a[e])}function li(e){switch(e){case 5126:return Wr;case 35664:return Gr;case 35665:return Kr;case 35666:return qr;case 35674:return Jr;case 35675:return Yr;case 35676:return Xr;case 5124:case 35670:return Zr;case 35667:case 35671:return Qr;case 35668:case 35672:return $r;case 35669:case 35673:return ei;case 5125:return ti;case 36294:return ni;case 36295:return ri;case 36296:return ii;case 35678:case 36198:case 36298:case 36306:case 35682:return ai;case 35679:case 36299:case 36307:return oi;case 35680:case 36300:case 36308:case 36293:return si;case 36289:case 36303:case 36311:case 36292:return ci}}var ui=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ur(t.type)}},di=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=li(t.type)}},fi=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},pi=/(\w+)(\])?(\[|\.)?/g;function mi(e,t){e.seq.push(t),e.map[t.id]=t}function hi(e,t,n){let r=e.name,i=r.length;for(pi.lastIndex=0;;){let a=pi.exec(r),o=pi.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){mi(n,l===void 0?new ui(s,e,t):new di(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fi(s),mi(n,e)),n=e}}}var gi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hi(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _i(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vi=37297,yi=0;function bi(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var xi=new c;function Si(t){je._getMatrix(xi,je.workingColorSpace,t);let n=`mat3( ${xi.elements.map(e=>e.toFixed(4))} )`;switch(je.getTransfer(t)){case le:return[n,`LinearTransferOETF`];case st:return[n,`sRGBTransferOETF`];default:return e(`WebGLProgram: Unsupported color space: `,t),[n,`LinearTransferOETF`]}}function Ci(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+bi(e.getShaderSource(t),r)}return i}function wi(e,t){let n=Si(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Ti={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ei(t,n){let r=Ti[n];return r===void 0?(e(`WebGLProgram: Unsupported toneMapping:`,n),`vec3 `+t+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+t+`( vec3 color ) { return `+r+`ToneMapping( color ); }`}var Di=new z;function Oi(){return je.getLuminanceCoefficients(Di),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Di.x.toFixed(4)}, ${Di.y.toFixed(4)}, ${Di.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ki(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Mi).join(`
`)}function Ai(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ji(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Mi(e){return e!==``}function Ni(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fi=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ii(e){return e.replace(Fi,Ri)}var Li=new Map;function Ri(t,n){let r=Cn[n];if(r===void 0){let t=Li.get(n);if(t!==void 0)r=Cn[t],e(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,n,t);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+n+`>`)}return Ii(r)}var zi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bi(e){return e.replace(zi,Vi)}function Vi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Hi(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ui={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Wi(e){return Ui[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Gi={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Ki(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Gi[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var qi={302:`ENVMAP_MODE_REFRACTION`};function Ji(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:qi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Yi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Xi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Yi[e.combine]||`ENVMAP_BLENDING_NONE`}function Zi(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Qi(t,n,r,i){let a=t.getContext(),o=r.defines,s=r.vertexShader,c=r.fragmentShader,l=Wi(r),u=Ki(r),d=Ji(r),f=Xi(r),p=Zi(r),m=ki(r),h=Ai(o),g=a.createProgram(),_,v,y=r.glslVersion?`#version `+r.glslVersion+`
`:``;r.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,h].filter(Mi).join(`
`),_.length>0&&(_+=`
`),v=[`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,h].filter(Mi).join(`
`),v.length>0&&(v+=`
`)):(_=[Hi(r),`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,h,r.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,r.batching?`#define USE_BATCHING`:``,r.batchingColor?`#define USE_BATCHING_COLOR`:``,r.instancing?`#define USE_INSTANCING`:``,r.instancingColor?`#define USE_INSTANCING_COLOR`:``,r.instancingMorph?`#define USE_INSTANCING_MORPH`:``,r.useFog&&r.fog?`#define USE_FOG`:``,r.useFog&&r.fogExp2?`#define FOG_EXP2`:``,r.map?`#define USE_MAP`:``,r.envMap?`#define USE_ENVMAP`:``,r.envMap?`#define `+d:``,r.lightMap?`#define USE_LIGHTMAP`:``,r.aoMap?`#define USE_AOMAP`:``,r.bumpMap?`#define USE_BUMPMAP`:``,r.normalMap?`#define USE_NORMALMAP`:``,r.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,r.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,r.displacementMap?`#define USE_DISPLACEMENTMAP`:``,r.emissiveMap?`#define USE_EMISSIVEMAP`:``,r.anisotropy?`#define USE_ANISOTROPY`:``,r.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,r.clearcoatMap?`#define USE_CLEARCOATMAP`:``,r.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,r.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,r.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,r.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,r.specularMap?`#define USE_SPECULARMAP`:``,r.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,r.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,r.roughnessMap?`#define USE_ROUGHNESSMAP`:``,r.metalnessMap?`#define USE_METALNESSMAP`:``,r.alphaMap?`#define USE_ALPHAMAP`:``,r.alphaHash?`#define USE_ALPHAHASH`:``,r.transmission?`#define USE_TRANSMISSION`:``,r.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,r.thicknessMap?`#define USE_THICKNESSMAP`:``,r.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,r.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,r.mapUv?`#define MAP_UV `+r.mapUv:``,r.alphaMapUv?`#define ALPHAMAP_UV `+r.alphaMapUv:``,r.lightMapUv?`#define LIGHTMAP_UV `+r.lightMapUv:``,r.aoMapUv?`#define AOMAP_UV `+r.aoMapUv:``,r.emissiveMapUv?`#define EMISSIVEMAP_UV `+r.emissiveMapUv:``,r.bumpMapUv?`#define BUMPMAP_UV `+r.bumpMapUv:``,r.normalMapUv?`#define NORMALMAP_UV `+r.normalMapUv:``,r.displacementMapUv?`#define DISPLACEMENTMAP_UV `+r.displacementMapUv:``,r.metalnessMapUv?`#define METALNESSMAP_UV `+r.metalnessMapUv:``,r.roughnessMapUv?`#define ROUGHNESSMAP_UV `+r.roughnessMapUv:``,r.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+r.anisotropyMapUv:``,r.clearcoatMapUv?`#define CLEARCOATMAP_UV `+r.clearcoatMapUv:``,r.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+r.clearcoatNormalMapUv:``,r.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+r.clearcoatRoughnessMapUv:``,r.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+r.iridescenceMapUv:``,r.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+r.iridescenceThicknessMapUv:``,r.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+r.sheenColorMapUv:``,r.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+r.sheenRoughnessMapUv:``,r.specularMapUv?`#define SPECULARMAP_UV `+r.specularMapUv:``,r.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+r.specularColorMapUv:``,r.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+r.specularIntensityMapUv:``,r.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+r.transmissionMapUv:``,r.thicknessMapUv?`#define THICKNESSMAP_UV `+r.thicknessMapUv:``,r.vertexTangents&&r.flatShading===!1?`#define USE_TANGENT`:``,r.vertexNormals?`#define HAS_NORMAL`:``,r.vertexColors?`#define USE_COLOR`:``,r.vertexAlphas?`#define USE_COLOR_ALPHA`:``,r.vertexUv1s?`#define USE_UV1`:``,r.vertexUv2s?`#define USE_UV2`:``,r.vertexUv3s?`#define USE_UV3`:``,r.pointsUvs?`#define USE_POINTS_UV`:``,r.flatShading?`#define FLAT_SHADED`:``,r.skinning?`#define USE_SKINNING`:``,r.morphTargets?`#define USE_MORPHTARGETS`:``,r.morphNormals&&r.flatShading===!1?`#define USE_MORPHNORMALS`:``,r.morphColors?`#define USE_MORPHCOLORS`:``,r.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+r.morphTextureStride:``,r.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+r.morphTargetsCount:``,r.doubleSided?`#define DOUBLE_SIDED`:``,r.flipSided?`#define FLIP_SIDED`:``,r.shadowMapEnabled?`#define USE_SHADOWMAP`:``,r.shadowMapEnabled?`#define `+l:``,r.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,r.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,r.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,r.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Mi).join(`
`),v=[Hi(r),`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,h,r.useFog&&r.fog?`#define USE_FOG`:``,r.useFog&&r.fogExp2?`#define FOG_EXP2`:``,r.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,r.map?`#define USE_MAP`:``,r.matcap?`#define USE_MATCAP`:``,r.envMap?`#define USE_ENVMAP`:``,r.envMap?`#define `+u:``,r.envMap?`#define `+d:``,r.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,r.lightMap?`#define USE_LIGHTMAP`:``,r.aoMap?`#define USE_AOMAP`:``,r.bumpMap?`#define USE_BUMPMAP`:``,r.normalMap?`#define USE_NORMALMAP`:``,r.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,r.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,r.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,r.emissiveMap?`#define USE_EMISSIVEMAP`:``,r.anisotropy?`#define USE_ANISOTROPY`:``,r.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,r.clearcoat?`#define USE_CLEARCOAT`:``,r.clearcoatMap?`#define USE_CLEARCOATMAP`:``,r.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,r.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,r.dispersion?`#define USE_DISPERSION`:``,r.retroreflection?`#define USE_RETROREFLECTION`:``,r.iridescence?`#define USE_IRIDESCENCE`:``,r.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,r.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,r.specularMap?`#define USE_SPECULARMAP`:``,r.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,r.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,r.roughnessMap?`#define USE_ROUGHNESSMAP`:``,r.metalnessMap?`#define USE_METALNESSMAP`:``,r.alphaMap?`#define USE_ALPHAMAP`:``,r.alphaTest?`#define USE_ALPHATEST`:``,r.alphaHash?`#define USE_ALPHAHASH`:``,r.sheen?`#define USE_SHEEN`:``,r.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,r.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,r.transmission?`#define USE_TRANSMISSION`:``,r.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,r.thicknessMap?`#define USE_THICKNESSMAP`:``,r.vertexTangents&&r.flatShading===!1?`#define USE_TANGENT`:``,r.vertexColors||r.instancingColor?`#define USE_COLOR`:``,r.vertexAlphas||r.batchingColor?`#define USE_COLOR_ALPHA`:``,r.vertexUv1s?`#define USE_UV1`:``,r.vertexUv2s?`#define USE_UV2`:``,r.vertexUv3s?`#define USE_UV3`:``,r.pointsUvs?`#define USE_POINTS_UV`:``,r.gradientMap?`#define USE_GRADIENTMAP`:``,r.flatShading?`#define FLAT_SHADED`:``,r.doubleSided?`#define DOUBLE_SIDED`:``,r.flipSided?`#define FLIP_SIDED`:``,r.shadowMapEnabled?`#define USE_SHADOWMAP`:``,r.shadowMapEnabled?`#define `+l:``,r.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,r.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,r.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,r.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,r.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,r.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,r.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,r.toneMapping===0?``:`#define TONE_MAPPING`,r.toneMapping===0?``:Cn.tonemapping_pars_fragment,r.toneMapping===0?``:Ei(`toneMapping`,r.toneMapping),r.dithering?`#define DITHERING`:``,r.opaque?`#define OPAQUE`:``,Cn.colorspace_pars_fragment,wi(`linearToOutputTexel`,r.outputColorSpace),Oi(),r.useDepthPacking?`#define DEPTH_PACKING `+r.depthPacking:``,`
`].filter(Mi).join(`
`)),s=Ii(s),s=Ni(s,r),s=Pi(s,r),c=Ii(c),c=Ni(c,r),c=Pi(c,r),s=Bi(s),c=Bi(c),r.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,r.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,r.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=_i(a,a.VERTEX_SHADER,b),C=_i(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),r.index0AttributeName===void 0?r.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,r.index0AttributeName),a.linkProgram(g);function w(n){if(t.debug.checkShaderErrors){let r=a.getProgramInfoLog(g)||``,i=a.getShaderInfoLog(S)||``,o=a.getShaderInfoLog(C)||``,s=r.trim(),c=i.trim(),l=o.trim(),u=!0,d=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(u=!1,typeof t.debug.onShaderError==`function`)t.debug.onShaderError(a,g,S,C);else{let e=Ci(a,S,`vertex`),t=Ci(a,C,`fragment`);Vt(`WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+n.name+`
Material Type: `+n.type+`

Program Info Log: `+s+`
`+e+`
`+t)}}else s===``?(c===``||l===``)&&(d=!1):e(`WebGLProgram: Program Info Log:`,s);d&&(n.diagnostics={runnable:u,programLog:s,vertexShader:{log:c,prefix:_},fragmentShader:{log:l,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new gi(a,g),E=ji(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,vi)),D},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=yi++,this.cacheKey=n,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var $i=0,ea=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ta(e),t.set(e,n)),n}},ta=class{constructor(e){this.id=$i++,this.code=e,this.usedTimes=0}};function na(e){return e===1030||e===37490||e===36285}function ra(t,n,r,i,a,o){let s=new ln,c=new ea,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,d,g,_){let v=d.fog,y=g.geometry,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,x=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,S=n.get(a.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&e(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0;y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3);let O,k,A,j;if(w){let e=wn[w];O=e.vertexShader,k=e.fragmentShader}else{O=a.vertexShader,k=a.fragmentShader;let e=c.getVertexShaderStage(a),t=c.getFragmentShaderStage(a);c.update(a,e,t),A=e.id,j=t.id}let M=t.getRenderTarget(),N=t.state.buffers.depth.getReversed(),ee=g.isInstancedMesh===!0,P=g.isBatchedMesh===!0,te=!!a.map,F=!!a.matcap,ne=!!S,re=!!a.aoMap,ie=!!a.lightMap,I=!!a.bumpMap&&a.wireframe===!1,L=!!a.normalMap,ae=!!a.displacementMap,R=!!a.emissiveMap,oe=!!a.metalnessMap,se=!!a.roughnessMap,ce=a.anisotropy>0,le=a.clearcoat>0,ue=a.dispersion>0,de=a.retroreflectivity>0,fe=a.iridescence>0,pe=a.sheen>0,me=a.transmission>0,he=ce&&!!a.anisotropyMap,ge=le&&!!a.clearcoatMap,_e=le&&!!a.clearcoatNormalMap,ve=le&&!!a.clearcoatRoughnessMap,ye=fe&&!!a.iridescenceMap,be=fe&&!!a.iridescenceThicknessMap,z=pe&&!!a.sheenColorMap,xe=pe&&!!a.sheenRoughnessMap,Se=!!a.specularMap,Ce=!!a.specularColorMap,we=!!a.specularIntensityMap,Te=me&&!!a.transmissionMap,Ee=me&&!!a.thicknessMap,De=!!a.gradientMap,Oe=!!a.alphaMap,ke=a.alphaTest>0,B=!!a.alphaHash,Ae=!!a.extensions,V=0;a.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(V=t.toneMapping);let Me={shaderID:w,shaderType:a.type,shaderName:a.name,vertexShader:O,fragmentShader:k,defines:a.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:P,batchingColor:P&&g._colorsTexture!==null,instancing:ee,instancingColor:ee&&g.instanceColor!==null,instancingMorph:ee&&g.morphTexture!==null,outputColorSpace:M===null?t.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:te,matcap:F,envMap:ne,envMapMode:ne&&S.mapping,envMapCubeUVHeight:C,aoMap:re,lightMap:ie,bumpMap:I,normalMap:L,displacementMap:ae,emissiveMap:R,normalMapObjectSpace:L&&a.normalMapType===1,normalMapTangentSpace:L&&a.normalMapType===0,packedNormalMap:L&&a.normalMapType===0&&na(a.normalMap.format),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:he,clearcoat:le,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:z,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:me,transmissionMap:Te,thicknessMap:Ee,gradientMap:De,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:B,combine:a.combine,mapUv:te&&h(a.map.channel),aoMapUv:re&&h(a.aoMap.channel),lightMapUv:ie&&h(a.lightMap.channel),bumpMapUv:I&&h(a.bumpMap.channel),normalMapUv:L&&h(a.normalMap.channel),displacementMapUv:ae&&h(a.displacementMap.channel),emissiveMapUv:R&&h(a.emissiveMap.channel),metalnessMapUv:oe&&h(a.metalnessMap.channel),roughnessMapUv:se&&h(a.roughnessMap.channel),anisotropyMapUv:he&&h(a.anisotropyMap.channel),clearcoatMapUv:ge&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:_e&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:be&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:z&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:xe&&h(a.sheenRoughnessMap.channel),specularMapUv:Se&&h(a.specularMap.channel),specularColorMapUv:Ce&&h(a.specularColorMap.channel),specularIntensityMapUv:we&&h(a.specularIntensityMap.channel),transmissionMapUv:Te&&h(a.transmissionMap.channel),thicknessMapUv:Ee&&h(a.thicknessMap.channel),alphaMapUv:Oe&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(L||ce),vertexNormals:!!y.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!y.attributes.uv&&(te||Oe),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||y.attributes.normal===void 0&&L===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:N,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:_.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:t.shadowMap.enabled&&u.length>0,shadowMapType:t.shadowMap.type,toneMapping:V,decodeVideoTexture:te&&a.map.isVideoTexture===!0&&je.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&a.emissiveMap.isVideoTexture===!0&&je.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ae&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&a.extensions.multiDraw===!0||P)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function _(e){let n=[];if(e.shaderID?n.push(e.shaderID):(n.push(e.customVertexShaderID),n.push(e.customFragmentShaderID)),e.defines!==void 0)for(let t in e.defines)n.push(t),n.push(e.defines[t]);return e.isRawShaderMaterial===!1&&(v(n,e),y(n,e),n.push(t.outputColorSpace)),n.push(e.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=wn[t];n=de.clone(e.uniforms)}else n=e.uniforms;return n}function x(e,n){let r=d.get(n);return r===void 0?(r=new Qi(t,n,e,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function ia(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function aa(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oa(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sa(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||aa),r.length>1&&r.sort(t||oa),i.length>1&&i.sort(t||oa)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ca(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new sa,e.set(t,[i])):n>=r.length?(i=new sa,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function la(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new s};break;case`SpotLight`:n={position:new z,direction:new z,color:new s,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new s,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new s,groundColor:new s};break;case`RectAreaLight`:n={color:new s,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function ua(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var da=0;function fa(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pa(e){let t=new la,n=ua(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new V,o=new V;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(fa);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=da++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ma(e){let t=new pa(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function ha(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ma(e),t.set(n,[a])):r>=i.length?(a=new ma(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ga=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_a=`uniform sampler2D shadow_pass;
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
}`,va=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ya=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ba=new V,xa=new z,Sa=new z;function Ca(t,n,r){let i=new lt,a=new I,o=new I,s=new _n,c=new H,l=new T,u={},d=r.maxTextureSize,f={0:1,1:0,2:2},p=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:ga,fragmentShader:_a}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new ce;h.setAttribute(`position`,new R(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new k(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(n,r,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||n.length===0)return;this.type===2&&(e(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==this.type;m&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=n.length;l<u;l++){let u=n[l],f=u.shadow;if(f===void 0){e(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let h=f.getFrameExtents();a.multiply(h),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/h.x),a.x=o.x*h.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/h.y),a.y=o.y*h.y,f.mapSize.y=o.y));let g=t.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){e(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new D(a.x,a.y,{format:ee,type:ft,minFilter:kt,magFilter:kt,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new _e(a.x,a.y,Rt),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=Le,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Re,f.map.depthTexture.magFilter=Re}else u.isPointLight?(f.map=new er(a.x),f.map.depthTexture=new Pe(a.x,se)):(f.map=new D(a.x,a.y),f.map.depthTexture=new _e(a.x,a.y,se)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=Le,this.type===1?(f.map.depthTexture.compareFunction=g?518:515,f.map.depthTexture.minFilter=kt,f.map.depthTexture.magFilter=kt):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Re,f.map.depthTexture.magFilter=Re);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==a.x||f.map.height!==a.y)&&f.map.setSize(a.x,a.y);let _=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);for(let e=0;e<_;e++){let n=f.getCamera(e);if(u.isPointLight){let t=f.camera,n=f.matrix,r=u.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),xa.setFromMatrixPosition(u.matrixWorld),t.position.copy(xa),Sa.copy(t.position),Sa.add(va[e]),t.up.copy(ya[e]),t.lookAt(Sa),t.updateMatrixWorld(),n.makeTranslation(-xa.x,-xa.y,-xa.z),ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),f._frustum.setFromProjectionMatrix(ba,t.coordinateSystem,t.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)t.setRenderTarget(f.map,e),t.clear();else{e===0&&(t.setRenderTarget(f.map),t.clear());let n=f.getViewport(e);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),p.viewport(s)}i=f.getFrustum(e),x(r,c,n,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,t.setRenderTarget(l,u,f)};function y(e,r){let i=n.update(g);p.defines.VSM_SAMPLES!==e.blurSamples&&(p.defines.VSM_SAMPLES=e.blurSamples,m.defines.VSM_SAMPLES=e.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),e.mapPass===null?e.mapPass=new D(a.x,a.y,{format:ee,type:ft}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),p.uniforms.shadow_pass.value=e.map.depthTexture,p.uniforms.resolution.value.set(e.map.width,e.map.height),p.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=e.mapPass.texture,m.uniforms.resolution.value.set(e.map.width,e.map.height),m.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(r,null,i,m,g,null)}function b(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function x(e,r,a,o,s){if(e.visible===!1)return;if(e.layers.test(r.layers)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&s===3)&&(!e.frustumCulled||e.intersectsFrustum(i))){e.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,e.matrixWorld);let i=n.update(e),c=e.material;if(Array.isArray(c)){let n=i.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=c[u.materialIndex];if(d&&d.visible){let n=b(e,d,o,s);e.onBeforeShadow(t,e,r,a,i,n,u),t.renderBufferDirect(a,null,i,n,e,u),e.onAfterShadow(t,e,r,a,i,n,u)}}}else if(c.visible){let n=b(e,c,o,s);e.onBeforeShadow(t,e,r,a,i,n,null),t.renderBufferDirect(a,null,i,n,e,null),e.onAfterShadow(t,e,r,a,i,n,null)}}let c=e.children;for(let e=0,t=c.length;e<t;e++)x(c[e],r,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function wa(e,t){function n(){let t=!1,n=new _n,r=null,i=new _n(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Zt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,c=new i,l=new WeakMap,u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new s(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,P=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ee=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(te)[1]),ee=P>=1);let F=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),I=new _n().fromArray(re),L=new _n().fromArray(ie);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),c.setClear(0),oe(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),oe(e.CULL_FACE),pe(0);function oe(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function se(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function ce(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return g!==t&&(e.useProgram(t),g=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0){_===!0&&(se(e.BLEND),_=!1);return}if(_===!1&&(oe(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Vt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Vt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Vt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Vt(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}return}a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(de[n],de[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function me(t,n){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ge(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function _e(t){t!==A&&(ee&&e.lineWidth(t),A=t)}function ve(t,n,r){t?(oe(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ye(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+N-1),F!==t&&(e.activeTexture(t),F=t)}function z(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+N-1:F);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)}function xe(){let t=ne[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){Vt(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){Vt(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){Vt(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){Vt(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Vt(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Vt(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){Vt(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){Vt(`WebGLState:`,e)}}function B(){try{e.texImage2D(...arguments)}catch(e){Vt(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){Vt(`WebGLState:`,e)}}function je(t){return f[t]===void 0?e.getParameter(t):f[t]}function V(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function Me(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))}function Ne(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))}function Pe(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function H(t,n){let r=u.get(n).get(t);l.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),l.set(n,r))}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},F=null,ne={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new s(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),c.reset()}return{buffers:{color:a,depth:o,stencil:c},enable:oe,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:z,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:B,texImage3D:Ae,pixelStorei:V,getParameter:je,updateUBOMapping:Pe,uniformBlockBinding:H,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Me,viewport:Ne,reset:Fe}}function Ta(t,n,r,i,o,s,c){let l=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new I,f=new WeakMap,p=new Set,m,h=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ne(`canvas`)}function v(t,n,r){let i=1,a=Oe(t);if((a.width>r||a.height>r)&&(i=r/Math.max(a.width,a.height)),i<1){if(typeof HTMLImageElement<`u`&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&t instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&t instanceof ImageBitmap||typeof VideoFrame<`u`&&t instanceof VideoFrame){let r=Math.floor(i*a.width),o=Math.floor(i*a.height);m===void 0&&(m=_(r,o));let s=n?_(r,o):m;return s.width=r,s.height=o,s.getContext(`2d`).drawImage(t,0,0,r,o),e(`WebGLRenderer: Texture has been resized from (`+a.width+`x`+a.height+`) to (`+r+`x`+o+`).`),s}return`data`in t&&e(`WebGLRenderer: Image in DataTexture is too big (`+a.width+`x`+a.height+`).`),t}return t}function y(e){return e.generateMipmaps}function b(e){t.generateMipmap(e)}function x(e){return e.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?t.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(r,i,a,o,s,c=!1){if(r!==null){if(t[r]!==void 0)return t[r];e(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+r+`'`)}let l;o&&(l=n.get(`EXT_texture_norm16`),l||e(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=i;if(i===t.RED&&(a===t.FLOAT&&(u=t.R32F),a===t.HALF_FLOAT&&(u=t.R16F),a===t.UNSIGNED_BYTE&&(u=t.R8),a===t.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===t.SHORT&&l&&(u=l.R16_SNORM_EXT)),i===t.RED_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.R8UI),a===t.UNSIGNED_SHORT&&(u=t.R16UI),a===t.UNSIGNED_INT&&(u=t.R32UI),a===t.BYTE&&(u=t.R8I),a===t.SHORT&&(u=t.R16I),a===t.INT&&(u=t.R32I)),i===t.RG&&(a===t.FLOAT&&(u=t.RG32F),a===t.HALF_FLOAT&&(u=t.RG16F),a===t.UNSIGNED_BYTE&&(u=t.RG8),a===t.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===t.SHORT&&l&&(u=l.RG16_SNORM_EXT)),i===t.RG_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.RG8UI),a===t.UNSIGNED_SHORT&&(u=t.RG16UI),a===t.UNSIGNED_INT&&(u=t.RG32UI),a===t.BYTE&&(u=t.RG8I),a===t.SHORT&&(u=t.RG16I),a===t.INT&&(u=t.RG32I)),i===t.RGB_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.RGB8UI),a===t.UNSIGNED_SHORT&&(u=t.RGB16UI),a===t.UNSIGNED_INT&&(u=t.RGB32UI),a===t.BYTE&&(u=t.RGB8I),a===t.SHORT&&(u=t.RGB16I),a===t.INT&&(u=t.RGB32I)),i===t.RGBA_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.RGBA8UI),a===t.UNSIGNED_SHORT&&(u=t.RGBA16UI),a===t.UNSIGNED_INT&&(u=t.RGBA32UI),a===t.BYTE&&(u=t.RGBA8I),a===t.SHORT&&(u=t.RGBA16I),a===t.INT&&(u=t.RGBA32I)),i===t.RGB&&(a===t.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===t.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===t.UNSIGNED_INT_5_9_9_9_REV&&(u=t.RGB9_E5),a===t.UNSIGNED_INT_10F_11F_11F_REV&&(u=t.R11F_G11F_B10F)),i===t.RGBA){let e=c?le:je.getTransfer(s);a===t.FLOAT&&(u=t.RGBA32F),a===t.HALF_FLOAT&&(u=t.RGBA16F),a===t.UNSIGNED_BYTE&&(u=e===`srgb`?t.SRGB8_ALPHA8:t.RGBA8),a===t.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===t.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===t.UNSIGNED_SHORT_4_4_4_4&&(u=t.RGBA4),a===t.UNSIGNED_SHORT_5_5_5_1&&(u=t.RGB5_A1)}return(u===t.R16F||u===t.R32F||u===t.RG16F||u===t.RG32F||u===t.RGBA16F||u===t.RGBA32F)&&n.get(`EXT_color_buffer_float`),u}function C(n,r){let i;return n?r===null||r===1014||r===1020?i=t.DEPTH24_STENCIL8:r===1015?i=t.DEPTH32F_STENCIL8:r===1012&&(i=t.DEPTH24_STENCIL8,e(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):r===null||r===1014||r===1020?i=t.DEPTH_COMPONENT24:r===1015?i=t.DEPTH_COMPONENT32F:r===1012&&(i=t.DEPTH_COMPONENT16),i}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=e.target;t.removeEventListener(`dispose`,T),D(t),t.isVideoTexture&&f.delete(t),t.isHTMLTexture&&p.delete(t)}function E(e){let t=e.target;t.removeEventListener(`dispose`,E),k(t)}function D(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=h.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&O(e),Object.keys(r).length===0&&h.delete(n)}i.remove(e)}function O(e){let n=i.get(e);t.deleteTexture(n.__webglTexture);let r=e.source,a=h.get(r);delete a[n.__cacheKey],c.memory.textures--}function k(e){let n=i.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),i.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(n.__webglFramebuffer[e]))for(let r=0;r<n.__webglFramebuffer[e].length;r++)t.deleteFramebuffer(n.__webglFramebuffer[e][r]);else t.deleteFramebuffer(n.__webglFramebuffer[e]);n.__webglDepthbuffer&&t.deleteRenderbuffer(n.__webglDepthbuffer[e])}else{if(Array.isArray(n.__webglFramebuffer))for(let e=0;e<n.__webglFramebuffer.length;e++)t.deleteFramebuffer(n.__webglFramebuffer[e]);else t.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&t.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&t.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let e=0;e<n.__webglColorRenderbuffer.length;e++)n.__webglColorRenderbuffer[e]&&t.deleteRenderbuffer(n.__webglColorRenderbuffer[e]);n.__webglDepthRenderbuffer&&t.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,n=r.length;e<n;e++){let n=i.get(r[e]);n.__webglTexture&&(t.deleteTexture(n.__webglTexture),c.memory.textures--),i.remove(r[e])}i.remove(e)}let A=0;function j(){A=0}function M(){return A}function ee(e){A=e}function P(){let t=A;return t>=o.maxTextures&&e(`WebGLTextures: Trying to use `+(t+1)+` texture units while this GPU supports only `+o.maxTextures),A+=1,t}function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(n,a){let o=i.get(n);if(n.isVideoTexture&&Ee(n),n.isRenderTargetTexture===!1&&n.isExternalTexture!==!0&&n.version>0&&o.__version!==n.version){let t=n.image;if(t===null)e(`WebGLRenderer: Texture marked for update but no image data found.`);else if(t.complete===!1)e(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(o,n,a);return}}else n.isExternalTexture&&(o.__webglTexture=n.sourceTexture?n.sourceTexture:null);r.bindTexture(t.TEXTURE_2D,o.__webglTexture,t.TEXTURE0+a)}function re(e,n){let a=i.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&a.__version!==e.version){fe(a,e,n);return}e.isExternalTexture&&(a.__webglTexture=e.sourceTexture?e.sourceTexture:null),r.bindTexture(t.TEXTURE_2D_ARRAY,a.__webglTexture,t.TEXTURE0+n)}function ie(e,n){let a=i.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&a.__version!==e.version){fe(a,e,n);return}r.bindTexture(t.TEXTURE_3D,a.__webglTexture,t.TEXTURE0+n)}function L(e,n){let a=i.get(e);if(e.isCubeDepthTexture!==!0&&e.version>0&&a.__version!==e.version){pe(a,e,n);return}r.bindTexture(t.TEXTURE_CUBE_MAP,a.__webglTexture,t.TEXTURE0+n)}let ae={[pt]:t.REPEAT,[vn]:t.CLAMP_TO_EDGE,[Ue]:t.MIRRORED_REPEAT},R={[Re]:t.NEAREST,[ve]:t.NEAREST_MIPMAP_NEAREST,[Ye]:t.NEAREST_MIPMAP_LINEAR,[kt]:t.LINEAR,[Tt]:t.LINEAR_MIPMAP_NEAREST,[a]:t.LINEAR_MIPMAP_LINEAR},oe={512:t.NEVER,519:t.ALWAYS,513:t.LESS,515:t.LEQUAL,514:t.EQUAL,518:t.GEQUAL,516:t.GREATER,517:t.NOTEQUAL};function se(r,a){if(a.type===1015&&n.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&e(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),t.texParameteri(r,t.TEXTURE_WRAP_S,ae[a.wrapS]),t.texParameteri(r,t.TEXTURE_WRAP_T,ae[a.wrapT]),(r===t.TEXTURE_3D||r===t.TEXTURE_2D_ARRAY)&&t.texParameteri(r,t.TEXTURE_WRAP_R,ae[a.wrapR]),t.texParameteri(r,t.TEXTURE_MAG_FILTER,R[a.magFilter]),t.texParameteri(r,t.TEXTURE_MIN_FILTER,R[a.minFilter]),a.compareFunction&&(t.texParameteri(r,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(r,t.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){let e=n.get(`EXT_texture_filter_anisotropic`);t.texParameterf(r,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,o.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function ce(e,n){let r=!1;e.__webglInit===void 0&&(e.__webglInit=!0,n.addEventListener(`dispose`,T));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=te(n);if(o!==e.__cacheKey){a[o]===void 0&&(a[o]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[e.__cacheKey];i!==void 0&&(a[e.__cacheKey].usedTimes--,i.usedTimes===0&&O(n)),e.__cacheKey=o,e.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(e,n,i,a){let o=e.updateRanges;if(o.length===0)r.texSubImage2D(t.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=ue(r.start,n.width,4),c=ue(t.start,n.width,4);r.start<=i+1&&a===c&&ue(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(t.UNPACK_ROW_LENGTH),l=r.getParameter(t.UNPACK_SKIP_PIXELS),u=r.getParameter(t.UNPACK_SKIP_ROWS);r.pixelStorei(t.UNPACK_ROW_LENGTH,n.width);for(let e=0,s=o.length;e<s;e++){let s=o[e],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(t.UNPACK_SKIP_PIXELS,u),r.pixelStorei(t.UNPACK_SKIP_ROWS,d),r.texSubImage2D(t.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}e.clearUpdateRanges(),r.pixelStorei(t.UNPACK_ROW_LENGTH,c),r.pixelStorei(t.UNPACK_SKIP_PIXELS,l),r.pixelStorei(t.UNPACK_SKIP_ROWS,u)}}function fe(n,a,c){let l=t.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(l=t.TEXTURE_2D_ARRAY),a.isData3DTexture&&(l=t.TEXTURE_3D);let u=ce(n,a),d=a.source;r.bindTexture(l,n.__webglTexture,t.TEXTURE0+c);let f=i.get(d);if(d.version!==f.__version||u===!0){if(r.activeTexture(t.TEXTURE0+c),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let e=je.getPrimaries(je.workingColorSpace),n=a.colorSpace===``?null:je.getPrimaries(a.colorSpace),i=a.colorSpace===``||e===n?t.NONE:t.BROWSER_DEFAULT_WEBGL;r.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),r.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),r.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}r.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment);let n=v(a.image,!1,o.maxTextureSize);n=De(a,n);let i=s.convert(a.format,a.colorSpace),m=s.convert(a.type),h=S(a.internalFormat,i,m,a.normalized,a.colorSpace,a.isVideoTexture);se(l,a);let g,_=a.mipmaps,x=a.isVideoTexture!==!0,T=f.__version===void 0||u===!0,E=d.dataReady,D=w(a,n);if(a.isDepthTexture)h=C(a.format===Je,a.type),T&&(x?r.texStorage2D(t.TEXTURE_2D,1,h,n.width,n.height):r.texImage2D(t.TEXTURE_2D,0,h,n.width,n.height,0,i,m,null));else if(a.isDataTexture){if(_.length>0){x&&T&&r.texStorage2D(t.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let e=0,n=_.length;e<n;e++)g=_[e],x?E&&r.texSubImage2D(t.TEXTURE_2D,e,0,0,g.width,g.height,i,m,g.data):r.texImage2D(t.TEXTURE_2D,e,h,g.width,g.height,0,i,m,g.data);a.generateMipmaps=!1}else x?(T&&r.texStorage2D(t.TEXTURE_2D,D,h,n.width,n.height),E&&de(a,n,i,m)):r.texImage2D(t.TEXTURE_2D,0,h,n.width,n.height,0,i,m,n.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){x&&T&&r.texStorage3D(t.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,n.depth);for(let o=0,s=_.length;o<s;o++)if(g=_[o],a.format!==1023){if(i!==null){if(x){if(E){if(a.layerUpdates.size>0){let e=N(g.width,g.height,a.format,a.type);for(let n of a.layerUpdates){let a=g.data.subarray(n*e/g.data.BYTES_PER_ELEMENT,(n+1)*e/g.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,o,0,0,n,g.width,g.height,1,i,a)}}else r.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,o,0,0,0,g.width,g.height,n.depth,i,g.data)}}else r.compressedTexImage3D(t.TEXTURE_2D_ARRAY,o,h,g.width,g.height,n.depth,0,g.data,0,0)}else e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&r.texSubImage3D(t.TEXTURE_2D_ARRAY,o,0,0,0,g.width,g.height,n.depth,i,m,g.data):r.texImage3D(t.TEXTURE_2D_ARRAY,o,h,g.width,g.height,n.depth,0,i,m,g.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{x&&T&&r.texStorage2D(t.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let n=0,o=_.length;n<o;n++)g=_[n],a.format===1023?x?E&&r.texSubImage2D(t.TEXTURE_2D,n,0,0,g.width,g.height,i,m,g.data):r.texImage2D(t.TEXTURE_2D,n,h,g.width,g.height,0,i,m,g.data):i===null?e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&r.compressedTexSubImage2D(t.TEXTURE_2D,n,0,0,g.width,g.height,i,g.data):r.compressedTexImage2D(t.TEXTURE_2D,n,h,g.width,g.height,0,g.data)}}else if(a.isDataArrayTexture){if(x){if(T&&r.texStorage3D(t.TEXTURE_2D_ARRAY,D,h,n.width,n.height,n.depth),E){if(a.layerUpdates.size>0){let e=N(n.width,n.height,a.format,a.type);for(let o of a.layerUpdates){let a=n.data.subarray(o*e/n.data.BYTES_PER_ELEMENT,(o+1)*e/n.data.BYTES_PER_ELEMENT);r.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,o,n.width,n.height,1,i,m,a)}a.clearLayerUpdates()}else r.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,n.width,n.height,n.depth,i,m,n.data)}}else r.texImage3D(t.TEXTURE_2D_ARRAY,0,h,n.width,n.height,n.depth,0,i,m,n.data)}else if(a.isData3DTexture)x?(T&&r.texStorage3D(t.TEXTURE_3D,D,h,n.width,n.height,n.depth),E&&r.texSubImage3D(t.TEXTURE_3D,0,0,0,0,n.width,n.height,n.depth,i,m,n.data)):r.texImage3D(t.TEXTURE_3D,0,h,n.width,n.height,n.depth,0,i,m,n.data);else if(a.isFramebufferTexture){if(T){if(x)r.texStorage2D(t.TEXTURE_2D,D,h,n.width,n.height);else{let e=n.width,a=n.height;for(let n=0;n<D;n++)r.texImage2D(t.TEXTURE_2D,n,h,e,a,0,i,m,null),e>>=1,a>>=1}}}else if(a.isHTMLTexture){if(`texElementImage2D`in t){let e=t.canvas;if(e.hasAttribute(`layoutsubtree`)||e.setAttribute(`layoutsubtree`,`true`),n.parentNode!==e){e.appendChild(n),p.add(a),e.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},e.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,n);else{let e=t.RGBA,r=t.RGBA,i=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,e,r,i,n)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let e=Oe(_[0]);r.texStorage2D(t.TEXTURE_2D,D,h,e.width,e.height)}for(let e=0,n=_.length;e<n;e++)g=_[e],x?E&&r.texSubImage2D(t.TEXTURE_2D,e,0,0,i,m,g):r.texImage2D(t.TEXTURE_2D,e,h,i,m,g);a.generateMipmaps=!1}else if(x){if(T){let e=Oe(n);r.texStorage2D(t.TEXTURE_2D,D,h,e.width,e.height)}E&&r.texSubImage2D(t.TEXTURE_2D,0,0,0,i,m,n)}else r.texImage2D(t.TEXTURE_2D,0,h,i,m,n);y(a)&&b(l),f.__version=d.version,a.onUpdate&&a.onUpdate(a)}n.__version=a.version}function pe(n,a,c){if(a.image.length!==6)return;let l=ce(n,a),u=a.source;r.bindTexture(t.TEXTURE_CUBE_MAP,n.__webglTexture,t.TEXTURE0+c);let d=i.get(u);if(u.version!==d.__version||l===!0){r.activeTexture(t.TEXTURE0+c);let n=je.getPrimaries(je.workingColorSpace),i=a.colorSpace===``?null:je.getPrimaries(a.colorSpace),f=a.colorSpace===``||n===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;r.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),r.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),r.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),r.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=v(a.image[e],!0,o.maxCubemapSize):h[e]=m?a.image[e].image:a.image[e],h[e]=De(a,h[e]);let g=h[0],_=s.convert(a.format,a.colorSpace),x=s.convert(a.type),C=S(a.internalFormat,_,x,a.normalized,a.colorSpace),T=a.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=w(a,g);se(t.TEXTURE_CUBE_MAP,a);let k;if(p){T&&E&&r.texStorage2D(t.TEXTURE_CUBE_MAP,O,C,g.width,g.height);for(let n=0;n<6;n++){k=h[n].mipmaps;for(let i=0;i<k.length;i++){let o=k[i];a.format===1023?T?D&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i,0,0,o.width,o.height,_,x,o.data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i,C,o.width,o.height,0,_,x,o.data):_===null?e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&r.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i,0,0,o.width,o.height,_,o.data):r.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i,C,o.width,o.height,0,o.data)}}}else{if(k=a.mipmaps,T&&E){k.length>0&&O++;let e=Oe(h[0]);r.texStorage2D(t.TEXTURE_CUBE_MAP,O,C,e.width,e.height)}for(let e=0;e<6;e++)if(m){T?D&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,h[e].width,h[e].height,_,x,h[e].data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,C,h[e].width,h[e].height,0,_,x,h[e].data);for(let n=0;n<k.length;n++){let i=k[n].image[e].image;T?D&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,0,0,i.width,i.height,_,x,i.data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,C,i.width,i.height,0,_,x,i.data)}}else{T?D&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_,x,h[e]):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,C,_,x,h[e]);for(let n=0;n<k.length;n++){let i=k[n];T?D&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,0,0,_,x,i.image[e]):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,C,_,x,i.image[e])}}}y(a)&&b(t.TEXTURE_CUBE_MAP),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}n.__version=a.version}function me(e,n,a,o,c,u){let d=s.convert(a.format,a.colorSpace),f=s.convert(a.type),p=S(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(n),h=i.get(a);if(h.__renderTarget=n,!m.__hasExternalTextures){let e=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);c===t.TEXTURE_3D||c===t.TEXTURE_2D_ARRAY?r.texImage3D(c,u,p,e,i,n.depth,0,d,f,null):r.texImage2D(c,u,p,e,i,0,d,f,null)}r.bindFramebuffer(t.FRAMEBUFFER,e),Te(n)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,o,c,h.__webglTexture,0,we(n)):(c===t.TEXTURE_2D||c>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,o,c,h.__webglTexture,u),r.bindFramebuffer(t.FRAMEBUFFER,null)}function he(e,n,r){if(t.bindRenderbuffer(t.RENDERBUFFER,e),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),s=n.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Te(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,we(n),o,n.width,n.height):r?t.renderbufferStorageMultisample(t.RENDERBUFFER,we(n),o,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,o,n.width,n.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,s,t.RENDERBUFFER,e)}else{let e=n.textures;for(let i=0;i<e.length;i++){let a=e[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=S(a.internalFormat,o,c,a.normalized,a.colorSpace);Te(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,we(n),u,n.width,n.height):r?t.renderbufferStorageMultisample(t.RENDERBUFFER,we(n),u,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,u,n.width,n.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ge(e,n,a){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(t.FRAMEBUFFER,e),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=i.get(n.depthTexture);if(c.__renderTarget=n,(!c.__webglTexture||n.depthTexture.image.width!==n.width||n.depthTexture.image.height!==n.height)&&(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),o){if(c.__webglInit===void 0&&(c.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,T)),c.__webglTexture===void 0){c.__webglTexture=t.createTexture(),r.bindTexture(t.TEXTURE_CUBE_MAP,c.__webglTexture),se(t.TEXTURE_CUBE_MAP,n.depthTexture);let e=s.convert(n.depthTexture.format),i=s.convert(n.depthTexture.type),a;n.depthTexture.format===1026?a=t.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(a=t.DEPTH24_STENCIL8);for(let r=0;r<6;r++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,a,n.width,n.height,0,e,i,null)}}else F(n.depthTexture,0);let u=c.__webglTexture,d=we(n),f=o?t.TEXTURE_CUBE_MAP_POSITIVE_X+a:t.TEXTURE_2D,p=n.depthTexture.format===1027?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Te(n)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,p,f,u,0,d):t.framebufferTexture2D(t.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)Te(n)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,p,f,u,0,d):t.framebufferTexture2D(t.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(e){let n=i.get(e),a=e.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==e.depthTexture){let t=e.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),t){let e=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,t.removeEventListener(`dispose`,e)};t.addEventListener(`dispose`,e),n.__depthDisposeCallback=e}n.__boundDepthTexture=t}if(e.depthTexture&&!n.__autoAllocateDepthBuffer){if(a)for(let t=0;t<6;t++)ge(n.__webglFramebuffer[t],e,t);else{let t=e.texture.mipmaps;t&&t.length>0?ge(n.__webglFramebuffer[0],e,0):ge(n.__webglFramebuffer,e,0)}}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(t.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=t.createRenderbuffer(),he(n.__webglDepthbuffer[i],e,!1);else{let r=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];t.bindRenderbuffer(t.RENDERBUFFER,a),t.framebufferRenderbuffer(t.FRAMEBUFFER,r,t.RENDERBUFFER,a)}}else{let i=e.texture.mipmaps;if(i&&i.length>0?r.bindFramebuffer(t.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(t.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=t.createRenderbuffer(),he(n.__webglDepthbuffer,e,!1);else{let r=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,i),t.framebufferRenderbuffer(t.FRAMEBUFFER,r,t.RENDERBUFFER,i)}}r.bindFramebuffer(t.FRAMEBUFFER,null)}function ye(e,n,r){let a=i.get(e);n!==void 0&&me(a.__webglFramebuffer,e,e.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),r!==void 0&&_e(e)}function be(e){let n=e.texture,a=i.get(e),o=i.get(n);e.addEventListener(`dispose`,E);let l=e.textures,u=e.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=t.createTexture()),o.__version=n.version,c.memory.textures++),u){a.__webglFramebuffer=[];for(let e=0;e<6;e++)if(n.mipmaps&&n.mipmaps.length>0){a.__webglFramebuffer[e]=[];for(let r=0;r<n.mipmaps.length;r++)a.__webglFramebuffer[e][r]=t.createFramebuffer()}else a.__webglFramebuffer[e]=t.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){a.__webglFramebuffer=[];for(let e=0;e<n.mipmaps.length;e++)a.__webglFramebuffer[e]=t.createFramebuffer()}else a.__webglFramebuffer=t.createFramebuffer();if(d)for(let e=0,n=l.length;e<n;e++){let n=i.get(l[e]);n.__webglTexture===void 0&&(n.__webglTexture=t.createTexture(),c.memory.textures++)}if(e.samples>0&&Te(e)===!1){a.__webglMultisampledFramebuffer=t.createFramebuffer(),a.__webglColorRenderbuffer=[],r.bindFramebuffer(t.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=s.convert(r.format,r.colorSpace),o=s.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),u=we(e);t.renderbufferStorageMultisample(t.RENDERBUFFER,u,c,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.RENDERBUFFER,a.__webglColorRenderbuffer[n])}t.bindRenderbuffer(t.RENDERBUFFER,null),e.depthBuffer&&(a.__webglDepthRenderbuffer=t.createRenderbuffer(),he(a.__webglDepthRenderbuffer,e,!0)),r.bindFramebuffer(t.FRAMEBUFFER,null)}}if(u){r.bindTexture(t.TEXTURE_CUBE_MAP,o.__webglTexture),se(t.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)me(a.__webglFramebuffer[r][i],e,n,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else me(a.__webglFramebuffer[r],e,n,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);y(n)&&b(t.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=i.get(o),c=t.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(c=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),se(c,o),me(a.__webglFramebuffer,e,o,t.COLOR_ATTACHMENT0+n,c,0),y(o)&&b(c)}r.unbindTexture()}else{let i=t.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),r.bindTexture(i,o.__webglTexture),se(i,n),n.mipmaps&&n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)me(a.__webglFramebuffer[r],e,n,t.COLOR_ATTACHMENT0,i,r);else me(a.__webglFramebuffer,e,n,t.COLOR_ATTACHMENT0,i,0);y(n)&&b(i),r.unbindTexture()}e.depthBuffer&&_e(e)}function z(e){let t=e.textures;for(let n=0,a=t.length;n<a;n++){let a=t[n];if(y(a)){let t=x(e),n=i.get(a).__webglTexture;r.bindTexture(t,n),b(t),r.unbindTexture()}}}let xe=[],Se=[];function Ce(e){if(e.samples>0){if(Te(e)===!1){let n=e.textures,a=e.width,o=e.height,s=t.COLOR_BUFFER_BIT,c=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,l=i.get(e),d=n.length>1;if(d)for(let e=0;e<n.length;e++)r.bindFramebuffer(t.FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,null),r.bindFramebuffer(t.FRAMEBUFFER,l.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,null,0);r.bindFramebuffer(t.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let f=e.texture.mipmaps;f&&f.length>0?r.bindFramebuffer(t.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):r.bindFramebuffer(t.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let r=0;r<n.length;r++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(s|=t.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(s|=t.STENCIL_BUFFER_BIT)),d){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,l.__webglColorRenderbuffer[r]);let e=i.get(n[r]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}t.blitFramebuffer(0,0,a,o,0,0,a,o,s,t.NEAREST),u===!0&&(xe.length=0,Se.length=0,xe.push(t.COLOR_ATTACHMENT0+r),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&(xe.push(c),Se.push(c),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Se)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,xe))}if(r.bindFramebuffer(t.READ_FRAMEBUFFER,null),r.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),d)for(let e=0;e<n.length;e++){r.bindFramebuffer(t.FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,l.__webglColorRenderbuffer[e]);let a=i.get(n[e]).__webglTexture;r.bindFramebuffer(t.FRAMEBUFFER,l.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,a,0)}r.bindFramebuffer(t.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&u){let n=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[n])}}}function we(e){return Math.min(o.maxSamples,e.samples)}function Te(e){let t=i.get(e);return e.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function De(t,n){let r=t.colorSpace,i=t.format,a=t.type;return t.isCompressedTexture===!0||t.isVideoTexture===!0||r!==`srgb-linear`&&r!==``&&(je.getTransfer(r)===`srgb`?(i!==1023||a!==1009)&&e(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Vt(`WebGLTextures: Unsupported texture color space:`,r)),n}function Oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=P,this.resetTextureUnits=j,this.getTextureUnits=M,this.setTextureUnits=ee,this.setTexture2D=F,this.setTexture2DArray=re,this.setTexture3D=ie,this.setTextureCube=L,this.rebindTextures=ye,this.setupRenderTarget=be,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Te,this.isReversedDepthBuffer=function(){return r.buffers.depth.getReversed()}}function Ea(e,t){function n(n,r=``){let i,a=je.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Da=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oa=`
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

}`,ka=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qt(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:Da,fragmentShader:Oa,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new k(new xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Aa=class extends It{constructor(t,n){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new ka,_={},v=n.getContextAttributes(),y=null,b=null,x=[],S=[],C=new I,w=null,T=null,E=new Pt;E.viewport=new _n;let O=new Pt;O.viewport=new _n;let k=[E,O],A=new fe,j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new De,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new De,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new De,x[e]=t),t.getHandSpace()};function N(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){i.removeEventListener(`select`,N),i.removeEventListener(`selectstart`,N),i.removeEventListener(`selectend`,N),i.removeEventListener(`squeeze`,N),i.removeEventListener(`squeezestart`,N),i.removeEventListener(`squeezeend`,N),i.removeEventListener(`end`,ee),i.removeEventListener(`inputsourceschange`,P);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}j=null,M=null,g.reset();for(let e in _)delete _[e];if(t.setRenderTarget(y),p=null,f=null,d=null,i=null,b=null,R.stop(),r.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(t){a=t,r.isPresenting===!0&&e(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(t){s=t,r.isPresenting===!0&&e(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(i,n)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(e){if(i=e,i!==null){if(y=t.getRenderTarget(),i.addEventListener(`select`,N),i.addEventListener(`selectstart`,N),i.addEventListener(`selectend`,N),i.addEventListener(`squeeze`,N),i.addEventListener(`squeezestart`,N),i.addEventListener(`squeezeend`,N),i.addEventListener(`end`,ee),i.addEventListener(`inputsourceschange`,P),v.xrCompatible!==!0&&await n.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let e=null,r=null,o=null;v.depth&&(o=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,e=v.stencil?Je:Le,r=v.stencil?Ct:se);let s={colorFormat:n.RGBA8,depthFormat:o,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(s),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new D(f.textureWidth,f.textureHeight,{format:$e,type:Dt,depthTexture:new _e(f.textureWidth,f.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,e),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,n,e),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new D(p.framebufferWidth,p.framebufferHeight,{format:$e,type:Dt,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),R.setContext(i),R.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}let te=new z,F=new z;function ne(e,t,n){te.setFromMatrixPosition(t.matrixWorld),F.setFromMatrixPosition(n.matrixWorld);let r=te.distanceTo(F),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=O.near=E.near=t,A.far=O.far=E.far=n,(j!==A.near||M!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far),A.layers.mask=e.layers.mask|6,E.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let r=e.parent,a=A.cameras;re(A,r);for(let e=0;e<a.length;e++)re(a[e],r);a.length===2?ne(A,E,O):A.projectionMatrix.copy(E.projectionMatrix),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,A,r)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Bt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let L=null;function ae(e,n){if(u=n.getViewerPose(l||o),m=n,u!==null){let e=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let n=!1;e.length!==A.cameras.length&&(A.cameras.length=0,n=!0);for(let r=0;r<e.length;r++){let i=e[r],a=null;if(p!==null)a=p.getViewport(i);else{let e=d.getViewSubImage(f,i);a=e.viewport,r===0&&(t.setRenderTargetTextures(b,e.colorTexture,e.depthStencilTexture),t.setRenderTarget(b))}let o=k[r];o===void 0&&(o=new Pt,o.layers.enable(r),o.viewport=new _n,k[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),n===!0&&A.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&h){d=r.getBinding();let t=d.getDepthInformation(e[0]);t&&t.isValid&&t.texture&&g.init(t,i.renderState)}if(a&&a.includes(`camera-access`)&&h){t.state.unbindTexture(),d=r.getBinding();for(let t=0;t<e.length;t++){let n=e[t].camera;if(n){let e=_[n];e||(e=new qt,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],r=x[e];t!==null&&r!==void 0&&r.update(t,n,l||o)}L&&L(e,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),m=null}let R=new xn;R.setAnimationLoop(ae),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},ja=new V,Ma=new c;Ma.set(-1,0,0,0,1,0,0,0,1);function Na(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Be(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ja.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ma),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Pa(t,n,r,i){let a={},o={},s=[],c=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(e,t){let n=t.program;i.uniformBlockBinding(e,n)}function u(e,t){let r=a[e.id];r===void 0&&(_(e),r=d(e),a[e.id]=r,e.addEventListener(`dispose`,y));let s=t.program;i.updateUBOMapping(e,s);let c=n.render.frame;o[e.id]!==c&&(p(e),o[e.id]=c)}function d(e){let n=f();e.__bindingPointIndex=n;let r=t.createBuffer(),i=e.__size,a=e.usage;return t.bindBuffer(t.UNIFORM_BUFFER,r),t.bufferData(t.UNIFORM_BUFFER,i,a),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,n,r),r}function f(){for(let e=0;e<c;e++)if(s.indexOf(e)===-1)return s.push(e),e;return Vt(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function p(e){let n=a[e.id],r=e.uniforms,i=e.__cache;t.bindBuffer(t.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)m(t[n],e,n,i);else m(t,e,0,i)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(e,n,r,i){if(g(e,n,r,i)===!0){let n=e.__offset,r=e.value;if(Array.isArray(r)){let t=0;for(let n=0;n<r.length;n++){let i=r[n],a=v(i);h(i,e.__data,t),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(t+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else h(r,e.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,n,e.__data)}}function h(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function g(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function _(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=v(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function v(t){let n={boundary:0,storage:0};return typeof t==`number`||typeof t==`boolean`?(n.boundary=4,n.storage=4):t.isVector2?(n.boundary=8,n.storage=8):t.isVector3||t.isColor?(n.boundary=16,n.storage=12):t.isVector4?(n.boundary=16,n.storage=16):t.isMatrix3?(n.boundary=48,n.storage=48):t.isMatrix4?(n.boundary=64,n.storage=64):t.isTexture?e(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(t)?(n.boundary=16,n.storage=t.byteLength):e(`WebGLRenderer: Unsupported uniform value type.`,t),n}function y(e){let n=e.target;n.removeEventListener(`dispose`,y);let r=s.indexOf(n.__bindingPointIndex);s.splice(r,1),t.deleteBuffer(a[n.id]),delete a[n.id],delete o[n.id]}function b(){for(let e in a)t.deleteBuffer(a[e]);s=[],a={},o={}}return{bind:l,update:u,dispose:b}}var Fa=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ia=null;function La(){return Ia===null&&(Ia=new He(Fa,16,16,ee,ft),Ia.name=`DFG_LUT`,Ia.minFilter=kt,Ia.magFilter=kt,Ia.wrapS=vn,Ia.wrapT=vn,Ia.generateMipmaps=!1,Ia.needsUpdate=!0),Ia}var Ra=class{constructor(n={}){let{canvas:r=C(),context:i=null,depth:o=!0,stencil:c=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Dt}=n;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<`u`&&i instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=i.getContextAttributes().alpha}else _=l;let v=g,b=new Set([on,Ve,t]),x=new Set([Dt,se,j,Ct,me,y]),S=new Uint32Array(4),w=new Int32Array(4),T=new z,E=null,O=null,k=[],A=[],M=null;this.domElement=r,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ee=!1,P=null,te=null,F=null,ne=null;this._outputColorSpace=Yt;let re=0,ie=0,I=null,L=-1,ae=null,R=new _n,oe=new _n,ce=null,le=new s(0),ue=0,de=r.width,fe=r.height,pe=1,he=null,_e=null,ve=new _n(0,0,de,fe),ye=new _n(0,0,de,fe),be=!1,xe=new lt,Se=!1,Ce=!1,we=new V,Te=new z,Ee=new _n,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return I===null?pe:1}let B=i;function Me(e,t){return r.getContext(e,t)}let Ne,Pe,H,Fe,U,Le,Re,ze,Be,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,W,et;try{let e={alpha:!0,depth:o,stencil:c,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in r&&r.setAttribute(`data-engine`,`three.js r186`),r.addEventListener(`webglcontextlost`,rt,!1),r.addEventListener(`webglcontextrestored`,it,!1),r.addEventListener(`webglcontextcreationerror`,at,!1),B===null){let t=`webgl2`;if(B=Me(t,e),B===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tt()}catch(e){throw r.removeEventListener(`webglcontextlost`,rt,!1),r.removeEventListener(`webglcontextrestored`,it,!1),r.removeEventListener(`webglcontextcreationerror`,at,!1),Vt(`WebGLRenderer: `+e.message),e}function tt(){Ne=new nr(B),Ne.init(),$e=new Ea(B,Ne),Pe=new jn(B,Ne,n,$e),H=new wa(B,Ne),Pe.reversedDepthBuffer&&h&&H.buffers.depth.setReversed(!0),te=B.createFramebuffer(),F=B.createFramebuffer(),ne=B.createFramebuffer(),Fe=new ar(B),U=new ia,Le=new Ta(B,Ne,H,U,Pe,$e,Fe),Re=new tr(N),ze=new Sn(B),W=new kn(B,ze),Be=new rr(B,ze,Fe,W),He=new sr(B,Be,ze,W,Fe),Xe=new or(B,Pe,Le),qe=new Mn(U),Ue=new ra(N,Re,Ne,Pe,W,qe),We=new Na(N,U),Ge=new ca,Ke=new ha(Ne),Ye=new On(N,Re,H,He,_,d),Je=new Ca(N,He,Pe),et=new Pa(B,Fe,Pe,H),Ze=new An(B,Ne,Fe),Qe=new ir(B,Ne,Fe),Fe.programs=Ue.programs,N.capabilities=Pe,N.extensions=Ne,N.properties=U,N.renderLists=Ge,N.shadowMap=Je,N.state=H,N.info=Fe}v!==1009&&(M=new lr(v,r.width,r.height,u,o,c));let nt=new Aa(N,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(t,n,i=!0){if(nt.isPresenting){e(`WebGLRenderer: Can't change size while VR device is presenting.`);return}de=t,fe=n,r.width=Math.floor(t*pe),r.height=Math.floor(n*pe),i===!0&&(r.style.width=t+`px`,r.style.height=n+`px`),M!==null&&M.setSize(r.width,r.height),this.setViewport(0,0,t,n)},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,t,n){de=e,fe=t,pe=n,r.width=Math.floor(e*n),r.height=Math.floor(t*n),this.setViewport(0,0,e,t)},this.setEffects=function(t){if(v===1009){Vt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(t){for(let n=0;n<t.length;n++)if(t[n].isOutputPass===!0){e(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(t||[])},this.getCurrentViewport=function(e){return e.copy(R)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),H.viewport(R.copy(ve).multiplyScalar(pe).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),H.scissor(oe.copy(ye).multiplyScalar(pe).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){H.setScissorTest(be=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=b.has(t)}if(e){let e=I.texture.type,t=x.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,B.clearBufferuiv(B.COLOR,0,S)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,B.clearBufferiv(B.COLOR,0,w))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){r.removeEventListener(`webglcontextlost`,rt,!1),r.removeEventListener(`webglcontextrestored`,it,!1),r.removeEventListener(`webglcontextcreationerror`,at,!1),Ye.dispose(),Ge.dispose(),Ke.dispose(),U.dispose(),Re.dispose(),He.dispose(),W.dispose(),et.dispose(),Ue.dispose(),nt.dispose(),nt.removeEventListener(`sessionstart`,mt),nt.removeEventListener(`sessionend`,ht),gt.stop()};function rt(e){e.preventDefault(),Ie(`WebGLRenderer: Context Lost.`),ee=!0}function it(){Ie(`WebGLRenderer: Context Restored.`),ee=!1;let e=Fe.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;tt(),Fe.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function at(e){Vt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ot(e){let t=e.target;t.removeEventListener(`dispose`,ot),st(t)}function st(e){ct(e),U.remove(e)}function ct(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;W.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=ze.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*ke()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Se===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),O=Ke.get(n),O.init(t),A.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),P!==null&&P.updateLights(O.state.lightsArray),Ce=this.localClippingEnabled,Se=qe.init(this.clippingPlanes,Ce),Se===!0&&qe.setGlobalState(this.clippingPlanes,t),P!==null&&Je.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),O=A.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dt=null;function pt(e){dt&&dt(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new xn;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){dt=e,nt.setAnimationLoop(e),e===null?gt.stop():gt.start()},nt.addEventListener(`sessionstart`,mt),nt.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Vt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;P!==null&&P.renderStart(e,t);let n=nt.enabled===!0&&nt.isPresenting===!0,r=M!==null&&(I===null||n)&&M.begin(N,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(t),t=nt.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,I),O=Ke.get(e,A.length),O.init(t),O.state.textureUnits=Le.getTextureUnits(),A.push(O),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),xe.setFromProjectionMatrix(we,Ae,t.reversedDepth),Ce=this.localClippingEnabled,Se=qe.init(this.clippingPlanes,Ce),E=Ge.get(e,k.length),E.init(),k.push(E),nt.enabled===!0&&nt.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,N.sortObjects)}_t(e,t,0,N.sortObjects),E.finish(),P!==null&&P.updateLights(O.state.lightsArray),N.sortObjects===!0&&E.sort(he,_e),Oe=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Oe&&Ye.addToRenderList(E,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Se===!0&&qe.beginShadows();let i=O.state.shadowsArray;if(Je.render(i,e,t),Se===!0&&qe.endShadows(),(r&&M.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];yt(n,r,e,a)}Oe&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(E,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Oe&&Ye.render(e),vt(E,e,t)}I!==null&&ie===0&&(Le.updateMultisampleRenderTarget(I),Le.updateRenderTargetMipmap(I)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),W.resetDefaultState(),L=-1,ae=null,A.pop(),A.length>0?(O=A[A.length-1],Le.setTextureUnits(O.state.textureUnits),Se===!0&&qe.setGlobalState(N.clippingPlanes,O.state.camera)):O=null,k.pop(),E=k.length>0?k[k.length-1]:null,P!==null&&P.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)O.pushLightProbeGrid(e);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(xe)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=He.update(e),a=e.material;a.visible&&E.push(e,i,a,n,Ee.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(xe))){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&E.push(e,i,a,n,Ee.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),Se===!0&&qe.setGlobalState(N.clippingPlanes,n),r&&H.viewport(R.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new D(1,1,{generateMipmaps:!0,type:e?ft:Dt,minFilter:a,samples:Math.max(4,Pe.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let i=O.state.transmissionRenderTarget[r.id],o=r.viewport||R;i.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),l=N.getActiveCubeFace(),u=N.getActiveMipmapLevel();N.setRenderTarget(i),N.getClearColor(le),ue=N.getClearAlpha(),ue<1&&N.setClearColor(16777215,.5),N.clear(),Oe&&Ye.render(n);let d=N.toneMapping;N.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),Se===!0&&qe.setGlobalState(N.clippingPlanes,r),bt(e,n,r),Le.updateMultisampleRenderTarget(i),Le.updateRenderTargetMipmap(i),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Le.updateMultisampleRenderTarget(i),Le.updateRenderTargetMipmap(i))}N.setRenderTarget(s,l,u),N.setClearColor(le,ue),f!==void 0&&(r.viewport=f),N.toneMapping=d}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function St(e,t,n){t.isScene!==!0&&(t=De);let r=U.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ot),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Ue.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Tt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=O.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gi.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];T.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(T))return n}return null}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=De),Le.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:je.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=O.state.lights;if(Se===!0&&(Ce===!0||e!==ae)){let t=e===ae&&r.id===L;qe.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=O.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=St(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(H.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==L&&(L=r.id,C=!0),v.needsLights){let e=Et(O.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||ae!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(B,`projectionMatrix`,e.projectionMatrix),T.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&T.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(B,`sunShadowMap`,y.state.sunShadowMap,Le),y.state.directionalShadowMap.length>0&&T.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,Le),y.state.spotShadowMap.length>0&&T.setValue(B,`spotShadowMap`,y.state.spotShadowMap,Le),y.state.pointShadowMap.length>0&&T.setValue(B,`pointShadowMap`,y.state.pointShadowMap,Le)),i.isSkinnedMesh){T.setOptional(B,i,`bindMatrix`),T.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(B,`boneTexture`,e.boneTexture,Le))}i.isBatchedMesh&&(T.setOptional(B,i,`batchingTexture`),T.setValue(B,`batchingTexture`,i._matricesTexture,Le),T.setOptional(B,i,`batchingIdTexture`),T.setValue(B,`batchingIdTexture`,i._indirectTexture,Le),T.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(B,`batchingColorTexture`,i._colorsTexture,Le));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Xe.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=La()),C){if(T.setValue(B,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&kt(E,w),a&&r.fog===!0&&We.refreshFogUniforms(E,a),We.refreshMaterialUniforms(E,r,pe,fe,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}gi.upload(B,wt(v),E,Le)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gi.upload(B,wt(v),E,Le),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(B,`center`,i.center),T.setValue(B,`modelViewMatrix`,i.modelViewMatrix),T.setValue(B,`normalMatrix`,i.normalMatrix),T.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];et.update(n,x),et.bind(n,x)}}return x}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),R.copy(e.viewport),oe.copy(e.scissor),ce=e.scissorTest,H.viewport(R),H.scissor(oe),H.setScissorTest(ce),L=-1;return}if(o.__webglFramebuffer===void 0)Le.setupRenderTarget(e);else if(o.__hasExternalTextures)Le.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Le.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Le.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,R.copy(e.viewport),oe.copy(e.scissor),ce=e.scissorTest}else R.copy(ve).multiplyScalar(pe).floor(),oe.copy(ye).multiplyScalar(pe).floor(),ce=be;if(n!==0&&(r=te),H.bindFramebuffer(B.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(R),H.scissor(oe),H.setScissorTest(ce),i){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}L=-1};function G(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Vt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){H.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=G(o);if(u.__formatReadable===!1){Vt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Vt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=I===null?null:U.get(I).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=G(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=I===null?null:U.get(I).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ge(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Le.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(Le.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Le.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Le.setTexture2D(t,0),v=B.TEXTURE_2D),H.activeTexture(B.TEXTURE0),H.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(B.UNPACK_ROW_LENGTH),b=H.getParameter(B.UNPACK_IMAGE_HEIGHT),x=H.getParameter(B.UNPACK_SKIP_PIXELS),S=H.getParameter(B.UNPACK_SKIP_ROWS),C=H.getParameter(B.UNPACK_SKIP_IMAGES);H.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(B.UNPACK_SKIP_PIXELS,l),H.pixelStorei(B.UNPACK_SKIP_ROWS,u),H.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,o,s,f,p,o,s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,F),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,o,s,f,p,o,s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(B.UNPACK_ROW_LENGTH,y),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(B.UNPACK_SKIP_PIXELS,x),H.pixelStorei(B.UNPACK_SKIP_ROWS,S),H.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&Le.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Le.setTextureCube(e,0):e.isData3DTexture?Le.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Le.setTexture2DArray(e,0):Le.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){re=0,ie=0,I=null,H.reset(),W.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ae}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}},za=`modulepreload`,Ba=function(e,t){return new URL(e,t).href},Va={},Ha=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Ba(t,n),t=s(t),t in Va)return;Va[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:za,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ua={on:typeof location<`u`&&new URLSearchParams(location.search).get(`mocap`)===`1`,paused:!1},Wa=typeof location<`u`&&new URLSearchParams(location.search).get(`kalkis`)===`cmu`;Ua.on&&typeof window<`u`&&(window.__mocap2=Ua);var Ga=null,Ka=new Map,qa=`impact2`,Ja=`impact2Mirror`,Ya=e=>e===qa||e===Ja;function Xa(e,t){let n=t.map(e=>3+4*t.indexOf(e.replace(/[LR]$/,e=>e===`L`?`R`:`L`))),r=e=>3+4*t.indexOf(e),i=(e,t)=>new G(e[t],e[t+1],e[t+2],e[t+3]),a=e=>e.set(-e.x,e.y,e.z),o=(e,t,n,r)=>new z(t,n,r).applyQuaternion(e),s=(e,t)=>e.addScaledVector(t,-e.dot(t)).normalize(),c=(e,t,n)=>new G().setFromRotationMatrix(new V().makeBasis(e,t,n)).toArray();return{...e,rows:e.rows.map(e=>{let t=[-e[0],e[1],e[2],...n.flatMap(t=>[e[t],-e[t+1],-e[t+2],e[t+3]])],l=i(e,r(`foreR`)),u=i(e,r(`foreL`)),d=a(o(u,0,-1,0)),f=a(o(l,0,-1,0)),p=o(i(e,r(`handR`)),0,1,0),m=p.angleTo(o(l,0,-1,0)),h=s(a(p.clone()),d),g=d.clone().multiplyScalar(Math.cos(m)).addScaledVector(h,Math.sin(m)).normalize(),_=s(d.clone(),g);t.splice(r(`handR`),4,...c(_,g,_.clone().cross(g))),t.splice(r(`handL`),4,...t.slice(r(`foreL`),r(`foreL`)+4));let v=s(a(o(i(e,r(`shield`)),0,0,-1)),f).clone().negate(),y=s(f.clone(),v);return t.splice(r(`shield`),4,...c(y.clone().cross(v),y,v)),t})}}async function Za(){if(!Ua.on||Ga)return;Ga=await Ha(()=>import(`./mocap2-D5y0Xk__.js`),[],import.meta.url);let e=Wa?await Ha(()=>import(`./mocap2cmu-B2ctNGfM.js`),[],import.meta.url):await Ha(()=>import(`./mocap2mx-CA03mAIB.js`),[],import.meta.url),t=e.MC2CMU;Object.assign(no,e.CMU_END_TURN),Object.assign(ro,e.CMU_OWN_LEGS??{});let n=Mo.on?(await Ha(async()=>{let{MC2Q:e}=await import(`./mocap2q-CBNWcPad.js`);return{MC2Q:e}},[],import.meta.url)).MC2Q:{},r=Ho.on?{[jo.l3]:os(Ga.MC2.slash5,Ga.SEG)}:{},i=No.on?(await Ha(async()=>{let{MC2Y:e}=await import(`./mocap2y-BhpHCxSG.js`);return{MC2Y:e}},[],import.meta.url)).MC2Y:{},a=Uo.on?(await Ha(async()=>{let{MC2GS:e}=await import(`./mocap2gs-B4P5Zfkr.js`);return{MC2GS:e}},[],import.meta.url)).MC2GS:{},s=Uo.on&&Qo.k===1?await Ha(()=>import(`./mocap2gsh-DwAe7fPU.js`),[],import.meta.url):null,c=s?{[Zo.heavy]:s.MC2GSH[Zo.heavy]}:{};if(s&&(rs=s.GSH_TOP[Zo.heavy]),Uo.on&&Qo.k===2){let e=await Ha(()=>import(`./mocap2gshc-ad8uq7ID.js`),[],import.meta.url);c[Zo.heavy]=e.MC2GSHC.gshc,$o.top=e.GSHC_TOP}Uo.on&&ts.on&&(c.gssa=(await Ha(async()=>{let{MC2GSSA:e}=await import(`./mocap2gssa-68ziUakG.js`);return{MC2GSSA:e}},[],import.meta.url)).MC2GSSA.gssa);let l=us.mirror?{[Ja]:Xa(Ga.MC2[qa],Ga.SEG)}:{};for(let[e,s]of[...Object.entries(Ga.MC2),...Object.entries(t),...Object.entries(n),...Object.entries(r),...Object.entries(i),...Object.entries(a),...Object.entries(c),...Object.entries(l)]){let t=Float32Array.from({length:s.n},(e,t)=>t/s.fps),n=[new o(`hips.position`,t,s.rows.flatMap(e=>e.slice(0,3)))];Ga.SEG.forEach((e,r)=>n.push(new nn(e+`.quaternion`,t,s.rows.flatMap(e=>e.slice(3+r*4,7+r*4))))),ko.set(e,s),Ka.set(e,new g(e,(s.n-1)/s.fps,n))}}var Qa=()=>!!Ga,$a=e=>Ka.get(e)?.duration??1,eo={rate:1,rateMax:85*Math.PI/180,acc:3,in:.3,out:.35,outFace:.6,up:{cmuBack:5.25,cmuFace:3.85},turn:{cmuBack:.95,cmuFace:.95}};Wa||Object.assign(eo.up,{cmuBack:3.2,cmuFace:2.6});var to=typeof location>`u`||new URLSearchParams(location.search).get(`cmupoz`)!==`0`,no={},ro={},io=typeof location>`u`||new URLSearchParams(location.search).get(`dortayak`)!==`0`,ao={twist:25*Math.PI/180,settleYaw:.8*Math.PI/180,plant:.055,far:.12,rise:.05,step:[.2,.34],high:.07,settle:.01,thrown:.08,fast:1.2,slow:.3,down:.6},oo=38*Math.PI/180,so=[new z(0,0,-.1),new z(0,0,.17),new z(.07,0,.036),new z(-.07,0,.036)],co=new z,lo=new z(1,0,0),uo=new z,fo=new z,po=new G,mo=new G,ho={hips:.62,far:.2,twist:40*Math.PI/180,plant:.1,down:.25},go={far:.035,yaw:12*Math.PI/180,move:.3,turn:35*Math.PI/180},_o={on:typeof location>`u`||new URLSearchParams(location.search).get(`blokyuru`)!==`0`},vo=new G,yo=new G,bo=new G,xo=new z(0,-1,0),So=new z,Co=new z,wo=new G,To=new G,Eo=new G,Do=(e,t,n)=>{So.copy(xo).applyQuaternion(e),Co.copy(xo).applyQuaternion(t);let r=To.setFromUnitVectors(xo,So).invert().multiply(e),i=Eo.setFromUnitVectors(xo,Co).invert().multiply(t);r.slerp(i,n),So.applyQuaternion(wo.identity().slerp(Eo.setFromUnitVectors(So,Co),n)),e.setFromUnitVectors(xo,So).multiply(r)},Oo=2.5,ko=new Map,Ao=e=>{let t=Ga?.MC2[e]??ko.get(e);return t?t.hit/t.fps:.5},jo={l1:`slash`,l2:`slash3`,l3:`slash5`,stab:`slash5`,heavy:`qagir`,counter:`slash`,riposte:`slash3`},Mo={on:typeof location>`u`||new URLSearchParams(location.search).get(`agirkayit`)!==`0`,top:10/30,raise:.8,swing:.16,ease:.5,tap:.1};Mo.on||(jo.heavy=`slash`);var No={on:typeof location>`u`||new URLSearchParams(location.search).get(`yumrukkayit`)!==`0`},Po=No.on?{punchL:`yjab`,punchR:`ycross`,hook:`yhook`}:{},Fo={yjab:0,ycross:1,yhook:1},Io=[new z(0,-.053,0),new z(.053,0,0)],Lo={r:.18,most:.3,back:.2,turn:.6,legs:!0,fist:.015,ramp:.5,clear:.24},Ro=Array.from({length:5},()=>new z),zo=Array.from({length:5},()=>new z),Bo=new z,Vo=new z,Ho={on:typeof location>`u`||new URLSearchParams(location.search).get(`l3dik`)!==`0`,thigh:.45,knee:.6,trunk:.3};Ho.on&&(jo.l3=`slash5d`);var Uo={on:typeof location>`u`||new URLSearchParams(location.search).get(`buyukkayit`)!==`0`},Wo={fist:.095,reach:.995},Go={r:.24,low:.75,high:1.85,before:.1,hold:2.3},Ko={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkl3`)!==`0`},qo={secs:.3,rate:14},Jo={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkdiz0`)!==`1`,toes:50*Math.PI/180,pivot:6*Math.PI,all:typeof location>`u`||new URLSearchParams(location.search).get(`bkayak0`)!==`1`,apart:.3,side:.12,round:1.8},Yo={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkayak`)!==`0`,knee:.06},q={on:typeof location>`u`||new URLSearchParams(location.search).get(`bksav`)!==`0`,face:.016,up:.3,idle:1,late:.12,give:.15,shock:.45,hit:1.25,back:1.6,heavy:1.5,rock:1.2,letGo:2.5,holdBack:!0,thrustAlong:.8,backOff:.35,early:.3,highAlong:.8,thPeak:!0,holdTh:!0,thBack:0,thBackT:.25,thPull:.4},Xo=new Set([`gsblk`,`gsblkI`,`gsimp`,`gsimpB`,`gsimpH`]),Zo={l1:`gs1`,l2:`gs2`,counter:`gs1`,...Ko.on?{l3:`gs3`}:{}},Qo={from:.12,to:.3,ease:.1,easeOut:.25,out:.3,arm:.55,armL:.556,lock:168*Math.PI/180,back:1.2,stepIn:.22,raise:1,chop:.3,hi:{x:.193,y:.351,z:-.369,dx:.133,dy:1.081,dz:-1.001,ex:-.514,ey:-.201,ez:-.171,rx:.29,ry:.109,rz:-.239,lean:.769,hc:-.247,roll:.4,bx:.099,by:-.04,bz:-.2,eb:.35,rise:.3,vmax:2.5,rel:.25,fade:.18,from:0,full:.3,off:.88,out:.12},k:(e=>e===`0`?0:e===`1`?1:2)(typeof location>`u`?null:new URLSearchParams(location.search).get(`bkagirk`))};Qo.k===1&&(Zo.heavy=`gsh1`);var $o={top:.46,back:0,on:.06};Qo.k===2&&(Zo.heavy=`gshc`);var es=(e=>e==null?.5:+e)(typeof location>`u`?null:new URLSearchParams(location.search).get(`bkkafa`)),ts={on:typeof location>`u`||new URLSearchParams(location.search).get(`bksaplak`)!==`0`};ts.on&&(Zo.stab=`gssa`);var ns=e=>Qo.k===2&&e===Zo.heavy||ts.on&&e===`gssa`,rs=0,is={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkedge0`)!==`1`,from:.24,to:.25,ease:.08,dt:1/60},as={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkreach0`)!==`1`,from:.17,to:.14,ease:.1,easeOut:.14,out:.12,arm:.525};function os(e,t){let n=e=>3+t.indexOf(e)*4,r=(e,t,r)=>r.fromArray(e,n(t)),i=new z(0,-1,0),a=new z(0,1,0),o=new z,s=new z,c=new G,l=new G,u=new G,d=new G,f=new G,p=(e,t)=>W.thigh*-o.copy(i).applyQuaternion(e).y+W.shin*-o.copy(i).applyQuaternion(t).y,m=e.rows.map(e=>{let t=e.slice(),m=0,h=0;for(let e of[`L`,`R`]){r(t,`thigh`+e,c),r(t,`shin`+e,l);let a=p(c,l);u.copy(c).invert().multiply(l),o.copy(i).applyQuaternion(c),s.crossVectors(o,i);let g=o.angleTo(i);s.lengthSq()>1e-10&&c.premultiply(d.setFromAxisAngle(s.normalize(),g*Ho.thigh)),l.copy(c).multiply(f.identity().slerp(u,Ho.knee)),c.toArray(t,n(`thigh`+e)),l.toArray(t,n(`shin`+e)),m=Math.max(m,a),h=Math.max(h,p(c,l))}if(t[1]+=h-m,Ho.trunk>0){r(t,`chest`,c),o.copy(a).applyQuaternion(c),s.crossVectors(o,a);let e=o.angleTo(a);if(s.lengthSq()>1e-10&&e>.02){d.setFromAxisAngle(s.normalize(),e*Ho.trunk);for(let e of[`hips`,`chest`,`head`])r(t,e,l).premultiply(d).toArray(t,n(e))}}return t});return{...e,rows:m}}var ss=.1,cs=.12,ls=.18,us={on:typeof location>`u`||new URLSearchParams(location.search).get(`stag0`)!==`1`,mirror:typeof location>`u`||new URLSearchParams(location.search).get(`pmir0`)!==`1`,blend:.21,hardBlend:.27,rebound:.065,rewind:.022,settle:.04},ds=new z(-.78,-.62,-.12).normalize(),fs=new z(.85,0,-.52).normalize(),ps=new z(ds.x,-ds.y,-ds.z),ms=new z(fs.x,-fs.y,-fs.z),hs=.28,gs=Object.fromEntries(Object.values(jo).map(e=>[e,!0])),_s=.4,vs=1.6,ys=.55,bs=.2,xs=.2,Ss=.05,Cs={on:typeof location>`u`||new URLSearchParams(location.search).get(`geri`)!==`0`,dist:.16,tau:.06},ws={fwd:.35,yaw:.4,most:.9,turn:.55},Ts={arm:.13,hips:.045,trunk:.11,rise:.035,secs:.32,parryArm:.12},Es=new z,Ds=new z,Os=new z,ks=new G,As=new G,js=new G,J=new z,Ms=new z,Ns=new G,Ps=new G,Fs=new G;new V;var Is=new V,Ls=new z(0,1,0),Rs=new G,zs=new G,Bs=new G,Vs=new G,Hs=new G,Us=new z(0,W.ankleUp,W.ankleBack),Ws=class{m;proxy=new mt;parts=new Map;mixer;acts=new Map;cur=``;w=0;own=0;warp={fwd:0,yaw:0,key:``,f:0,y:0,on:0};meetH=0;now=``;steel={key:``,t:0,rate:1};meetOnSteel(e,t,n=1){this.steel.key=e+`:`+(this.A[e]??``),this.steel.t=t,this.steel.rate=n}probeT=-1;cutOf(e){return this.A[e]??``}great=!1;gsCarry=!1;gsEase=0;gsTouch=0;gsThr=!1;thrT0=-1;thrPull=0;gsOut=0;get A(){return this.great?Zo:jo}gripGap=0;hitOf(e){return Ao(e)}probeMeet=!1;get meetAt(){return this.meetH}get recT(){return this.cur?this.act(this.cur).time:-1}get blowY(){return this.cur?this.spotAt(this.cur,Ao(this.cur),Es).y:NaN}get meetY(){return this.meetH>0&&this.cur?this.spotAt(this.cur,this.meetH,Es).y:NaN}gsStruck=9;guardStruck(){this.gsStruck=0}gsOff=9;gsRock=!1;get gsRocked(){return this.gsRock}get gsGuarding(){return this.great&&q.on&&(this.gsStruck<q.rock||this.gsOff<.05)&&(this.cur===`gsblkI`||this.cur===`gsimp`||this.cur===`gsblk`)}gsHit={c:``,t:0};gsDefPick(e,t){if(t>0&&this.gsStruck<9&&(this.gsStruck+=t),t>0&&this.gsOff<9&&(this.gsOff+=t),e.state===`block`){if(this.gsOff=0,this.gsHit.c=``,e.st>=q.up&&(this.gsRock=!1),e.st<q.up&&!this.gsRock)return[`gsblk`,Y(e.st/q.up)*$a(`gsblk`)];let t=this.gsStruck-q.late;return t>=0&&t<q.shock?[`gsimp`,q.give*Math.sin(Math.PI*t/q.shock)]:[`gsblkI`,Math.max(0,e.st-q.up)*q.idle%$a(`gsblkI`)]}if(e.state===`stagger`&&this.gsStruck<q.rock){this.gsRock=!0;let t=this.gsStruck-q.late;return t>=0&&t<q.shock?[`gsimp`,q.give*q.heavy*Math.sin(Math.PI*t/q.shock)]:[`gsblkI`,(e.st+q.up)*q.idle%$a(`gsblkI`)]}if(this.gsStruck=9,e.state===`hit`){let t=e.react?.zone??(e.hitDir===`high`?`head`:`body`),n=t===`head`||t===`arm`?`gsimpH`:`gsimpB`;return(this.gsHit.c!==n||e.st<this.gsHit.t/q.hit-.05)&&(this.gsHit.t=0),this.gsHit.c=n,this.gsHit.t=Math.min($a(n),e.st*q.hit),[n,this.gsHit.t]}return this.gsHit.c&&this.cur===this.gsHit.c&&e.state===`free`&&(t>0&&(this.gsHit.t+=t*q.back),this.gsHit.t<$a(this.gsHit.c))?[this.gsHit.c,this.gsHit.t]:(this.gsHit.c=``,[``,0])}constructor(e){this.m=e;for(let e of Ga?Ga.SEG:[]){let t=new mt;t.name=e,this.proxy.add(t),this.parts.set(e,t)}this.mixer=new p(this.proxy)}act(e){let t=this.acts.get(e);return t||(t=this.mixer.clipAction(Ka.get(e)),t.setLoop(e===`blockIdle`||e===`idle`?L:M,1/0),t.clampWhenFinished=!0,t.timeScale=0,this.acts.set(e,t)),t}clk={key:``,st:-1,lost:0,snapHit:!1,after:-1,ev:-1,evLost:0,rb:bs,from:-1};chargeT=-1;gsHead={c:``,q:new G};hiR={run:!1,t:0,fade:0,k:0,p:1,my:-9,mt:-9,ta:0,s:new z,d:new z,l:new z,r:new z,gs:new z,gd:new z,gl:new z,gr:new z,vd:0,ps:new z,pl:new z,pr:new z,vs:new z,vl:new z,vr:new z};bite={t:9,hold:0,back:0,rebound:!1};bitInto(e,t,n=!1,r=n){this.bite.t=0,this.bite.hold=e,this.bite.back=t,this.bite.rebound=n,this.clk.snapHit=r,this.clk.after=-1}sprungBack(){return this.bite.rebound&&this.clk.after>.17}offFor=0;goOff(e){this.offFor=e}shieldStruck(e,t,n,r=!1){this.shk.t=0,this.shk.k=e,this.shk.wx=t,this.shk.wz=n,this.shk.parry=r}shk={t:9,k:0,wx:0,wz:0,parry:!1};reel(e=!1,t=``){this.reeling=!0,this.hardReel=e,this.reelClip=us.mirror&&t===`right`?Ja:qa,this.reelFrom=this.reelFeet=null}reeling=!1;gripTracks=new Map;mirroredGrip(){let e=Bs,t=Vs,n=0;for(let r of this.acts.values()){let i=r.isScheduled()?r.getEffectiveWeight():0;if(i<=0)continue;let a=r.getClip(),o=this.gripTracks.get(a);if(!o){let e=e=>{let t=a.tracks.find(t=>t.name===e+`.quaternion`);return new dt(t.times,t.values,4,new Float32Array(4))};o={fore:e(`foreR`),hand:e(`handR`)},this.gripTracks.set(a,o)}let s=o.fore.evaluate(r.time),c=o.hand.evaluate(r.time);t.set(s[0],s[1],s[2],s[3]).invert().multiply(Hs.set(c[0],c[1],c[2],c[3])).normalize(),n+=i,n===i?e.copy(t):e.slerp(t,i/n)}n>0&&this.parts.get(`handR`).quaternion.copy(this.parts.get(`foreR`).quaternion).multiply(e)}reelClip=qa;hardReel=!1;reelFeet=null;reelGoals=[new z,new z];reelFrom=null;cutTime(e,t,n){let r=this.meetH>0&&this.warp.key===e.clip+`:`+t?this.meetH:this.steel.key===e.clip+`:`+t?this.steel.t:Ao(t),i=$a(t),a=e.aw??0,o=e.aa??0,s=e.ar??0,c=e.hitU>0?e.hitU:this.gsTouch>1?Math.min(this.gsTouch,1+(e.touch??.5)):1+(e.touch??.5);if(!(a>0&&o>0))return e.u<c?e.u/c*r:r+Math.min(1,(e.u-c)/(3-c))*(i-r);let l=c>=1?a+o*(c-1):a*c,u=e.clip+`:`+t;(this.clk.key!==u||e.st<this.clk.st-1e-4)&&(this.clk.key=u,this.clk.lost=0,this.bite.t=9,this.bite.rebound=!1,this.clk.snapHit=!1,this.clk.after=-1,this.clk.ev=-1,this.steel.key=``,this.clk.from=this.chargeT>=0&&this.cur===t?this.chargeT:-1,this.chargeT=-1),this.clk.st=e.st;let d=e.hitU>0&&Math.abs(e.u-e.hitU)<1e-6&&e.st>l+.02;if(n>0&&(d||this.bite.t<this.bite.hold)&&(this.clk.lost+=n),this.bite.t===0&&this.bite.hold>0&&!this.bite.rebound&&!(this.great&&ns(t))&&(this.clk.lost+=.004),this.clk.snapHit&&(this.clk.snapHit=!1,this.clk.ev=e.st,this.clk.evLost=0,this.clk.rb=bs,Cs.on&&this.bite.rebound)){this.spotAt(t,r,Os);let e=0;for(;e<bs&&!(this.spotAt(t,Math.max(0,r-e-1/480),Es).distanceTo(Os)>Cs.dist);e+=1/480);this.clk.rb=Math.min(bs,e)}if(this.clk.ev>=0){n>0&&this.bite.t<this.bite.hold&&(this.clk.evLost+=n);let t=Math.max(0,e.st-this.clk.ev-this.clk.evLost);if(this.clk.after=t,this.bite.rebound)return Math.max(0,r-this.clk.rb*(1-Math.exp(-t/(Cs.on?Cs.tau:.06))));let c=Math.max(.05,a+o+s-this.clk.ev),l=Math.max(0,Math.min((i-r-c)/(c*c*c),2/(3*c*c)));return this.great&&i-r<c?this.slowOut(r,i,t,c):Math.min(i,r+t+l*t*t*t)}let f=Math.max(0,e.st-this.clk.lost);if(this.clk.after=f-l,f<=l&&Mo.on&&t===jo.heavy)return this.heavyWind(r,l,f,u);if(f<=l&&rs>0&&this.great&&t===Zo.heavy)return this.gshWind(r,l,f,u);let p=Qo.k===2&&this.great&&t===Zo.heavy;if(f<=l&&p)return this.gscWind(r,l,f);if(f<=l){let e=l-f,t=2.6,n=this.steel.key===u?this.steel.rate:1,i=l,a;return l*(t+n)/2<=r?a=(t-n)/(2*l):(i=Math.min(l,1.8*r),a=Math.max(0,(r-n*i)/(i*i))),e>=i?Math.max(0,r-n*i-a*i*i):Math.max(0,r-n*e-a*e*e)}let m=f-l,h=Math.max(.05,a+o+s-l),g=Math.max(0,Math.min((i-r-h)/(h*h*h),2/(3*h*h)));return p||this.great&&ts.on&&t===`gssa`?Math.min(i,r+m):this.great&&i-r<h?this.slowOut(r,i,m,h):Math.min(i,r+m+g*m*m*m)}gscWind(e,t,n){let r=this.clk.from,i=t-n;if(r>=0)return e-(e-Math.min(r,e))*(i/t);let a=Math.min($o.top,e),o=e-a;if(t<=o)return Math.max(0,e-i);let s=t-o;return n<=s?a*n/s:e-i}slowOut(e,t,n,r){let i=Math.min(1,n/r);return e+(t-e)*(1-(1-i)**(r/Math.max(.001,t-e)))}heavyWind(e,t,n,r){let i=this.clk.from,a=Math.min(Mo.top,e-.02),o=this.steel.key===r?this.steel.rate:1,s=Math.min(t,Math.max(Mo.swing,e-a)/o),c=i>=0&&t<=s?i:a,l=t-n;if(l<=s){let t=1-l/s;return c+(e-c)*(Mo.ease*t+(1-Mo.ease)*t*t)}let u=Math.max(0,i),d=Math.min(t-s,(a-u)/Mo.raise);return d<=0?a:u+(a-u)*Y(n/d)}gshWind(e,t,n,r){let i=this.steel.key===r?this.steel.rate:1,a=Math.min(rs,e-.02),o=t-n,s=(t,n,r)=>{let a=Math.max(0,(e-t-i*n)/(n*n)),o=a>0?i:(e-t)/n;return Math.max(t,e-o*r-a*r*r)};if(this.clk.from>=0)return s(Math.min(this.clk.from,e),t,o);let c=Math.min(t,Qo.chop/i);return o<=c?s(t-c<Qo.chop*.5?0:a,t-c<Qo.chop*.5?t:c,o):a*Y(n/Math.min(t-c,a/Qo.raise))}chargePick(e){let t=rs>0&&this.great;if(e.st<Mo.tap)return this.chargeT=-1,[``,0];if(Qo.k===2&&this.great&&Ka.has(Zo.heavy))return this.chargeT=Math.min(e.st-Mo.tap,$o.top,Ao(Zo.heavy)-.02),[Zo.heavy,this.chargeT];let n=t?Zo.heavy:jo.heavy,r=Math.min(t?rs:Mo.top,Ao(n)-.02);return this.chargeT=r*Y((e.st-Mo.tap)/(r/(t?Qo.raise:Mo.raise))),[n,this.chargeT]}cmuPick(e){let t=e.cmu??-1;if(e.state===`down`&&t>=0&&e.clip!==`knee`&&Ka.has(`cmuBack`)){if(e.clip===`face`)return[`cmuFace`,Math.min($a(`cmuFace`),Math.max(0,e.st-t)*eo.rate)];if(e.st>=t)return[`cmuBack`,Math.min($a(`cmuBack`),(e.st-t)*eo.rate)]}return[``,0]}pick(e,t){if(e.state===`kneel`&&e.lie&&this.cur.startsWith(`cmu`)&&this.w>0&&this.act(this.cur).time<(eo.up[this.cur]??0))return[this.cur,this.act(this.cur).time];if(!e.armed)return e.state===`attack`&&Po[e.clip]&&Ka.has(Po[e.clip])?[Po[e.clip],this.cutTime(e,Po[e.clip],t)]:this.cmuPick(e);if(e.state!==`attack`&&e.state!==`stagger`&&(this.reeling=!1,this.reelFrom=null),e.state===`charge`&&Mo.on)return this.chargePick(e);if(e.state!==`attack`&&(this.chargeT=-1),e.state===`attack`&&this.A[e.clip]){let n=this.A[e.clip];if(this.probeT>=0&&n===this.cur)return[n,this.probeT];if(this.probeMeet&&n===this.cur&&this.meetH>0)return[n,this.meetH];let r=this.cutTime(e,n,t);if(this.bite.rebound&&this.clk.after>xs){if((q.thBack>0||q.thPull>0)&&this.gsThr&&this.gsTouch>1){this.thrT0<0&&(this.thrT0=this.act(n).time);let e=this.clk.after-xs;if(this.thrPull=Y(e/q.thBackT),e<q.thBackT)return[n,Math.max(0,this.thrT0-q.thBack*this.thrPull)]}return this.gsTouch>1&&this.offFor<=0&&(this.offFor=q.backOff),[``,0]}return this.thrT0=-1,this.thrPull=0,[n,r]}if(e.state===`stagger`&&this.reeling&&e.clip!==`buckle`&&(!this.great||this.reelClip===Ja))return[this.reelClip,Math.min(e.st*.9,$a(this.reelClip))];if(this.great)return q.on?this.gsDefPick(e,t):[``,0];if(e.state===`hit`&&e.react)return[``,0];if(e.state===`hit`){let t=e.hitDir===`right`?`impact3`:e.hitDir===`high`||e.hard?`impact2`:`impact`;return[t,Math.min(1,e.u)*$a(t)]}let n=this.cmuPick(e);if(n[0])return n;if(e.state===`kneel`&&e.clip!==`fall`&&!e.lie){let t=e.prone?`death2`:`death`;return[t,Math.min(e.st*(e.prone?vs:1),$a(t))]}if(e.state===`block`&&e.shielded){let t=.16;return e.st<t?[`block`,e.st/t*$a(`block`)]:[`blockIdle`,(e.st-t)%$a(`blockIdle`)]}return[``,0]}shoulderAt=new z;backAxis=new z;clearOf(e,t,n){let r=this.clr;if(r.c===e&&Math.hypot(r.x-t,r.z-n)<(Qo.k===1&&e===Zo.heavy?.001:.01))return r.f;let i=Ao(e),a=$a(e),o=this.m.hold?.hi??1.3,s=Go,c=9,l=Qo.k===1&&e===Zo.heavy;for(let r=Math.max(0,i-s.before);r<=a+1e-6;r+=1/240)for(let i=0;i<=8;i++){let a=.3+(o-.3)*i/8,u=l?this.recTip(e,r,a,Es):this.spotAt(e,r,Es,a),d=u.x-t;u.y<s.low||u.y>s.high||Math.abs(d)>=s.r||(c=Math.min(c,u.z-n-Math.sqrt(s.r*s.r-d*d)))}return r.c=e,r.x=t,r.z=n,r.f=c>8?0:Math.max(-(l?Qo.back:ws.most),Math.min(ws.fwd,c))}clr={c:``,x:0,z:0,f:0};spotAt(e,t,n,r=ys){let i=Ga.MC2[e]??ko.get(e),a=Math.max(0,Math.min(i.n-1,t*i.fps)),o=Math.floor(a),s=Math.min(i.n-1,o+1),c=a-o,l=i.rows[o],u=i.rows[s],d=(e,t)=>t.set(l[3+e*4],l[4+e*4],l[5+e*4],l[6+e*4]).slerp(js.set(u[3+e*4],u[4+e*4],u[5+e*4],u[6+e*4]),c),f=Ga.SEG;return Ms.set(l[0]+(u[0]-l[0])*c,l[1]+(u[1]-l[1])*c,l[2]+(u[2]-l[2])*c).add(J.set(0,W.waist,0).applyQuaternion(d(f.indexOf(`hips`),Ns))),Ms.add(J.set(W.shoulderX,W.shoulderY,0).applyQuaternion(d(f.indexOf(`chest`),Ns))),this.shoulderAt.copy(Ms),Ms.add(J.set(0,-W.upper,0).applyQuaternion(d(f.indexOf(`upperR`),Ns))),Ms.add(J.set(0,-W.fore,0).applyQuaternion(d(f.indexOf(`foreR`),Ns))),n.copy(Ms).add(J.set(0,r,0).applyQuaternion(d(f.indexOf(`handR`),Ns)))}hiK(e){let t=Qo.hi;return Y((e-t.from)/Math.max(.05,(t.full||rs)-t.from))*Y((t.off-e)/t.out)}reachK(e,t){let n=Qo.k===1&&e===Zo.heavy;if(!this.great||!e||!(n||as.on&&(e===Zo.l2||e===Zo.l3)))return 0;let r=Ao(e),i=n?Qo:as;return Y((t-(r-i.from))/i.ease)*Y((r+i.to-t)/i.easeOut)}fistAt(e,t,n,r,i){let a=ko.get(e),o=Math.max(0,Math.min(a.n-1,t*a.fps)),s=Math.floor(o),c=Math.min(a.n-1,s+1),l=o-s,u=a.rows[s],d=a.rows[c],f=(e,t)=>t.set(u[3+e*4],u[4+e*4],u[5+e*4],u[6+e*4]).slerp(js.set(d[3+e*4],d[4+e*4],d[5+e*4],d[6+e*4]),l),p=Ga.SEG,m=n===0?`L`:`R`;return Ms.set(u[0]+(d[0]-u[0])*l,r,u[2]+(d[2]-u[2])*l).add(J.set(0,W.waist,0).applyQuaternion(f(p.indexOf(`hips`),Ns))),Ms.add(J.set((n===0?-1:1)*W.shoulderX,W.shoulderY,0).applyQuaternion(f(p.indexOf(`chest`),Ns))),this.shoulderAt.copy(Ms),Ms.add(J.set(0,-W.upper,0).applyQuaternion(f(p.indexOf(`upper`+m),Ns))),Ms.add(J.set(0,-W.fore,0).applyQuaternion(f(p.indexOf(`fore`+m),Ns))),i.copy(Ms).add(J.copy(Io[n]).applyQuaternion(f(p.indexOf(`hand`+m),Ns)))}fist={key:``,t:new z,l0:0,lh:0,fwd:0,last:0,on:!1};apply(e,t,n,r,i){if(!Ga)return!1;let a=this.bite.t===0;this.gsTouch=n?.gs&&n.gsAim&&n.gsAim!==`left`?n.touchAt??0:0,this.gsThr=!!n?.gs&&n.gsAim===`thrust`;let[o,s]=this.pick(e,t);{let n=this.hiR,r=rs>0&&this.great&&o===Zo.heavy;if(r&&e.state===`charge`&&!n.run){let e=this.m;n.run=!0,n.t=0,n.fade=0,n.my=n.mt=-9,n.s.copy(e.hand[1].position),n.d.set(0,1,0).applyQuaternion(e.hand[1].quaternion).normalize(),n.l.copy(e.fore[0].position),n.r.copy(e.fore[1].position);let t=(e,t,r)=>{n.vd>0?e.subVectors(t,r).divideScalar(n.vd).clampLength(0,Qo.hi.vmax):e.set(0,0,0)};t(n.vs,n.s,n.ps),t(n.vl,n.l,n.pl),t(n.vr,n.r,n.pr)}else n.run&&(!r||e.state!==`charge`&&e.state!==`attack`)&&(n.run=!1,n.fade=+(n.k>.01));if(t>0&&(n.run?n.t+=t:n.fade>0&&(n.fade=Math.max(0,n.fade-t/Qo.hi.fade))),!n.run&&t>0){let e=this.m;n.ps.copy(e.hand[1].position),n.pl.copy(e.fore[0].position),n.pr.copy(e.fore[1].position),n.vd=t}}if(us.on&&this.reeling&&Ya(o)&&e.state===`stagger`&&this.cur&&this.cur!==o&&this.w>.01&&this.clk.key.endsWith(`:`+this.cur)){let e=this.act(this.cur),t=this.warp.key===this.clk.key;this.reelFrom={action:e,time:e.time,forward:t?this.warp.f:0,yaw:t?this.warp.y:0,elapsed:0}}let c=Ya(o)&&e.state===`stagger`?this.reelFrom:null,l=!this.hardReel&&o===Ja,u=this.hardReel||l?us.hardBlend:us.blend;if(!o&&this.w<=0&&e.state===`free`&&t>0&&(J.set(0,0,-1).applyQuaternion(this.m.hips.quaternion),Math.hypot(J.x,J.z)>.5&&(this.guardYaw+=Gc(Gc(Math.atan2(J.x,J.z)-Math.PI)-this.guardYaw)*Math.min(1,t*4))),t>0&&(this.bite.t+=t,this.shk.t<9&&(this.shk.t+=t)),o){if(o!==this.cur){let t=this.act(o);t.reset(),t.timeScale=0,t.play();let n=this.cur?this.acts.get(this.cur):null;if(n&&this.w>.01)n.crossFadeTo(t,c?u:o===jo.l3&&this.cur in gs||this.great&&o===Zo.l3&&o!==void 0?hs:ss,!1);else{for(let e of this.acts.values())e!==t&&e.stop();t.setEffectiveWeight(1)}this.cur=o,o.startsWith(`cmu`)&&(this.cmuIn=o===`cmuFace`?Math.max(.1,e.cmu??0):eo.in,this.cmuNew=o===`cmuBack`,this.cmuD[0]=this.cmuD[1]=0,this.cmuTot=NaN)}if(c){if(c.elapsed<us.rebound){let e=Y((c.elapsed+t)/us.rebound),n=l?e*e:e;c.action.time=Math.max(0,c.time-us.rewind*n)}c.elapsed+=t}let n=c?Y((c.elapsed-us.rebound)/(u-us.rebound))*us.settle:0;this.act(o).time=c?Math.min((c.elapsed-n)*.9,$a(o)):s,this.w=o.startsWith(`cmu`)?t>0?Math.min(1,this.w+t/this.cmuIn):this.w:t>0?Math.min(1,this.w+t/(this.great&&ns(o)?$o.on:cs)):this.w||1}else this.cur.startsWith(`cmu`)?t>0&&(this.w=Math.max(0,this.w-t/(this.cur===`cmuFace`?eo.outFace:eo.out))):this.w=t>0?Math.max(0,this.w-t/(this.offFor>0?this.offFor:this.gsOut>0&&this.cur.startsWith(`gs`)?this.gsOut:ls)):Cs.on?this.w:0;if(this.w<=0){if(this.offFor=0,this.now=``,this.cmuYaw=0,this.cur){for(let e of this.acts.values())e.stop();this.cur=``}return this.feet(e,t,0)}this.mixer.update(t),this.cur===Ja&&this.mirroredGrip(),this.now=this.cur;let d=this.m,f=this.parts,p=this.cur.startsWith(`cmu`),m=p?Y(this.w):this.w*(1-this.own);if(m<=1e-4)return this.now=``,this.feet(e,t,0);this.cmuNew&&(this.cmuNew=!1,J.copy(f.get(`hips`).position),this.cmuD[0]=d.hips.position.x-J.x,this.cmuD[1]=d.hips.position.z-J.z);let h=0,g=0,_=!1;if(!(this.probeT>=0)){if(e.state===`attack`&&!e.armed&&Po[e.clip]&&Po[e.clip]===this.cur&&n?.head){let r=this.fist,i=Fo[this.cur],a=Ao(this.cur),o=n.head.x-e.x,s=n.head.z-e.z,c=Math.cos(-e.yaw),l=Math.sin(-e.yaw),u=d.hips.position.y,f=this.fistAt(this.cur,a,i,u,Es),p=Os.copy(this.shoulderAt);if(Ms.set(o*c+s*l,n.head.y-d.root.position.y,-o*l+s*c),r.t.copy(Ms).sub(Ds.copy(Ms).sub(p).normalize().multiplyScalar(Lo.r)),n.parts){let t=n.parts,i=(t,n)=>n.set((t.x-e.x)*c+(t.z-e.z)*l,t.y-d.root.position.y,-(t.x-e.x)*l+(t.z-e.z)*c),a=r.t.distanceTo(p),o=Math.ceil(a/.01);for(let e=0;e<t.length;e+=3)i(t[e],Ro[e/3]),i(t[e+1],zo[e/3]);let s=-1;for(let e=Math.round(o*.3);e<=o&&s<0;e++){Es.copy(p).lerp(r.t,e/o);for(let n=0;n<t.length&&s<0;n+=3){let r=Ro[n/3],i=zo[n/3],a=Bo.copy(i).sub(r),o=a.lengthSq(),c=o>1e-9?Math.max(0,Math.min(1,Vo.copy(Es).sub(r).dot(a)/o)):0;Vo.copy(r).addScaledVector(a,c).distanceTo(Es)<t[n+2].x+Lo.fist&&(s=e)}}s>=0&&r.t.copy(p).lerp(Es.copy(r.t),Math.max(0,s-1)/o)}(r.key!==e.clip+`:`+this.cur||e.st<.02)&&(r.key=e.clip+`:`+this.cur,r.lh=f.distanceTo(p),r.l0=this.fistAt(this.cur,0,i,u,Es).distanceTo(this.shoulderAt)),Ds.copy(r.t).sub(p);let m=Math.max(.5,-Ds.z/(Ds.length()||1)),g=Math.max(-Lo.back,Math.min(Lo.most,(Ds.length()-r.lh)/m));r.on?t>0&&(r.fwd+=(g-r.fwd)*Math.min(1,t*18)):r.fwd=g,r.on=!0;let _=e.hitU>0?e.hitU:n.gs&&(n.touchAt??0)>1?Math.min(n.touchAt,1+(e.touch??.5)):1+(e.touch??.5),v=e.u<_?Y(e.u/_):1-.5*Y(Math.min(1,(e.u-_)/(3-_)));h=r.last=r.fwd*v}else if(this.fist.on&&Fo[this.cur]!==void 0)t>0&&(this.fist.last-=this.fist.last*Math.min(1,t*10)),h=this.fist.last;else if(e.state===`attack`&&this.A[e.clip]&&n&&n.shield&&this.cur===this.A[e.clip]){let r=e.clip+`:`+this.cur,i=n.shield.x-e.x,a=n.shield.z-e.z,o=Math.cos(-e.yaw),s=Math.sin(-e.yaw),c=i*o+a*s,l=-i*s+a*o,u=Math.hypot(c,l)||1,d=n.gs?q.face:Ss,f=c*(1-d/u),p=l*(1-d/u),m=(e,t)=>{let n=Math.hypot(e.x,e.z),r,i;if(n>Math.abs(f)+.001){let t=-Math.sqrt(n*n-f*f);r=t-p,i=Math.atan2(f,t)-Math.atan2(e.x,e.z)}else r=u-Ss-n,i=Math.atan2(-c,-l)-Math.atan2(-e.x,-e.z);t[0]=r,t[1]=Math.atan2(Math.sin(i),Math.cos(i))},_=Ao(this.cur),v=[0,0],y=n.gs&&n.gsAim===`thrust`?q.thrustAlong:n.gs&&n.gsAim===`high`?q.highAlong:ys,b=_,x=99,S=_+.04;if(q.thPeak&&n.gs&&n.gsAim===`thrust`){let e=-1e9;for(let t=_-.12;t<=_+.04;t+=1/240){let n=-this.spotAt(this.cur,t,Es,y).z;n>e&&(e=n,S=t)}}for(let e=_-(n.gs&&n.gsAim===`high`?q.early:.12);e<=S+1e-6;e+=1/240){let t=this.spotAt(this.cur,e,Es,y);if(t.z>-.3)continue;m(t,v);let r=Math.abs(t.y-n.shield.y)+.8*Math.abs(e-_)+3*Math.max(0,Math.abs(v[0])-ws.fwd)+3*Math.max(0,Math.abs(v[1])-ws.yaw);r<x&&(x=r,b=e)}this.warp.key!==r||!(this.meetH>0)?this.meetH=b:t>0&&(this.meetH+=(b-this.meetH)*Math.min(1,t*18)),m(this.spotAt(this.cur,this.meetH,Es,y),v);let C=Math.max(-ws.most,Math.min(ws.most,v[0])),w=Math.max(-ws.turn,Math.min(ws.turn,v[1]));if(this.warp.key!==r)this.warp.key=r,this.warp.fwd=C,this.warp.yaw=w,this.warp.on=0;else if(t>0){let e=Math.min(1,t*18);this.warp.fwd+=(C-this.warp.fwd)*e,this.warp.yaw+=(w-this.warp.yaw)*e}let T=e.hitU>0?e.hitU:1+(e.touch??.5),E=e.u<T?Y(e.u/T):1-.5*Y(Math.min(1,(e.u-T)/(3-T)));n.gs&&n.gsAim&&n.gsAim!==`left`&&!this.probeMeet&&(this.warp.key===r&&t>0&&E<this.warp.on&&(E=q.holdBack&&n.gsAim===`right`&&this.bite.rebound&&this.clk.after>=0&&this.clk.after<=xs||q.holdTh&&n.gsAim===`thrust`&&this.act(this.cur).time<=this.meetH+.02?this.warp.on:Math.max(E,this.warp.on-t*q.letGo)),(t>0||this.warp.key!==r)&&(this.warp.on=E)),h=this.warp.fwd*(this.probeMeet?1:E),g=this.warp.yaw*(this.probeMeet?1:E),this.warp.f=h,this.warp.y=g}else if(this.great&&e.state===`attack`&&this.A[e.clip]&&n&&this.cur===this.A[e.clip]&&this.steel.key!==e.clip+`:`+this.cur&&!ns(this.cur)){let r=e.clip+`:`+this.cur+`:b`,i=n.x-e.x,a=n.z-e.z,o=Math.cos(-e.yaw),s=Math.sin(-e.yaw),c=this.clearOf(this.cur,i*o+a*s,-i*s+a*o);this.warp.key===r?Qo.k===1&&this.cur===Zo.heavy?this.warp.fwd=c:t>0&&(this.warp.fwd+=(c-this.warp.fwd)*Math.min(1,t*18)):(this.warp.key=r,this.warp.fwd=c,this.warp.yaw=0,this.gsEase=0),t>0&&(this.gsEase+=t);let l=e.hitU>0?e.hitU:1+(e.touch??.5),u=e.u<l?Y(e.u/l):1-Y(Math.min(1,Math.max(0,e.u-Go.hold)/(3-Go.hold))),d=this.warp.fwd*u;h=Qo.k===1&&this.cur===Zo.heavy?d*Y(this.gsEase/Qo.stepIn):!this.gsCarry||this.gsEase>qo.secs?d:t>0?this.warp.f+(d-this.warp.f)*Math.min(1,t*qo.rate):this.warp.f,this.warp.f=h,this.warp.y=0,_=!0}else if(e.state===`attack`&&this.warp.key===e.clip+`:`+this.cur&&this.cur){let e=this.bite.t<this.bite.hold+.08||q.holdTh&&this.gsThr&&this.act(this.cur).time<=this.meetH+.02;if(t>0&&!e){let e=Math.min(1,t*10);this.warp.f-=this.warp.f*e,this.warp.y-=this.warp.y*e,this.meetH>0&&(this.meetH+=(Ao(this.cur)-this.meetH)*e)}h=this.warp.f,g=this.warp.y}else this.warp.key=``,this.meetH=0,this.fist.on=!1,this.fist.key=``}if(c){let e=1-Y(c.elapsed/u);h=c.forward*e,g=c.yaw*e}this.gsCarry=_,this.thrPull>0&&this.gsThr&&e.state===`attack`?h-=q.thPull*this.thrPull:e.state!==`attack`&&(this.thrPull=0);let v=0;if(p){let r=this.act(this.cur).time,i=eo.up[this.cur]??9,a=Y((r-i)/(eo.turn[this.cur]??1)),o=n?Gc(Math.atan2(-(n.x-e.x),-(n.z-e.z))-e.yaw):0;J.set(0,0,-1).applyQuaternion(f.get(`hips`).quaternion);let s=Math.atan2(J.x,J.z);if(r>=i&&!Number.isFinite(this.cmuTot)&&(this.cmuTot=Gc((no[this.cur]??0)+o+this.guardYaw),this.cmuDl=o,this.cmuNow=s,this.cmuV=0),Number.isFinite(this.cmuTot)){let e=Math.PI+this.guardYaw+o-this.cmuDl;this.cmuNow=s+Gc(this.cmuNow-s);let n=e-this.cmuNow-Math.round((e-this.cmuNow)/(Math.PI*2))*Math.PI*2;if(t>0){let e=Math.sign(n)*Math.min(eo.rateMax,Math.sqrt(2*eo.acc*Math.abs(n))),r=eo.acc*t;this.cmuV+=Math.max(-r,Math.min(r,e-this.cmuV));let i=this.cmuV*t;this.cmuNow+=Math.abs(i)>Math.abs(n)&&Math.sign(i)===Math.sign(n)?n:i}g=Gc(this.cmuNow-s)}v=a}this.cmuYaw=p?g:0,Fs.setFromAxisAngle(Ls,g);let y=(e,t)=>t.copy(Fs).multiply(e.quaternion),b=d.hips.quaternion.clone().multiply(d.chest.quaternion),x=b.clone().multiply(d.head.quaternion),S=0;if(this.shk.t<Ts.secs){let t=Math.min(this.shk.t,Ts.secs),n=t/Ts.secs;S=this.shk.k*(t/Ts.rise)*Math.exp(1-t/Ts.rise)*(1-n)*(1-n);let r=Math.cos(-e.yaw),i=Math.sin(-e.yaw);Ds.set(this.shk.wx*r+this.shk.wz*i,0,-this.shk.wx*i+this.shk.wz*r),Ds.lengthSq()<1e-8?Ds.set(0,0,1):Ds.normalize()}let C=this.shk.parry;S>0?ks.setFromAxisAngle(J.crossVectors(Ls,Ds).normalize(),Ts.trunk*S*(C?-.4:1)):ks.identity(),J.copy(f.get(`hips`).position).applyQuaternion(Fs),J.z-=h,e.state===`kneel`&&!(e.lie&&p)&&(J.x*=_s,J.z*=_s),p&&(J.x+=this.cmuD[0]*(1-v),J.z+=this.cmuD[1]*(1-v)),S>0&&!C&&J.addScaledVector(Ds,Ts.hips*S);let w=_o.on&&(this.cur===`block`||this.cur===`blockIdle`)||Lo.legs&&Fo[this.cur]!==void 0;if(w&&(J.y=d.hips.position.y),!this.ft.on)for(let e=0;e<2;e++)yc[e].copy(d.foot[e].position).applyQuaternion(d.root.quaternion).add(d.root.position),bc[e]=xc(Ec.copy(d.root.quaternion).multiply(d.foot[e].quaternion));d.hips.position.lerp(J,m);let T=e.state===`hit`&&!(this.great&&q.on)?m*.5:m,E=c&&this.hardReel?c.elapsed:0,D=this.cur===Ja,O=Y(E/.14)*(1-Y((E-.15)/.27)),k=O-.24*Y((E-.24)/.18)*(1-Y((E-.43)/.24));d.hips.quaternion.slerp(y(f.get(`hips`),Ns),T),d.hips.updateMatrix();let A=(e,t,n,r)=>{Ps.copy(r).slerp(y(e,Ns),T),S>0&&Ps.premultiply(ks),k&&Ps.premultiply(yo.setFromAxisAngle(D?ms:fs,.65*m*k)),n.quaternion.copy(t).invert().multiply(Ps)},j=this.hiR,M=Qo.hi,N=Qo.k===1&&this.cur===Zo.heavy&&this.great&&rs>0,ee=0,P=1,te=0;if(N&&(j.run||j.fade<=0)){let e=this.act(this.cur).time;j.run?(P=Y(j.t/M.rise),ee=Y((M.off-e)/M.out)):ee=this.hiK(e)*m,te=1}else j.fade>0&&(ee=j.k*Y(j.fade),P=j.p,te=2);let F=ee*P,ne=d.hips.quaternion.clone();A(f.get(`chest`),ne,d.chest,b),F>0&&M.lean&&d.chest.quaternion.multiply(sl.setFromAxisAngle(el,M.lean*F)),F>0&&M.roll&&d.chest.quaternion.multiply(sl.setFromAxisAngle(tl,M.roll*F)),d.chest.updateMatrix();let re=ne.clone().multiply(d.chest.quaternion);A(f.get(`head`),re,d.head,x),F>0&&M.lean&&M.hc&&d.head.quaternion.premultiply(sl.setFromAxisAngle(el,-M.lean*M.hc*F)),this.great&&Qo.k===2&&this.cur===Zo.heavy?(this.gsHead.c!==this.cur&&(this.gsHead.c=this.cur,this.gsHead.q.copy(d.head.quaternion)),d.head.quaternion.slerp(this.gsHead.q,es*T)):this.gsHead.c=``,Is.multiplyMatrices(d.hips.matrix,d.chest.matrix);for(let t=0;t<2;t++){let n=t===0?-1:1,o=t===0?`L`:`R`,s=d.upper[t],c=d.fore[t],l=d.hand[t];if(s.position.set(n*W.shoulderX,W.shoulderY,0).applyMatrix4(Is),s.quaternion.slerp(y(f.get(`upper`+o),Ns),m),c.position.copy(s.position).add(J.set(0,-W.upper,0).applyQuaternion(s.quaternion)),c.quaternion.slerp(y(f.get(`fore`+o),Ns),m),l.position.copy(c.position).add(J.set(0,-W.fore,0).applyQuaternion(c.quaternion)),l.quaternion.slerp(y(f.get(`hand`+o),Ns),m),t===+!D&&O&&(yo.setFromAxisAngle(D?ps:ds,.66*O*m),s.quaternion.premultiply(yo),c.quaternion.premultiply(yo),l.quaternion.premultiply(yo),c.position.sub(s.position).applyQuaternion(yo).add(s.position),l.position.sub(s.position).applyQuaternion(yo).add(s.position)),this.fist.on&&t===Fo[this.cur]&&this.fist.lh>this.fist.l0+.05){let e=Ms.copy(Io[t]).applyQuaternion(l.quaternion).add(l.position).sub(s.position),n=e.length(),r=this.act(this.cur).time,i=Ao(this.cur),a=Y((n-this.fist.l0)/(this.fist.lh-this.fist.l0))*(r>=i?1:Y(1-(i-r)/(Lo.ramp*i)));if(Os.copy(this.fist.t).sub(s.position),a>0&&n>.001&&Os.lengthSq()>1e-6){Ps.setFromUnitVectors(e.normalize(),Os.normalize());let t=2*Math.acos(Math.min(1,Math.abs(Ps.w))),n=a*m*Math.min(t,Lo.turn)/Math.max(t,1e-6);Ps.slerpQuaternions(vo,Ps,n),s.quaternion.premultiply(Ps),c.quaternion.premultiply(Ps),l.quaternion.premultiply(Ps),c.position.copy(s.position).add(J.set(0,-W.upper,0).applyQuaternion(s.quaternion)),l.position.copy(c.position).add(J.set(0,-W.fore,0).applyQuaternion(c.quaternion))}}if(Fo[this.cur]!==void 0){let e=Es.set(0,W.neck+.125,0).applyMatrix4(Is),t=Ms.copy(l.position).sub(e),n=t.length();if(n<Lo.clear&&n>1e-4){let n=Os.copy(l.position).sub(s.position),r=Bo.copy(e).addScaledVector(t.normalize(),Lo.clear).sub(s.position);Ps.setFromUnitVectors(n.normalize(),r.normalize()),s.quaternion.premultiply(Ps),c.quaternion.premultiply(Ps),l.quaternion.premultiply(Ps),c.position.copy(s.position).add(J.set(0,-W.upper,0).applyQuaternion(s.quaternion)),l.position.copy(c.position).add(J.set(0,-W.fore,0).applyQuaternion(c.quaternion))}}if(t===1&&this.bite.back>0&&e.state===`attack`&&this.cur===this.A[e.clip]){if(a){let e=Ao(this.cur),t=this.spotAt(this.cur,e,new z),n=this.shoulderAt.clone(),r=this.spotAt(this.cur,Math.max(0,e-.03),new z);this.backAxis.crossVectors(t.clone().sub(n),t.clone().sub(r)).normalize()}let e=this.bite.t-this.bite.hold;if(e>0&&e<.2&&this.backAxis.lengthSq()>.5){let t=this.bite.back*(ns(this.cur)?$o.back:1)*(e/.035)*Math.exp(1-e/.035);Ps.setFromAxisAngle(J.copy(this.backAxis).applyQuaternion(Fs),-t),s.quaternion.premultiply(Ps),c.quaternion.premultiply(Ps),l.quaternion.premultiply(Ps),c.position.copy(s.position).add(J.set(0,-W.upper,0).applyQuaternion(s.quaternion)),l.position.copy(c.position).add(J.set(0,-W.fore,0).applyQuaternion(c.quaternion))}}let u=null;if(t===0&&S>0&&C){Ms.copy(l.position).sub(s.position);let e=Ms.length()||.5;C?J.copy(Ds).negate().addScaledVector(Os.set(-1,0,0),.6).normalize():J.copy(Ds).addScaledVector(Ls,.35).normalize();let t=(C?Ts.parryArm:Ts.arm)*S/e;J.crossVectors(Ms,J),J.lengthSq()>1e-8&&(u=As.setFromAxisAngle(J.normalize(),t),s.quaternion.premultiply(u),c.quaternion.premultiply(u),l.quaternion.premultiply(u),c.position.copy(s.position).add(J.set(0,-W.upper,0).applyQuaternion(s.quaternion)),l.position.copy(c.position).add(J.set(0,-W.fore,0).applyQuaternion(c.quaternion)))}t===0&&!r&&(d.shield.quaternion.slerp(y(f.get(`shield`),Ns),m),u&&d.shield.quaternion.premultiply(u),Ms.set(0,0,-1).applyQuaternion(d.shield.quaternion),J.set(0,-1,0).applyQuaternion(c.quaternion),d.shield.position.copy(c.position).addScaledVector(J,W.fore*.62).addScaledVector(Ms,.07)),i||(d.pauldron[t].position.set(n*(W.shoulderX+.012),W.shoulderY+.03,0).applyMatrix4(Is),d.pauldron[t].quaternion.copy(re).slerp(s.quaternion,.3))}let ie=Qo.k===1&&this.cur===Zo.heavy,I=this.great&&this.cur&&(ie||as.on&&(this.cur===Zo.l2||this.cur===Zo.l3))?this.reachK(this.cur,this.act(this.cur).time)*m:0;if(te===1){if(il.set(M.x,W.shoulderY+M.y,M.z).applyMatrix4(Is),ol.set(M.dx,M.dy,M.dz).normalize().applyQuaternion(re),nl.set(M.ex,W.shoulderY+M.ey,M.ez).applyMatrix4(Is),rl.set(M.rx,W.shoulderY+M.ry,M.rz).applyMatrix4(Is),j.run){il.lerpVectors(j.s,il,P),ol.lerpVectors(j.d,ol,P).normalize(),nl.lerpVectors(j.l,nl,P),rl.lerpVectors(j.r,rl,P);{let e=Math.min(1,j.t/M.rise),t=M.rise*e*(1-e)*(1-e);t>0&&(il.addScaledVector(j.vs,t),nl.addScaledVector(j.vl,t),rl.addScaledVector(j.vr,t))}let n=4*P*(1-P);n>0&&(al.set(M.bx,M.by,M.bz).applyQuaternion(re),il.addScaledVector(al,n),al.set(M.eb,0,0).applyQuaternion(re),rl.addScaledVector(al,n),nl.addScaledVector(al,-n)),e.state===`charge`?j.ta=0:t>0&&(j.ta+=t);let r=e.state===`charge`?0:Y(j.ta/M.rel)*.6;if(r<.6){let e=d.hold?.hi??1.25;j.my<-1&&(j.my=j.s.y,j.mt=j.s.y+e*j.d.y),il.y<j.my-r?il.y=j.my-r:r||(j.my=il.y);let t=il.y+e*ol.y;if(t<j.mt-r){let t=Math.min(1,(j.mt-r-il.y)/e),n=Math.hypot(ol.x,ol.z),i=n>1e-6?Math.sqrt(Math.max(0,1-t*t))/n:0;ol.set(ol.x*i,t,ol.z*i)}else r||(j.mt=t)}}j.gs.copy(il),j.gd.copy(ol),j.gl.copy(nl),j.gr.copy(rl),j.k=ee,j.p=P}else te===2&&(il.copy(j.gs),ol.copy(j.gd),nl.copy(j.gl),rl.copy(j.gr));if(ee>0){let e=d.hand[1];il.lerp(e.position,1-ee),ll(d.upper[1].position,il,d.fore[1].position,rl,ee),this.bend(1,il);let t=al.set(0,1,0).applyQuaternion(e.quaternion);e.quaternion.premultiply(sl.identity().slerp(cl.setFromUnitVectors(t,ol),ee)),ll(d.upper[0].position,d.hand[0].position,d.fore[0].position,nl,ee)}if(I>0){let e=d.hand[1],t=ie?Qo:as;Cl(e.position,_l.set(0,1,0).applyQuaternion(e.quaternion),d.upper[1].position,d.upper[0].position,d.hold?.at??0,I,vl,t.out,t.arm,ie?Qo.armL:t.arm,ie),vl.lengthSq()>1e-10&&this.bend(1,Sl.copy(e.position).add(vl),_l.copy(e.position))}this.great&&this.edgeRoll(m),this.great&&this.twoHands();let L=9,ae=[];for(let e=0;e<2;e++){let t=e===0?-1:1,n=e===0?`L`:`R`,r=d.thigh[e],i=d.shin[e],a=d.foot[e];if(r.position.set(t*W.hipX,-W.hipDrop,0).applyMatrix4(d.hips.matrix),w){this.reach(e,vo,Ms.copy(a.position)),ae.push(a.position);continue}if(p){yo.copy(r.quaternion).invert().multiply(i.quaternion),bo.copy(i.quaternion).invert().multiply(a.quaternion);let e=y(f.get(`thigh`+n),js),t=y(f.get(`shin`+n),Ns);Do(yo,Ps.copy(e).invert().multiply(t),m),bo.slerp(Ps.copy(f.get(`shin`+n).quaternion).invert().multiply(f.get(`foot`+n).quaternion),Math.min(1,m*Oo)),r.quaternion.slerp(e,m),i.quaternion.copy(r.quaternion).multiply(yo),i.position.copy(r.position).add(J.set(0,-W.thigh,0).applyQuaternion(r.quaternion)),Ms.copy(i.position).add(J.set(0,-W.shin,0).applyQuaternion(i.quaternion)),a.quaternion.copy(i.quaternion).multiply(bo)}else r.quaternion.slerp(y(f.get(`thigh`+n),Ns),m),i.position.copy(r.position).add(J.set(0,-W.thigh,0).applyQuaternion(r.quaternion)),i.quaternion.slerp(y(f.get(`shin`+n),Ns),m),Ms.copy(i.position).add(J.set(0,-W.shin,0).applyQuaternion(i.quaternion)),a.quaternion.slerp(y(f.get(`foot`+n),Ns),m);a.position.copy(Ms).sub(J.copy(Us).applyQuaternion(a.quaternion)),ae.push(a.position),L=Math.min(L,a.position.y,Ms.y-W.ankleUp)}let R=0,oe=e.state===`kneel`,se=p&&!e.lie;if(w)R=0;else if(!oe&&!se)R=-L;else{R=se&&!this.ownLegs(e)?-L:Math.max(0,-L),J.set(0,0,0).applyMatrix4(d.hips.matrix),R=Math.max(R,.2-J.y),J.set(0,.25,0).applyMatrix4(Is),R=Math.max(R,.22-J.y),J.set(0,W.neck+.125,0).applyMatrix4(Is),R=Math.max(R,.17-J.y);for(let e=0;e<2;e++)R=Math.max(R,.11-d.shin[e].position.y,.045-d.hand[e].position.y)}if(R*=p?1:m,Math.abs(R)>1e-5){d.hips.position.y+=R,d.hips.updateMatrix();for(let e of[...d.upper,...d.fore,...d.hand,...d.thigh,...d.shin,...d.foot])e.position.y+=R;if(!i)for(let e of d.pauldron)e.position.y+=R;r||(d.shield.position.y+=R)}if(p)this.hands(t,r);else for(let e of this.hd)e.mode=`free`;return p&&e.armed?this.bladeUp(t):this.bH=null,this.feet(e,t,m),!0}hd=[0,1].map(()=>({mode:`free`,p:new z,from:new z,e:0}));hands(e,t){let n=this.m,r=n.root;r.updateMatrixWorld(!0);let i=Ns.copy(r.quaternion).invert();for(let a=0;a<2;a++){let o=this.hd[a],s=n.upper[a],c=n.fore[a],l=n.hand[a],u=Ks.copy(l.position).applyQuaternion(r.quaternion).add(r.position);if(o.mode===`free`){u.y<Gs.on&&(o.mode=`lock`,o.p.copy(u));continue}o.mode===`lock`&&(o.p.y=Math.min(o.p.y,Math.max(Gs.low,u.y)),(u.y>o.p.y+Gs.rise||Math.hypot(u.x-o.p.x,u.z-o.p.z)>Gs.far)&&(o.mode=`step`,o.from.copy(o.p),o.e=0));let d=qs;if(o.mode===`lock`)d.copy(o.p);else{e>0&&(o.e=Math.min(1,o.e+e/Gs.step));let t=Y(o.e);d.copy(o.from).lerp(u,Y((o.e-.15)/.7)),d.y=Math.max(d.y,o.from.y+(u.y-o.from.y)*t+Gs.high*Math.sqrt(Math.sin(Math.PI*o.e))),o.e>=1&&(d.copy(u),u.y<Gs.on?(o.mode=`lock`,o.p.copy(u)):o.mode=`free`)}d.sub(r.position).applyQuaternion(i);let f=s.position,p=W.upper,m=W.fore,h=Js.copy(d).sub(f),g=h.length();if(g<1e-5)continue;o.mode===`lock`&&g>p+m+Gs.reach&&(o.mode=`step`,o.from.copy(o.p),o.e=0),h.divideScalar(g),g=Math.max(Math.abs(p-m)+.001,Math.min(p+m-1e-4,g));let _=Ys.copy(c.position).sub(f);_.addScaledVector(h,-_.dot(h)),_.lengthSq()<1e-8&&_.set(0,0,1).applyQuaternion(s.quaternion).addScaledVector(h,-h.dot(Xs.set(0,0,1).applyQuaternion(s.quaternion))),_.normalize();let v=(p*p-m*m+g*g)/(2*g),y=Math.sqrt(Math.max(0,p*p-v*v)),b=Xs.copy(f).addScaledVector(h,v).addScaledVector(_,y),x=Ps.copy(l.quaternion);Zs.set(0,-1,0).applyQuaternion(s.quaternion),s.quaternion.premultiply(ks.setFromUnitVectors(Zs,Qs.copy(b).sub(f).normalize())),c.position.copy(b);let S=Qs.copy(f).addScaledVector(h,g);Zs.set(0,-1,0).applyQuaternion(c.quaternion),c.quaternion.premultiply(ks.setFromUnitVectors(Zs,Js.copy(S).sub(b).normalize())),l.position.copy(S),l.quaternion.copy(x),a===0&&!t&&(Ms.set(0,0,-1).applyQuaternion(n.shield.quaternion),J.set(0,-1,0).applyQuaternion(c.quaternion),n.shield.position.copy(c.position).addScaledVector(J,W.fore*.62).addScaledVector(Ms,.07))}}shiftGrip(e){let t=this.m.hand[1],n=t.parent;n.updateWorldMatrix(!0,!1);let r=n.localToWorld(ic.copy(t.position)).add(e);n.worldToLocal(r),this.bend(1,r,oc.copy(t.position)),this.twoHands()}turnGrip(e){let t=this.m.hand[1],n=t.parent;n.updateWorldMatrix(!0,!1),n.getWorldQuaternion(sc),t.quaternion.premultiply(cc.copy(sc).invert().multiply(e).multiply(sc)),this.twoHands()}liftStrike(e,t,n,r=1){let i=this.m.hand[1],a=i.parent;if(a.updateWorldMatrix(!0,!1),e.lengthSq()>1e-8){let t=a.localToWorld(ic.copy(i.position)).add(e);a.worldToLocal(t),this.bend(1,t,oc.copy(i.position))}n.updateWorldMatrix(!0,!1);let o=i.getWorldPosition(ic),s=oc.subVectors(t,o);if(s.length()<.1)return;let c=lc.set(0,1,0).transformDirection(n.matrixWorld),l=uc.set(0,0,0).applyMatrix4(n.matrixWorld).sub(o),u=dc.copy(s).sub(l.addScaledVector(c,-l.dot(c))).normalize();a.getWorldQuaternion(sc),Rs.setFromUnitVectors(c,u),r<1&&Rs.slerpQuaternions(zs,Rs.clone(),r),i.quaternion.premultiply(cc.copy(sc).invert().multiply(Rs).multiply(sc))}armsKept=[];keepArms(e){let t=this.m,n=this.armsKept,r=0;for(let i=0;i<2;i++)for(let a of[t.upper[i],t.fore[i],t.hand[i]])e?(n[r++]=a.position.x,n[r++]=a.position.y,n[r++]=a.position.z,n[r++]=a.quaternion.x,n[r++]=a.quaternion.y,n[r++]=a.quaternion.z,n[r++]=a.quaternion.w):(a.position.set(n[r],n[r+1],n[r+2]),a.quaternion.set(n[r+3],n[r+4],n[r+5],n[r+6]),r+=7)}edgeRoll(e){let t=this.m.sword,n=this.cur;if(t.quaternion.identity(),!is.on||n!==Zo.l2&&n!==Zo.l3&&(Qo.k!==1||n!==Zo.heavy)||!n)return;let r=this.act(n).time,i=Ao(n),a=is,o=Y((r-(i-a.from))/a.ease)*Y((i+a.to-r)/a.ease)*e;if(o<=1e-4)return;let s=this.m.hold?.hi??1.3,c=this.recTip(n,r+a.dt,s,Kc).sub(this.recTip(n,Math.max(0,r-a.dt),s,qc));this.recTip(n,r,s,qc);let l=Jc.set(0,1,0).applyQuaternion(Qc),u=Yc.set(1,0,0).applyQuaternion(Qc);if(c.addScaledVector(l,-c.dot(l)),c.lengthSq()<1e-8)return;let d=Math.atan2(Xc.crossVectors(u,c).dot(l),u.dot(c));d>Math.PI/2?d-=Math.PI:d<-Math.PI/2&&(d+=Math.PI),t.quaternion.setFromAxisAngle(Ls,d*o)}recTip(e,t,n,r){let i=Ga.MC2[e]??ko.get(e),a=Math.max(0,Math.min(i.n-1,t*i.fps)),o=Math.floor(a),s=Math.min(i.n-1,o+1),c=a-o,l=i.rows[o],u=i.rows[s],d=(e,t)=>t.set(l[3+e*4],l[4+e*4],l[5+e*4],l[6+e*4]).slerp($c.set(u[3+e*4],u[4+e*4],u[5+e*4],u[6+e*4]),c),f=Ga.SEG;r.set(l[0]+(u[0]-l[0])*c,l[1]+(u[1]-l[1])*c,l[2]+(u[2]-l[2])*c).add(Zc.set(0,W.waist,0).applyQuaternion(d(f.indexOf(`hips`),Qc)));let p=d(f.indexOf(`chest`),Qc),m=this.reachK(e,t);m>0&&hl.copy(r).add(Zc.set(-W.shoulderX,W.shoulderY,0).applyQuaternion(p)),r.add(Zc.set(W.shoulderX,W.shoulderY,0).applyQuaternion(p)),gl.copy(r),r.add(Zc.set(0,-W.upper,0).applyQuaternion(d(f.indexOf(`upperR`),Qc))),r.add(Zc.set(0,-W.fore,0).applyQuaternion(d(f.indexOf(`foreR`),Qc))),d(f.indexOf(`handR`),Qc);let h=Qo.k===1&&e===Zo.heavy;return m>0&&r.add(h?Cl(r,_l.set(0,1,0).applyQuaternion(Qc),gl,hl,this.m.hold?.at??0,m,vl,Qo.out,Qo.arm,Qo.armL,!0):Cl(r,_l.set(0,1,0).applyQuaternion(Qc),gl,hl,this.m.hold?.at??0,m,vl)),r.add(Zc.set(0,n,0).applyQuaternion(Qc))}twoHands(){let e=this.m,t=e.hand[1],n=e.upper[0].position,r=(W.upper+W.fore)*Wo.reach,i=lc.set(0,1,0).applyQuaternion(t.quaternion).normalize(),a=e.hold?.at??0,o=Math.min(a,-Wo.fist),s=Math.min(-Wo.fist,0),c=Math.max(o,Math.min(s,uc.copy(n).sub(t.position).dot(i))),l=a,u=e=>uc.copy(t.position).addScaledVector(i,e).distanceTo(n);if(u(a)>r){let e=Math.sign(c-a)*.005;for(l=a;Math.abs(c-l)>.005&&u(l)>r;l+=e);}let d=uc.copy(t.position).addScaledVector(i,l),f=d.distanceTo(n)-r;f>0&&(dc.copy(n).sub(d).normalize().multiplyScalar(f),t.position.add(dc),d.add(dc),this.bend(1,t.position)),this.gripGap=Math.max(0,d.distanceTo(n)-r);let p=this.bend(0,d),m=mc.copy(p).negate();m.addScaledVector(i,-m.dot(i)),m.lengthSq()<1e-8&&m.set(0,1,0).addScaledVector(i,-i.y),m.normalize(),e.hand[0].quaternion.setFromRotationMatrix(vc.makeBasis(i,m,fc.crossVectors(i,m)))}bend(e,t,n){let r=this.m,i=r.upper[e],a=r.fore[e],o=r.hand[e],s=i.position,c=W.upper,l=W.fore,u=dc.copy(t).sub(s),d=u.length()||1e-5;u.divideScalar(d);let f=Math.max(Math.abs(c-l)+.001,Math.min(c+l-1e-4,d)),p=fc.copy(a.position).sub(s);n&&(ac.copy(n).sub(s).normalize(),p.addScaledVector(ac,-p.dot(ac)),p.lengthSq()<4e-4&&p.set(e===0?-.4:.4,-1,.2)),p.addScaledVector(u,-p.dot(u)),p.lengthSq()<1e-8&&p.set(0,-.3,1).addScaledVector(u,-u.dot(p)),p.normalize();let m=(c*c-l*l+f*f)/(2*f),h=Math.sqrt(Math.max(0,c*c-m*m)),g=pc.copy(s).addScaledVector(u,m).addScaledVector(p,h);mc.set(0,-1,0).applyQuaternion(i.quaternion),i.quaternion.premultiply(_c.setFromUnitVectors(mc,hc.copy(g).sub(s).normalize())),a.position.copy(g);let _=hc.copy(s).addScaledVector(u,f);mc.set(0,-1,0).applyQuaternion(a.quaternion);let v=gc.copy(_).sub(g).normalize();return a.quaternion.premultiply(_c.setFromUnitVectors(mc,v)),o.position.copy(_),v}bH=null;bladeUp(e){let t=this.m,n=t.hand[1];if(!t.sword||!t.bladeTip)return;t.root.updateMatrixWorld(!0);let r=t.bladeTip.getWorldPosition(ec).sub(n.getWorldPosition(rc)).applyQuaternion(As.copy(t.root.quaternion).invert()),i=r.length();if(i<.2)return;let a=tc.copy(r).divideScalar(i),o=n.position.y,s=Math.hypot(a.x,a.z);if(this.bH||=new z(0,0,-1),s>.35&&(this.bH.lerp(nc.set(a.x/s,0,a.z/s),e>0?Math.min(1,e*8):0),this.bH.y=0,this.bH.lengthSq()<1e-6&&this.bH.set(a.x,0,a.z),this.bH.normalize()),o+a.y*i>=$s)return;let c=Math.asin(Math.max(-1,Math.min(1,($s-o)/i))),l=Math.cos(c);ks.setFromUnitVectors(a,nc.set(this.bH.x*l,Math.sin(c),this.bH.z*l)),n.quaternion.premultiply(ks)}cmuIn=eo.in;cmuNew=!1;cmuD=[0,0];cmuTot=NaN;cmuDl=0;cmuNow=0;cmuV=0;guardYaw=-.95;cmuYaw=0;ft={on:!1,rx:0,rz:0,sp:0,lift:0,f:[0,1].map(()=>({mode:`free`,p:new z,from:new z,to:new z,e:0,dur:.25,yaw:0,yawFrom:0,g:new z,o:new z}))};ownLegs(e){let t=io&&e.state===`down`&&(e.cmu??-1)>=0&&this.cur.startsWith(`cmu`)?ro[this.cur]:void 0;return!!t&&this.act(this.cur).time>=t[0]&&this.act(this.cur).time<t[1]}gsBeside(e,t,n){let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i);a<Jo.apart&&a>1e-5&&(e.x=t.x+r/a*Jo.apart,e.z=t.z+i/a*Jo.apart);let o=Nc.set(1,0,0).applyQuaternion(Fc.copy(this.m.root.quaternion).multiply(this.m.hips.quaternion));if(o.y=0,o.lengthSq()<1e-6)return;o.normalize();let s=((e.x-t.x)*o.x+(e.z-t.z)*o.z)*n;s<Jo.side&&(e.x+=o.x*n*(Jo.side-s),e.z+=o.z*n*(Jo.side-s))}feet(e,t,n){let r=e.state===`stagger`&&Ya(this.cur)&&this.reelFrom!==null,i=this.reeling&&this.hardReel&&e.state===`attack`&&e.hitU>0,a=this.ft,o=this.m,s=i||r||e.state===`down`&&(e.cmu??-1)>=0||Yo.on&&this.great&&n>0&&(e.state===`charge`&&Qo.k>0&&this.cur===Zo.heavy||e.state===`attack`&&(this.cur===Zo.l3||Qo.k>0&&this.cur===Zo.heavy||ts.on&&this.cur===`gssa`||Jo.all&&(this.cur===Zo.l1||this.cur===Zo.l2))||Xo.has(this.cur));t>0&&(a.sp=Math.hypot(e.x-a.rx,e.z-a.rz)/t,a.rx=e.x,a.rz=e.z);let c=a.sp;if(!s&&!a.on)return n>0;if(!a.on){a.on=!0,a.lift=0;for(let e of a.f)e.mode=`free`;e.state===`charge`&&Qo.k>0&&this.cur===Zo.heavy&&a.f.forEach((e,t)=>{e.mode=`lock`,e.p.copy(yc[t]),e.p.y=Math.max(0,e.p.y),e.yaw=bc[t]})}if(this.hardReel&&(i||r))return this.reelFeet??={x:e.x,z:e.z,stepped:[!1,!1]},this.backstep(e,t,this.reelFeet),!0;let l=s&&e.clip!==`face`&&e.st<(e.cmu??0)&&!this.cur.startsWith(`cmu`),u=l?ao.thrown*(e.st<.05?Math.max(0,Math.min(1,(c-ao.slow)/(ao.fast-ao.slow))):1):0;t>0&&(a.lift=u>a.lift?u:Math.max(u,a.lift-ao.down*t));let d=!s&&!this.cur.startsWith(`cmu`),f=!s&&n>.03,p=d||!s&&!f,m=s&&o.hips.position.y>ho.hips&&this.cur.startsWith(`cmu`),h=to&&o.hips.position.y>ho.hips&&!(this.great&&this.cur.startsWith(`gs`)),g=Y((o.hips.position.y-ho.hips)/.15),_=p?ao.settle:m?ho.far:ao.far,v=o.root,y=[!1,!1];if(this.ownLegs(e)){for(let e of a.f)e.mode=`free`;return!0}let b=this.great&&Jo.all&&e.state===`attack`;for(let e=0;e<2;e++){let n=a.f[e],r=o.foot[e],i=a.f[1-e],s=Ic.copy(r.position).applyQuaternion(v.quaternion).add(v.position),c=Ec.copy(v.quaternion).multiply(r.quaternion),u=xc(c),x=Lc;if(a.lift>1e-4||l?(n.mode=`free`,x.copy(s),x.y=Math.max(x.y,a.lift)):n.mode===`free`&&(x.copy(s),s.y<(m?ho.plant:ao.plant)&&(n.mode=`lock`,n.p.copy(s),n.yaw=u)),n.mode===`lock`){n.p.y=Math.min(n.p.y,Math.max(0,s.y)),m&&t>0&&(n.p.y=Math.max(0,n.p.y-ho.down*t)),x.copy(n.p);let e=Math.abs(Gc(n.yaw-u))>(p?ao.settleYaw:m?ho.twist:ao.twist),r=Math.hypot(s.x-n.p.x,s.z-n.p.z),a=Gc(u-n.yaw);if(p&&r<=go.far&&Math.abs(a)<=go.yaw&&s.y<=n.p.y+ao.rise){let e=Math.min(1,go.move*t/Math.max(1e-6,r));n.p.x+=(s.x-n.p.x)*e,n.p.z+=(s.z-n.p.z)*e,n.yaw+=Math.sign(a)*Math.min(Math.abs(a),go.turn*t),x.copy(n.p)}else if(this.great&&Jo.on&&e&&!p&&i.mode===`step`&&t>0)n.yaw+=Math.sign(a)*Math.min(Math.abs(a),Jo.pivot*t),x.copy(n.p);else if(!f&&(r>_||s.y>n.p.y+ao.rise||e)&&(i.mode!==`step`||d||s.y>n.p.y+ao.rise)){let e=Math.hypot(s.x-n.p.x,s.z-n.p.z);n.mode=`step`,n.from.copy(n.p),n.g.copy(n.p),n.o.set(0,0,0),n.e=0,n.dur=Math.max(ao.step[0],Math.min(ao.step[1],e/.9)),n.yawFrom=n.yaw}}if(n.mode===`step`){t>0&&(n.e=Math.min(1,n.e+t/n.dur)),n.e<.6||s.y>ao.plant+.03?(n.to.copy(s),this.great&&Jo.on&&i.mode!==`free`&&this.gsBeside(n.to,i.mode===`lock`?i.p:i.to,e===0?-1:1)):b&&(n.to.y=Math.min(n.to.y,Math.max(0,s.y)));let r=Y((n.e-.1)/.75);if(x.copy(n.from).lerp(n.to,r),b&&n.e<=.8){let r=0,a=0;if(i.mode!==`free`){let t=Y((n.e-.05)/.15),o=x.x,s=x.z;this.gsBeside(x,i.mode===`lock`?i.p:i.g,e===0?-1:1),r=(x.x-o)*t,a=(x.z-s)*t,x.x=o,x.z=s}let o=r-n.o.x,s=a-n.o.z,c=Math.hypot(o,s),l=Jo.round*t;c>l?(n.o.x+=o*l/c,n.o.z+=s*l/c):(n.o.x=r,n.o.z=a)}b&&(x.x+=n.o.x,x.z+=n.o.z),n.g.copy(x),x.y=Math.max(x.y,n.from.y+(n.to.y-n.from.y)*r+ao.high*Math.sqrt(Math.sin(Math.PI*n.e))),n.e<.8&&(n.yaw=n.yawFrom+Gc(u-n.yawFrom)*Y((n.e-.25)/.55)),n.e>=1&&(b&&(n.to.x+=n.o.x,n.to.z+=n.o.z),x.copy(n.to),n.to.y<ao.plant||b?(n.mode=`lock`,n.p.copy(n.to)):n.mode=`free`)}let S=!1;if(n.mode!==`free`){let e=Gc(n.yaw-u);(S=Math.abs(e)>1e-5)&&r.quaternion.copy(Dc.copy(v.quaternion).invert().multiply(Oc.setFromAxisAngle(Ls,e)).multiply(c))}let C=!1;if(h&&n.mode===`lock`){let e=po.copy(v.quaternion).multiply(r.quaternion),t=Y((co.set(0,1,0).applyQuaternion(e).y-.8)/.15)*g;if(t>0){let n=xc(e);e.slerp(mo.setFromAxisAngle(Ls,n+Math.PI),t),Sc(e,n),r.quaternion.copy(Dc.copy(v.quaternion).invert().multiply(e)),C=!0}}if(y[e]=n.mode===`free`||n.mode===`lock`&&Math.hypot(s.x-n.p.x,s.z-n.p.z)<=ao.settle&&Math.abs(s.y-n.p.y)<=ao.settle&&Math.abs(Gc(n.yaw-u))<=ao.settleYaw,x.distanceToSquared(s)>1e-8||S||C){let t=Ns.copy(v.quaternion).invert(),i=uo.copy(x).sub(v.position),a=this.reach(e,t,x.sub(v.position),h,to);if(C){let n=mo.copy(o.shin[e].quaternion).invert().multiply(r.quaternion),s=co.set(0,0,-1).applyQuaternion(n),c=Math.atan2(s.y,Math.hypot(s.x,s.z));if(c>oo){let e=po.copy(v.quaternion).multiply(r.quaternion),t=xc(e);e.multiply(mo.setFromAxisAngle(lo,-(c-oo))),Sc(e,t),r.quaternion.copy(Dc.copy(v.quaternion).invert().multiply(e))}po.copy(v.quaternion).multiply(r.quaternion);let l=9;for(let e of so)l=Math.min(l,v.position.y+i.y+co.copy(e).applyQuaternion(po).y);l<0&&(i.y-=l),(c>oo||l<0)&&(a=this.reach(e,t,fo.copy(i),h,to))}a>.01&&n.mode===`lock`&&(n.mode=`step`,n.from.copy(n.p),n.g.copy(n.p),n.o.set(0,0,0),n.e=0,n.dur=ao.step[0],n.yawFrom=n.yaw)}}if(d&&y[0]&&y[1]&&a.lift<=1e-4){a.on=!1;for(let e of a.f)e.mode=`free`}return!0}backstep(e,t,n){let r=this.m,i=r.root,a=this.ft.f,o=this.cur===Ja||e.state===`attack`&&this.reelClip===Ja,s=e.x-n.x,c=e.z-n.z,l=Math.hypot(s,c),u=Y(l/.18),d=Ns.copy(i.quaternion).invert(),f=W.thigh+W.shin-.002,p=0;for(let e=0;e<a.length;e++){let m=o?1-e:e,h=a[m],g=r.foot[m],_=this.reelGoals[m],v=po.copy(i.quaternion).multiply(g.quaternion),y=xc(v);h.mode===`free`&&(h.p.copy(g.position).applyQuaternion(i.quaternion).add(i.position),h.yaw=y,h.mode=`lock`);let b=r.thigh[m].position,x=uo.copy(b).applyQuaternion(i.quaternion).add(i.position),S=Math.hypot(x.x-h.p.x,x.z-h.p.z),C=Math.max(0,x.y-i.position.y-W.ankleUp-.08),w=u===1&&S>.39&&S**2+C**2>f**2,T=!n.stepped[m]&&l>(e===0?.19:.11);h.mode===`lock`&&(T||w)&&a[1-m].mode!==`step`&&(h.mode=`step`,h.from.copy(h.p),h.e=0,h.dur=ao.step[0],h.yawFrom=h.yaw,n.stepped[m]=!0),_.copy(h.p);let E=0;if(h.mode===`step`){if(h.e=Math.min(1,h.e+t/h.dur),h.e<.78){let e=h.from.x+s-x.x,t=h.from.z+c-x.z,n=Math.min(1,.35/Math.max(1e-6,Math.hypot(e,t)));h.to.set(x.x+e*n,0,x.z+t*n),h.yaw=h.yawFrom+Gc(y-h.yawFrom)*Y((h.e-.2)/.58)}_.lerpVectors(h.from,h.to,Y((h.e-.08)/.84)),E=ao.high*Math.sin(Math.PI*h.e)**2,h.e===1&&(h.p.copy(h.to),h.mode=`lock`)}v.slerp(mo.setFromAxisAngle(Ls,h.yaw+Math.PI),u),Sc(v,h.yaw),g.quaternion.copy(d).multiply(v);let D=0;for(let e of so)D=Math.min(D,co.copy(e).applyQuaternion(v).y);_.y=Math.max(_.y*(1-u),-D)+E;let O=uo.copy(_).sub(i.position).applyQuaternion(d).add(co.copy(Us).applyQuaternion(g.quaternion)),k=(b.x-O.x)**2+(b.z-O.z)**2,A=Math.sqrt(Math.max(0,f**2-k));p=Math.max(p,b.y-O.y-A)}if(p=Math.min(.12,p),p>0){r.hips.position.y-=p,r.hips.updateMatrix();for(let e of[...r.upper,...r.fore,...r.hand,...r.thigh,...r.pauldron,r.shield])e.position.y-=p}for(let e=0;e<a.length;e++)this.reach(e,d,uo.copy(this.reelGoals[e]).sub(i.position),to,to)}reach(e,t,n,r=!1,i=!1){let a=this.m,o=a.thigh[e],s=a.shin[e],c=a.foot[e],l=W.thigh,u=W.shin;n.applyQuaternion(t);let d=Rc.copy(Us).applyQuaternion(c.quaternion).add(n),f=o.position,p=zc.copy(d).sub(f),m=p.length();if(m<1e-5)return 0;p.divideScalar(m);let h=m;m=Math.max(Math.abs(l-u)+.001,Math.min(l+u-1e-4,m));let g=Bc.copy(s.position).sub(f);if(g.addScaledVector(p,-g.dot(p)),g.lengthSq()<1e-8&&(g.set(0,0,-1).applyQuaternion(o.quaternion),g.addScaledVector(p,-g.dot(p))),this.great&&Yo.on){if(Jo.on){let e=Nc.copy(s.position).add(Pc.set(0,-u,0).applyQuaternion(s.quaternion)).sub(f).normalize(),t=Pc.copy(s.position).sub(f);t.addScaledVector(e,-t.dot(e)).addScaledVector(p,-t.dot(p)),t.lengthSq()>1e-8&&g.copy(t);let n=Nc.set(0,0,-1).applyQuaternion(c.quaternion);n.addScaledVector(p,-n.dot(p));let r=g.length();if(n.lengthSq()>1e-6&&r>1e-6){n.normalize();let e=g.dot(n)/r,t=Math.cos(Jo.toes);if(e<t){let e=Pc.copy(g).addScaledVector(n,-g.dot(n));e.lengthSq()<1e-10&&e.crossVectors(p,n),g.copy(n).multiplyScalar(t).addScaledVector(e.normalize(),Math.sin(Jo.toes)).multiplyScalar(r)}}}let e=g.length(),t=Ac.set(0,0,-1).applyQuaternion(c.quaternion);t.addScaledVector(p,-t.dot(p)),e<Yo.knee&&t.lengthSq()>1e-6&&g.normalize().lerp(t.normalize(),1-e/Yo.knee)}if(g.normalize(),r){let e=Y((kc.set(0,1,0).applyQuaternion(c.quaternion).y-.5)/.35),t=Ac.set(0,0,-1).applyQuaternion(c.quaternion);t.addScaledVector(p,-t.dot(p)),e>0&&t.lengthSq()>1e-6&&t.normalize().dot(g)>-.3&&g.lerp(t,e).normalize()}let _=(l*l-u*u+m*m)/(2*m),v=Math.sqrt(Math.max(0,l*l-_*_)),y=Vc.copy(f).addScaledVector(p,_).addScaledVector(g,v);if(r||i){let e=Wc.copy(f).addScaledVector(p,m),t=Hc.copy(f).sub(y).normalize(),n=Uc.copy(g).addScaledVector(t,-g.dot(t)).normalize().negate();o.quaternion.setFromRotationMatrix(Mc.makeBasis(jc.crossVectors(t,n),t,n));let r=Hc.copy(y).sub(e).normalize(),i=Uc.copy(g).addScaledVector(r,-g.dot(r)).normalize().negate();return s.quaternion.setFromRotationMatrix(Mc.makeBasis(jc.crossVectors(r,i),r,i)),s.position.copy(y),c.position.copy(e).sub(J.copy(Us).applyQuaternion(c.quaternion)),h-m}Hc.set(0,-1,0).applyQuaternion(o.quaternion),o.quaternion.premultiply(ks.setFromUnitVectors(Hc,Uc.copy(y).sub(f).normalize())),s.position.copy(y);let b=Wc.copy(f).addScaledVector(p,m);return Hc.set(0,-1,0).applyQuaternion(s.quaternion),s.quaternion.premultiply(ks.setFromUnitVectors(Hc,Uc.copy(b).sub(y).normalize())),c.position.copy(b).sub(J.copy(Us).applyQuaternion(c.quaternion)),h-m}},Gs={reach:.005,on:.052,low:.044,rise:.035,far:.1,step:.16,high:.03},Ks=new z,qs=new z,Js=new z,Ys=new z,Xs=new z,Zs=new z,Qs=new z,$s=.05,ec=new z,tc=new z,nc=new z,rc=new z,ic=new z,ac=new z,oc=new z,sc=new G,cc=new G,lc=new z,uc=new z,dc=new z,fc=new z,pc=new z,mc=new z,hc=new z,gc=new z,_c=new G,vc=new V,yc=[new z,new z],bc=[0,0],xc=e=>{let t=wc.set(0,0,-1).applyQuaternion(e),n=Tc.set(0,1,0).applyQuaternion(e),r=Math.max(-1,Math.min(1,-t.y*3));return Math.atan2(t.x+n.x*r,t.z+n.z*r)},Sc=(e,t)=>{e.premultiply(Cc.setFromAxisAngle(Ls,Gc(t-xc(e))))},Cc=new G,wc=new z,Tc=new z,Ec=new G,Dc=new G,Oc=new G,kc=new z,Ac=new z,jc=new z,Mc=new V,Nc=new z,Pc=new z,Fc=new G,Ic=new z,Lc=new z,Rc=new z,zc=new z,Bc=new z,Vc=new z,Hc=new z,Uc=new z,Wc=new z,Gc=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2,Kc=new z,qc=new z,Jc=new z,Yc=new z,Xc=new z,Zc=new z,Qc=new G,$c=new G,el=new z(1,0,0),tl=new z(0,0,1),nl=new z,rl=new z,il=new z,al=new z,ol=new z,sl=new G,cl=new G;function ll(e,t,n,r,i){let a=ul.copy(t).sub(e);if(a.lengthSq()<1e-8){n.lerp(r,i);return}a.normalize();let o=dl.copy(n).sub(e),s=fl.copy(r).sub(e),c=o.dot(a),l=s.dot(a);o.addScaledVector(a,-c),s.addScaledVector(a,-l);let u=o.length(),d=s.length();if(u<1e-4||d<1e-4){n.lerp(r,i);return}o.divideScalar(u),s.divideScalar(d),o.dot(s)<-.9999?pl.setFromAxisAngle(a,Math.PI*i):pl.identity().slerp(ml.setFromUnitVectors(o,s),i),o.applyQuaternion(pl).multiplyScalar(u+(d-u)*i),n.copy(e).addScaledVector(a,c+(l-c)*i).add(o)}var ul=new z,dl=new z,fl=new z,pl=new G,ml=new G,hl=new z,gl=new z,_l=new z,vl=new z,yl=new z,bl=new z,xl=new z,Sl=new z,Cl=(e,t,n,r,i,a,o,s=as.out,c=as.arm,l=c,u=!1)=>{o.copy(e).sub(yl.addVectors(n,r).multiplyScalar(.5));let d=o.length();if(d<1e-4)return o.set(0,0,0);if(o.divideScalar(d),u){xl.copy(e).addScaledVector(t,i).sub(r);let n=xl.length();if(n>1e-4){xl.divideScalar(n);let e=o.dot(xl);e>0&&o.addScaledVector(xl,-e)}if(o.lengthSq()<1e-6)return o.set(0,0,0);o.normalize(),l=Math.max(l,n+.006)}let f=(e,t,n=c)=>{let r=bl.copy(e).sub(t).dot(o),i=bl.lengthSq()-n*n,a=r*r-i;return i>0||a<0?0:Math.max(0,-r+Math.sqrt(a))};return o.multiplyScalar(Math.min(s*a,f(e,n),f(xl.copy(e).addScaledVector(t,i),r,l)))},Y=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),wl=Number(new URLSearchParams(globalThis.location?.search??``).get(`yuzeykapali`)??0),Tl=256,El=255,Dl=(e,t)=>(t&El)<<8|e&El;function Ol(e){let t=e*2654435761>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function kl(e,t,n){let r=Ol(e),i=new Float32Array(t*n);for(let e=0;e<i.length;e++)i[e]=r();return(e,r)=>{let a=e*t,o=r*n,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c;l=l*l*(3-2*l),u=u*u*(3-2*u);let d=(s%t+t)%t,f=(d+1)%t,p=(c%n+n)%n*t,m=((c+1)%n+n)%n*t;return(i[p+d]*(1-l)+i[p+f]*l)*(1-u)+(i[m+d]*(1-l)+i[m+f]*l)*u}}function Al(e,t,n,r){let i=Array.from({length:r},(r,i)=>kl(e*31+i*17,t<<i,n<<i)),a=0;for(let e=0;e<r;e++)a+=.5**e;return(e,t)=>{let n=0;for(let a=0;a<r;a++)n+=i[a](e,t)*.5**a;return n/a}}var jl=()=>({h:new Float32Array(Tl*Tl),r:new Float32Array(Tl*Tl),a:new Float32Array(Tl*Tl).fill(1)});function Ml(e,t){for(let n=0;n<Tl;n++)for(let r=0;r<Tl;r++){let[i,a,o]=t(r/Tl,n/Tl,r,n),s=Dl(r,n);e.h[s]=i,e.r[s]=a,e.a[s]=o}return e}function Nl(e,t,n,r){let i=Math.floor(e-n),a=Math.ceil(e+n),o=Math.floor(t-n),s=Math.ceil(t+n);for(let c=o;c<=s;c++)for(let o=i;o<=a;o++){let i=Math.hypot(o-e,c-t);i<=n&&r(Dl(o,c),i)}}function Pl(e,t,n,r,i){let a=Math.ceil(Math.hypot(n-e,r-t)*1.5),o=-1;for(let s=0;s<=a;s++){let c=Dl(Math.round(e+(n-e)*s/a),Math.round(t+(r-t)*s/a));c!==o&&i(c),o=c}}function Fl(e,t,n,r,i,a){let o=Ol(t);for(let t=0;t<n;t++){let t=o()*Tl,n=o()*Tl,s=(o()-.5)*1.6+(o()<.3?1.57:0),c=8+o()*o()*70,l=.4+o()*.6;Pl(t,n,t+Math.cos(s)*c,n+Math.sin(s)*c,t=>{e.r[t]+=r*l,e.a[t]*=1+(i-1)*l,e.h[t]-=a*l})}}function Il(e,t,n,r=1){let i=new Uint8Array(Tl*Tl*4),o=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let a=0;a<Tl;a++)for(let s=0;s<Tl;s++){let c=Dl(s,a),l=c*4;i[l]=o(.5+(e[Dl(s-1,a)]-e[Dl(s+1,a)])*.25*r),i[l+1]=o(.5+(e[Dl(s,a-1)]-e[Dl(s,a+1)])*.25*r),i[l+2]=o(t[c]),i[l+3]=o(n[c])}let s=new He(i,Tl,Tl,$e);return s.wrapS=s.wrapT=pt,s.magFilter=kt,s.minFilter=a,s.generateMipmaps=!0,s.anisotropy=wl&2?1:4,s.needsUpdate=!0,s}var Ll=(e,t=1)=>Il(e.h,e.r.map(e=>.5+e*.5),e.a.map(e=>e*.5),t);function Rl(e,t){let n=Al(t,3,3,3),r=Al(t+1,4,4,4),i=Al(t+2,3,128,2),a=Al(t+3,48,48,2),o=Ml(jl(),(t,o)=>{let s=i(t,o)-.5,c=r(t,o)-.5,l=e?Math.max(0,a(t,o)-.75)*3:0;return[n(t,o)*7+s*.25-l*2,s*.5+c*.7+l,1+c*.42+s*.14-l*.5]});if(Fl(o,t+5,e?70:110,.45,1.22,.5),e)for(let e of[40,168]){for(let t=0;t<Tl;t++){for(let n=-3;n<=3;n++){let r=Dl(t,e+n),i=1-Math.abs(n)/4;o.h[r]-=2.2*i,o.a[r]*=1-.55*i,o.r[r]+=.3*i}for(let n=4;n<=9;n++){let r=Dl(t,e+n);o.h[r]+=1.2*(1-(n-4)/6),o.a[r]*=1.06}}for(let t=16;t<Tl;t+=32)Nl(t,e-12,7.5,(e,t)=>{t<4.6?(o.h[e]+=3.2*Math.sqrt(1-(t/4.6)**2),o.a[e]*=1.12,o.r[e]-=.2):o.a[e]*=.72+.28*((t-4.6)/2.9)})}return o}function zl(){let e=Al(71,9,9,4),t=Al(72,4,4,4),n=Al(73,40,40,2),r=Ml(jl(),(r,i)=>{let a=t(r,i),o=Math.max(0,n(r,i)-.6)*3;return[e(r,i)*7-o*2.5,.2+(a-.5)*.9+o*.5,.62+a*.8-o*.4]});return Fl(r,74,50,.2,1.3,.6),r}function Bl(){let e=jl();e.a.fill(.38),e.r.fill(.3);for(let t=0;t<Tl/8;t++)for(let n=0;n<Tl/16;n++){let r=n*16+t%2*8+8,i=t*8+4,a=t%2?1:-1;Nl(r,i,9,(t,n)=>{let i=1-((n-6.2)/2.3)**2;if(i<=0)return;let o=(t&El)-r,s=o>128?o-Tl:o<-128?o+Tl:o,c=i*2.6*(.7+.3*a*(s/6.2));c>e.h[t]&&(e.h[t]=c,e.a[t]=.5+.75*i,e.r[t]=.25-.5*i)})}return e}function Vl(){let e=Al(91,6,6,3),t=Ol(92),n=Array.from({length:16},()=>.9+t()*.2);return Ml(jl(),(t,r,i,a)=>{let o=a>>6,s=a&63,c=i+o%2*32,l=c>>6&3,u=(c&63)-31.5,d=Math.abs(u),f=3.4*(1-s/64)+(1-(d/32)**2)*1.2,p=n[o*4+l]*(.92+e(t,r)*.16),m=(e(t,r)-.5)*.4;s<14&&d>18&&(d-18)**2+(14-s)**2>196&&(f=0,p=.5),d>30&&(f-=1.6,p*=.6),s<3&&(p*=1.18),s>54&&(p*=.55+.45*((63-s)/9));let h=s-44,g=Math.hypot(u-9,h),_=Math.hypot(u+9,h);return g<3||_<3?(f-=1.2,p*=.45):Math.abs(h)<1.6&&d<9&&(f+=.9,p*=1.25,m+=.3),[f,m,p]})}function Hl(){let e=Al(11,28,28,3),t=Al(12,5,5,3),n=Al(13,5,5,4),r=Ml(jl(),(r,i)=>{let a=1-Math.abs(2*e(r,i)-1),o=Math.abs(2*t(r,i)-1),s=o<.05?1-o/.05:0,c=n(r,i);return[a*1.3-s*.8,(c-.5)*.7+s*.2,(.78+c*.42)*(.9+.12*a)*(1-.12*s)]});Fl(r,14,30,.2,1.2,.5);for(let e=0;e<Tl;e++){for(let t=-4;t<=4;t++){let n=Dl(e,128+t),i=1-Math.abs(t)/5;r.h[n]-=1.1*i,r.a[n]*=1-.28*i}if(e%14<9)for(let t=-1;t<=1;t++){let n=Dl(e,128+t);r.h[n]+=1.6,r.a[n]=1.4,r.r[n]+=.2}}return r}function Ul(){let e=Al(21,3,2,2),t=Al(22,5,5,3),n=Al(23,6,96,2);return Ml(jl(),(r,i,a,o)=>{let s=Math.cos(Math.PI*a/2)*Math.cos(Math.PI*o/2)+Math.cos(Math.PI*(a+1)/2)*Math.cos(Math.PI*(o+1)/2),c=Math.sin(2*Math.PI*(3*r+(e(r,i)-.5)*.7)),l=Math.sin(2*Math.PI*(7*r+e(i,r)*.9)),u=c*.7+l*.3,d=t(r,i),f=n(r,i)-.5;return[s*.4+u*3.4+f*.6,.1+s*.08,(.9+d*.2)*(1+s*.07+f*.14)*(.93+.1*u)]})}function Wl(e){let t=Al(e?41:31,e?80:44,e?3:5,2),n=Al(e?42:32,e?12:7,2,3);return Ml(jl(),(r,i)=>{let a=t(r,i),o=n(r,i);return[a*(e?2.4:3.6)+o*(e?3:6),.15+(a-.5)*.3,(e?.72:.66)+a*.4+(o-.5)*(e?.4:.6)]})}function Gl(){let e=Al(35,64,22,2),t=Al(36,5,5,3),n=Ol(37),r=Array.from({length:64},()=>n());return Ml(jl(),(n,i,a,o)=>{let s=Math.floor(o/20),c=o-s*20,l=a+(Math.floor(r[s*5&63]*16)+s%2*8)&255,u=l>>4,d=(l&15)-7.5,f=r[s*16+u&63],p=e(n,i),m=t(n,i),h=20+f*12,g=c+(1-f)*5,_=Math.min(1,g/h),v=r[s*16+u+31&63],y=(6.5+v*4)*(.1+.9*_**.5),b=d-(v-.5)*7*(1-_),x,S;return Math.abs(b)<y?(x=1.6*(1-_)+(1-(b/y)**2)*.9+p*1.5,S=(.74+.4*(1-_))*(.9+f*.2)):(x=.2+p*1.1,S=.62),[x,.1+(p-.5)*.3,S*(.9+m*.2+(p-.5)*.3)]})}function Kl(e){let t=Al(51,56,3,3),n=Al(52,2,3,2),r=Ol(53),i=Array.from({length:4},()=>.84+r()*.3),a=Ml(jl(),(r,a,o)=>{let s=t(r,a),c=Math.sin(2*Math.PI*(r*9+n(r,a)*2.2)),l=o&63,u=s*1.6+c*.3,d=(.8+s*.34+c*.07)*(e?i[o>>6]:1);return e&&(l<2||l>61)&&(u-=2.4,d*=.45),[u,(s-.5)*.5,d]});return Fl(a,54,26,.2,1.25,.8),a}function ql(){let e=Al(61,70,70,2),t=Al(62,5,5,3);return Ml(jl(),(n,r)=>[e(n,r)*.7,(t(n,r)-.5)*.5,.94+t(n,r)*.12])}function Jl(){let e=Al(81,5,5,3),t=Al(82,6,6,4),n=Al(83,40,40,2);return Ml(jl(),(r,i)=>{let a=Math.abs(2*e(r,i)-1),o=a<.035?1-a/.035:0,s=Math.max(0,n(r,i)-.66)*3;return[t(r,i)*2-o*2-s,.1+s*.4,(.84+t(r,i)*.3)*(1-.5*o)*(1-.3*s)]})}function Yl(){let e=jl(),t=new Float32Array(Tl*Tl),n=new Float32Array(Tl*Tl),r=Ol(7),i=Al(8,4,4,4),a=Al(9,30,30,2);for(let t=0;t<Tl*Tl;t++){let r=(t&El)/Tl,o=(t>>8)/Tl,s=i(r,o);n[t]=Math.max(0,Math.min(1,(s-.36)/.3))*.85,e.h[t]=a(r,o)*1.5}for(let t=0;t<9;t++){let t=12+r()*20,i=4+r()*4;Nl(r()*Tl,r()*Tl,t,(r,a)=>{let o=1-a/t;e.h[r]-=i*o*o*(3-2*o),n[r]=Math.min(1,n[r]+.5*o)})}for(let i=0;i<16;i++){let i=r()*Tl,a=r()*Tl,o=r()*6.283,s=30+r()*110,c=1.2+r()*1.6,l=Math.ceil(s);for(let r=0;r<=l;r++)Nl(i+Math.cos(o)*r,a+Math.sin(o)*r,c+2,(i,a)=>{let o=Math.sin(Math.PI*r/l);a<c?(e.h[i]=Math.min(e.h[i],-3.5*o*(1-a/c)),t[i]=Math.max(t[i],o)):n[i]=Math.max(n[i],.5*o*(1-(a-c)/2))})}let o=Ol(10);for(let n=0;n<150;n++){let n=o()*Tl,r=o()*Tl,i=o()*6.283,a=6+o()*40;Pl(n,r,n+Math.cos(i)*a,r+Math.sin(i)*a,n=>{t[n]=Math.max(t[n],.65),e.h[n]-=.8})}return Il(e.h,t,n)}var Xl={plate:{make:()=>Ll(Rl(!0,1)),tile:2.1,bump:.75,rough:.34,tone:.9},steel:{make:()=>Ll(Rl(!1,4)),tile:2.6,bump:.6,rough:.3,tone:.8},enamel:{make:()=>Ll(Rl(!1,4)),tile:2.6,bump:.4,rough:.2,tone:.45},rough:{make:()=>Ll(zl()),tile:3,bump:.9,rough:.5,tone:.9},mail:{make:()=>Ll(Bl()),tile:5.6,bump:1.1,rough:.6,tone:1},scale:{make:()=>Ll(Vl()),tile:4.4,bump:1.1,rough:.5,tone:1},leather:{make:()=>Ll(Hl()),tile:3.3,bump:.9,rough:.5,tone:1},cloth:{make:()=>Ll(Ul()),tile:3.1,bump:.8,rough:.5,tone:1},fur:{make:()=>Ll(Wl(!1)),tile:3.4,bump:1.1,rough:.5,tone:1},pelt:{make:()=>Ll(Gl()),tile:3.2,bump:1.1,rough:.5,tone:1},hair:{make:()=>Ll(Wl(!0)),tile:4.6,bump:1,rough:.5,tone:1},wood:{make:()=>Ll(Kl(!0)),tile:2.6,bump:.9,rough:.5,tone:1},paint:{make:()=>Ll(Kl(!0)),tile:2.6,bump:.8,rough:.4,tone:.55},skin:{make:()=>Ll(ql()),tile:4,bump:.5,rough:.5,tone:1},bone:{make:()=>Ll(Jl()),tile:3.6,bump:.8,rough:.5,tone:1}},Zl=new Map;function Ql(e){let t=e===`enamel`?`steel`:e===`paint`?`wood`:e,n=Zl.get(t);return n||(n=Xl[e].make(),Zl.set(t,n)),n}var $l=null,eu=null;function tu(){return $l||($l=new He(new Uint8Array([128,128,128,128]),1,1,$e),$l.needsUpdate=!0),$l}var nu={uRim:{value:new _n(0,0,0,0)},uDamage:{value:null},uSkyTo:{value:new _n(1,1,1,0)}},ru=new Set,iu=null,au=1;function ou(e,t,n,r=null){let i=!!e!=!!iu;if(iu=e,au=t,!r)nu.uSkyTo.value.set(1,1,1,0);else{let e=new s(r.colour),t=.2126*e.r+.7152*e.g+.0722*e.b;nu.uSkyTo.value.set(e.r/t,e.g/t,e.b/t,r.amount)}nu.uRim.value.set(n.r,n.g,n.b,1);for(let n of ru)n.envMap=e,n.envMapIntensity=t*n.shine,i&&(n.needsUpdate=!0)}var su=`varying vec3 vGp; varying vec3 vGn; varying mat3 vGm;
#ifdef USE_GAO
attribute float _ao; varying float vAo;
#endif
#if defined( USE_SWAY ) || defined( USE_FLARE )
attribute float _sway; uniform vec4 uSway;
#endif
#ifdef USE_FADE
attribute float _fade; varying float vFade;
#endif
`,cu=`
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
`,lu=`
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
`,uu=`uniform sampler2D uGrain; uniform sampler2D uDamage; uniform vec4 uGrainP; uniform float uWear; uniform float uNick; uniform vec4 uRim; uniform vec4 uSkyTo;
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
`,du=`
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
`,fu=`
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
`,pu=`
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
`,mu=`
roughnessFactor = clamp( roughnessFactor + gRough, 0.05, 1.0 );
`,hu=`
normal = normalize( normal + vGm * gSlope );
`,gu=`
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
`,_u=`
{
  float rim = 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) );
  rim = rim * rim * rim * ( 0.45 + 0.55 * saturate( normal.y * 0.7 + 0.5 ) );
  #ifdef USE_GAO
  rim *= vAo;
  #endif
  outgoingLight += uRim.rgb * rim * ( 0.3 + 0.7 * diffuseColor.rgb );
}
`,vu=class extends te{u={uGrain:{value:tu()},uGrainP:{value:new _n(1,0,0,0)},uWear:{value:0},uNick:{value:0}};shine=1;grain=`none`;constructor(e){super(e),eu||=Yl(),nu.uDamage.value=eu,this.envMap=iu,this.envMapIntensity=au,wl&1&&(this.defines={...this.defines,NO_WEAR:``}),wl&4&&(this.defines={...this.defines,NO_GRAIN:``}),ru.add(this),this.addEventListener(`dispose`,()=>ru.delete(this))}setGrain(e,t=1){if(this.grain=e,e===`none`)return this.u.uGrain.value=tu(),this.u.uGrainP.value.set(1,0,0,0),this;let n=Xl[e];return this.u.uGrain.value=Ql(e),this.u.uGrainP.value.set(n.tile,n.bump*t,n.rough*t,n.tone*t),this}set wear(e){this.u.uWear.value=e}get wear(){return this.u.uWear.value}set nick(e){this.u.uNick.value=e}get nick(){return this.u.uNick.value}useAo(e){return e&&(this.defines={...this.defines,USE_GAO:``}),this}asFade(e){return this.u.uFadeTo=e,this.defines={...this.defines,USE_FADE:``},this}asTorso(){return this.defines={...this.defines,USE_TORSO:``},this}asSway(e,t){return this.u.uSway=t,this.defines={...this.defines,[e===`back`?`USE_SWAY`:`USE_FLARE`]:``},this}setShine(e){return this.shine=e,this.envMapIntensity=au*e,this}onBeforeCompile(e){Object.assign(e.uniforms,this.u,nu);let t=(e,t,n,r=!1)=>(e.includes(t)||console.warn(`surface: shader mark missing`,t),e.replace(t,r?n+t:t+n)),n=e.vertexShader,r=e.fragmentShader;n=t(n,`#include <common>`,`
`+su),n=t(n,`#include <defaultnormal_vertex>`,lu),this.u.uSway&&(n=t(n,`#include <begin_vertex>`,cu)),r=t(r,`#include <common>`,`
`+uu),r=t(r,`#include <color_fragment>`,du+pu+fu),r=t(r,`#include <roughnessmap_fragment>`,mu),r=t(r,`#include <normal_fragment_maps>`,hu),r=t(r,`#include <lights_fragment_end>`,gu),r=t(r,`#include <opaque_fragment>`,_u,!0),e.vertexShader=n,e.fragmentShader=r}customProgramCacheKey(){return`arena-surface-2`}copy(e){super.copy(e);let t=e;return t.u&&this.u&&(this.u.uGrain.value=t.u.uGrain.value,this.u.uGrainP.value.copy(t.u.uGrainP.value),this.u.uWear.value=t.u.uWear.value,this.u.uNick.value=t.u.uNick.value,t.u.uSway?this.u.uSway=t.u.uSway:delete this.u.uSway,this.shine=t.shine,this.grain=t.grain,this.defines={...this.defines,...t.defines}),this}};function yu(e,t){let n=new At;n.add(new k(new Qe(10,32,16),new tn({side:1,uniforms:{uZ:{value:t.zenith},uH:{value:t.horizon},uG:{value:t.ground},uS:{value:t.sun},uD:{value:t.sunDir.clone().normalize()}},vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`uniform vec3 uZ, uH, uG, uS, uD; varying vec3 vD;
void main() {
  vec3 d = normalize( vD );
  vec3 sky = mix( uH * 1.5, uZ, pow( clamp( d.y, 0.0, 1.0 ), 0.42 ) );
  // the arena wall: a darker band between the sky and the floor, the line a polished helmet shows
  vec3 low = mix( uG * 0.2, uG * 0.6, smoothstep( -0.08, -0.6, d.y ) );
  vec3 c = mix( low, sky, smoothstep( 0.1, 0.16, d.y ) );
  float sd = max( dot( d, uD ), 0.0 );
  c += uS * ( pow( sd, 16.0 ) * 1.1 + pow( sd, 300.0 ) * 22.0 ) * step( 0.0, d.y + 0.2 );
  gl_FragColor = vec4( c, 1.0 );
}`})));let r=new Gn(e),i=r.fromScene(n,0,.1,100).texture;return r.dispose(),i}var bu=null;function xu(){if(!bu){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.min(1,Math.hypot(n-31.5,t-31.5)/31.5),i=(1-r)*(1-r)*(3-2*(1-r));e.set([0,0,0,Math.round(255*i*i)],(t*64+n)*4)}bu=new He(e,64,64,$e),bu.magFilter=bu.minFilter=kt,bu.needsUpdate=!0}let e=new k(new xt(1,1).rotateX(-Math.PI/2),new ke({map:bu,color:1708556,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return e.renderOrder=1,e.visible=!(wl&8),e}var Su={"title.a":`SLAVE\xA0TO`,"title.b":`CHAMPION`,you:`YOU`,vs:`vs`,rival:`RIVAL`,back:`‹ Back`,level:`Level {n}`,"level.short":`LV {n}`,xp:`{a} / {b} XP`,"xp.max":`Highest level`,"school.train":`Training ground`,"school.smith":`Smith`,"school.barracks":`Barracks`,"school.gate":`Arena gate`,"school.train.sub":`Attributes and skills`,"school.smith.sub":`Armour, weapons, shields`,"school.barracks.sub":`Your fighter`,"school.gate.sub":`The ladder`,"school.points":`{n} to spend`,"school.next":`Next: {name}`,"school.purse":`Purse`,"school.fight":`FIGHT`,"school.settings":`Settings`,"carried.title":`YOUR FIGHTER CAME ALONG`,"carried.text":`Fighters now grow: levels, attributes and feats. For the fights you have already fought, yours starts at level {level}.`,"carried.points":`{attr} are waiting at the training ground.`,"n.attr.one":`1 attribute point`,"n.attr":`{n} attribute points`,"n.skill.one":`1 skill point`,"n.skill":`{n} skill points`,"carried.kept":`Your gold, your gear and your place on the ladder are untouched.`,"carried.go":`TO THE TRAINING GROUND`,"carried.later":`Later`,"train.title":`TRAINING GROUND`,"train.title.short":`TRAINING`,"train.attrs":`Attributes`,"train.skills":`Feats`,"train.weapon":`Weapon`,"mastery.title":`Weapon mastery`,"mastery.rule":`Every blow you land in the arena teaches the weapon in your hand.`,"mastery.tier":`Tier {n} of 5`,"mastery.none":`Not learned yet`,"mastery.blows":`{a} blows landed, next tier at {b}`,"mastery.blows.max":`{a} blows landed, mastered`,"mastery.left":`{a} / {b} blows`,"mastery.t1":`Signature move: {name} · +{n}% damage`,"mastery.t2":`Heavy blows and the signature move cost {n}% less stamina`,"mastery.t3":`+{n}% damage again`,"mastery.t4":`A mark of honour on the weapon: a gilded band and a red tassel`,"mastery.t5":`Title: {title}`,"stat.mastery":`Mastery`,"sig.known":`SIGNATURE MOVE KNOWN`,"sig.locked":`Signature move opens at tier {n}`,"sig.how":`Press E, or hold the attack while stepping forward ({n} stamina).`,"sig.how.t":`Tap the weapon button over ATTACK ({n} stamina).`,"say.mastery":`{name}: TIER {n}`,"sig.kilic.name":`Twin Cut`,"sig.kilic.what":`Up from the knee and down again from over the shoulder: two cuts before the rival has drawn breath.`,"sig.pala.name":`The Reaper`,"sig.pala.what":`Two wide cuts, one from each side, walking into the rival.`,"sig.nacak.name":`Hook and Hew`,"sig.nacak.what":`The beard of the axe drags at his guard, the next blow falls from behind the shoulder.`,"sig.hancer.name":`Three Stings`,"sig.hancer.what":`The right point, the left point, then both together: three quick wounds in one breath.`,"sig.topuz.name":`Bell Ringer`,"sig.topuz.what":`Two heavy blows on the same spot, the second from higher up.`,"sig.mizrak.name":`Long Lunge`,"sig.mizrak.what":`The whole length of the spear with a deep step behind it, from further away than any other blow.`,"sig.balta.name":`Falling Axes`,"sig.balta.what":`Both axes from the side, then both from above.`,"sig.yaba.name":`The Pin`,"sig.yaba.what":`A thrust that takes the legs from under the rival: if it lands, he goes down.`,"sig.agirkilic.name":`The Mill`,"sig.agirkilic.what":`Once round with the blade held out, and the same turn carried into a blow from above.`,"sig.teber.name":`Reaping Hook`,"sig.teber.what":`A sweep with the hook of the halberd that takes the rival off his feet.`,"sig.cekic.name":`Earthshaker`,"sig.cekic.what":`The hammer comes down and whoever stands near, on any side, is thrown to the ground.`,"title.kilic":`Swordmaster`,"title.pala":`Sabre Dancer`,"title.nacak":`Axe Hand`,"title.hancer":`Twin Fang`,"title.topuz":`Bonebreaker`,"title.mizrak":`Long Arm`,"title.balta":`Storm of Axes`,"title.yaba":`Fisher of Men`,"title.agirkilic":`Great Blade`,"title.teber":`Halberdier`,"title.cekic":`Hammerlord`,"train.attr.points":`Attribute points`,"train.skill.points":`Skill points`,"train.attr.rule":`One point for every level.`,"train.skill.rule":`One point for every second level.`,"train.add":`Add a point to {name}`,"train.reset":`TAKE ALL BACK`,"train.reset.sure":`REALLY? {gold}`,"train.reset.note":`Every attribute point comes back to be spent again.`,"train.learn":`LEARN`,"train.known":`LEARNED`,"train.need.prev":`Learn {name} first`,"train.need.level":`Needs level {n}`,"train.need.points":`No skill point left`,"feat.rule":`Four tiers. In each, choose one of three; change it here whenever you like.`,"feat.rule.short":`choose 1 of 3 in each`,"feat.tier.on":`always on`,"feat.tier.3":`press · crowd ½`,"feat.tier.4":`press · crowd full`,"feat.tier.lock":`LV {n} · locked`,"feat.tag.on":`ALWAYS ON`,"feat.tag.press":`PRESS`,"feat.tag.3":`CROWD ½ · {s} S`,"feat.tag.4":`CROWD FULL · ONCE`,"feat.how.on":`Works by itself, from the first moment of every fight.`,"feat.how.3":`or the feat button · ready when the crowd bar is half full · once every {s} s`,"feat.how.4":`or the feat button · ready when the crowd bar is full · once a fight`,"feat.how.3t":`The round feat button · ready when the crowd bar is half full · once every {s} s`,"feat.how.4t":`The round feat button · ready when the crowd bar is full · once a fight`,"feat.before":`BEFORE`,"feat.after":`AFTER`,"feat.try":`TRY IT`,"feat.chosen":`CHOSEN ✓`,"feat.choose":`CHOOSE`,"feat.locked":`LEVEL {n}`,"feat.live":`LIVE PREVIEW`,"feat.trying":`TRYING IT`,"feat.ready":`{name} ready`,"feat.ready.k":`press R`,"feat.ready.t":`tap the gold button`,"feat.btn.ready":`{t} · ready`,"feat.btn.wait":`{t} · crowd`,"feat.btn.used":`IV · used`,"skill.fourth.name":`Fourth Cut`,"skill.fourth.sub":`a 4th, harder cut`,"skill.fourth.what":`Three quick cuts are not the end of it: keep tapping and a fourth, heavier cut follows.`,"skill.stance.name":`Iron Stance`,"skill.stance.sub":`blocks cost nothing`,"skill.stance.what":`A blow caught on your shield costs no stamina and does not wear the shield: gold sparks fly off it instead.`,"skill.roll.name":`Long Roll`,"skill.roll.sub":`dodge far, cheap`,"skill.roll.what":`Your dodge carries {a}% further and costs {b} stamina instead of 25, with a trail of dust behind it.`,"skill.wind.name":`Second Wind`,"skill.wind.sub":`rise once from death`,"skill.wind.what":`Once a fight, the blow that would finish you only throws you down: you rise in a gold flash with {a}% of your health.`,"skill.firm.name":`Unshakeable`,"skill.firm.sub":`never stopped`,"skill.firm.what":`A light blow no longer stops your attack: it shakes off you in a gold shiver and your own blow goes on.`,"skill.blood.name":`Bloodlust`,"skill.blood.sub":`each hit harder`,"skill.blood.what":`Every blow landed in a row hits {a}% harder, up to {b}%, and your weapon glows redder with each. Being hit cools it.`,"skill.split.name":`Shield Split`,"skill.split.sub":`knocks him flat`,"skill.split.what":`He hides behind his shield. Press it: your shield smashes his guard and he lands flat on his back for {a} seconds.`,"skill.cry.name":`War Cry`,"skill.cry.sub":`faster, he reels`,"skill.cry.what":`Press it: you roar, he reels for {c} second, and for {b} seconds every move of yours is {a}% quicker.`,"skill.dare.name":`Challenge`,"skill.dare.sub":`crowd +{a}%`,"skill.dare.what":`Press it: you call him on before the stands. The crowd bar jumps {a}%, and he rushes in blind: any raised guard turns his first blow.`,"skill.quake.name":`Earthshaker`,"skill.quake.sub":`all near fall`,"skill.quake.what":`Press it: your weapon comes down on the ground and everyone near you is thrown off his feet, both rivals in a fight against two.`,"skill.wall.name":`Iron Wall`,"skill.wall.sub":`{a} s of parries`,"skill.wall.what":`Press it: for {a} seconds every blow that reaches you is turned aside by itself, your shield glowing gold.`,"skill.verdict.name":`Crowd's Verdict`,"skill.verdict.sub":`he kneels: finish`,"skill.verdict.what":`His health under {a}%? Press it: the crowd gives its verdict, he kneels and the fight is yours, with the crowd's gold ×{b}.`,"show.without":`Without it`,"show.with":`With it`,"show.stance":`Stamina lost: 0`,"show.plainblock":`Stamina lost`,"show.down":`Down for {a} s`,"show.quake":`All near go down`,"show.cry":`+{a}% speed`,"show.wall":`Turned aside`,"show.verdict":`He kneels`,"show.blood":`+{n}% damage`,"show.dare":`Crowd +{a}%`,"branch.attack":`Attack`,"branch.defence":`Defence`,"branch.show":`Show`,"attr.str.name":`Strength`,"attr.agi.name":`Agility`,"attr.sta.name":`Endurance`,"attr.def.name":`Defence`,"attr.show.name":`Showmanship`,"attr.str.per":`Each point: damage +2%, and +2% more to a raised shield.`,"attr.agi.per":`Each point: strikes and recovery 1% quicker, dodge 1.5% longer.`,"attr.sta.per":`Each point: stamina +4, it returns 2% faster, health +1.5%.`,"attr.def.per":`Each point: parry window +2%, the shield takes 2% less from a blocked blow.`,"attr.show.per":`Each point: gold from a fight +1.5%.`,"attr.str.now":`Damage +{a}% · to a raised shield +{b}%`,"attr.agi.now":`Strikes {a}% quicker · dodge +{b}%`,"attr.sta.now":`Stamina {a} · returns +{b}% · health +{c}%`,"attr.def.now":`Parry window +{a}% · blocked blows −{b}%`,"attr.show.now":`Gold from a fight +{a}%`,"show.momentum":`+{n}% damage`,"show.broken":`Armour broken!`,"show.rage":`+{a}% speed`,"show.window":`Parry moment +{a}%`,"show.steady":`Stamina lost: 0`,"show.ground":`+{a}% on the fallen`,"show.wind.blow":`The blow that ends it…`,"show.wind":`Up again: {a}% health`,"show.roar":`+{a} stamina`,"show.purse":`Swift victory ×2`,"show.daunt":`He hesitates…`,"barracks.title":`BARRACKS`,"barracks.record":`Record`,"barracks.won":`Fights won`,"barracks.lost":`Fights lost`,"barracks.beaten":`Rivals beaten`,"barracks.season":`Season`,"barracks.earned":`Gold earned`,"barracks.attrs":`Attributes`,"barracks.skills":`Feats`,"barracks.noskills":`None yet. The first tier of feats opens at level 3.`,"barracks.wears":`Wears`,"barracks.tab.quarters":`Quarters`,"barracks.tab.fighter":`Fighter`,"barracks.tab.trophies":`Trophies`,"quarters.furnish":`Furnish this room`,"quarters.furnish.locked":`What it can hold`,"quarters.next":`Next room: earned, not bought`,"quarters.top":`The best room of the school is yours.`,"room.cell":`Slave cell`,"room.ward":`Shared ward`,"room.own":`A room of your own`,"room.champ":`Champion's chamber`,"room.cell.short":`Slave cell`,"room.ward.short":`Shared ward`,"room.own.short":`Own room`,"room.champ.short":`Champion's`,"room.yours":`Your quarters`,"room.moved":`You have moved in`,"room.left":`Left behind`,"room.locked":`Not earned yet`,"room.new":`New quarters!`,"room.cell.earned":`Where every slave starts`,"room.ward.earned":`Earned: Palm of the Fair`,"room.own.earned":`Earned: a season won`,"room.champ.earned":`Earned: two seasons won`,"room.cell.how":`Where every slave starts`,"room.ward.how":`Win the Village fair pit's crown`,"room.own.how":`Win a season: beat the Golden Champion`,"room.champ.how":`Win a second season`,"room.cell.say":`Straw, a chain and a barred window.`,"room.ward.say":`A roof shared with the men who fight.`,"room.own.say":`A door that shuts, and a window.`,"room.champ.say":`The room the whole school looks up at.`,"room.cell.none":`Nothing is sold for a cell. Win the Village fair pit and leave it.`,"furn.bunk":`Bunk`,"furn.table":`Common table`,"furn.rack":`Weapon rack`,"furn.stand":`Armour stand`,"furn.bed":`Champion's bed`,"furn.wall":`Trophy wall`,"furn.bunk.does":`Health +{hp}%`,"furn.table.does":`Stamina +{sta}`,"furn.rack.does":`Carry a second weapon`,"furn.stand.does":`Repairs {n}% cheaper`,"furn.bed.does":`Health +{hp}%, stamina +{sta} in all`,"furn.wall.does":`The crowd starts {n}% yours`,"furn.bunk.say":`A straw sack off the floor.`,"furn.table.say":`Meat twice a week.`,"furn.rack.say":`Pick it at the arena gate.`,"furn.stand.say":`Armour kept oiled is quicker to mend.`,"furn.bed.say":`In place of the bunk and the table.`,"furn.wall.say":`They know your name before you walk in.`,"furn.yours":`YOURS`,"furn.soon":`SOON`,"furn.room":`Earn the room first`,"furn.over":`The champion's bed does more`,"gate.title":`ARENA GATE`,"road.title":`THE ROAD TO THE TOP`,"road.title.short":`THE ROAD`,"road.start":`The cells`,"school.road":`The road to the top: where you stand`,chapter:`Chapter {n}`,"chapter.sand-pit":`The Pit`,"chapter.village-pit":`The Fair`,"chapter.amphitheatre":`The Great Arena`,"chapter.champion":`Chapter champion`,"style.brawler":`Brawler`,"style.trickster":`Trickster`,"style.ranger":`Ranger`,"style.berserker":`Berserker`,"style.wall":`Wall`,"style.skirmisher":`Skirmisher`,"style.crusher":`Crusher`,"style.giant":`Giant`,"style.duellist":`Duellist`,"style.champion":`Champion`,"card.weapon":`Weapon`,"card.style":`Style`,"card.arena":`Arena`,"card.rumour":`They say: {style}`,"card.beaten":`BEATEN`,"card.ahead":`Beat the men before him first.`,"card.close":`Close`,rank:`Rank`,"rank.slave":`Slave`,"rank.novice":`Novice`,"rank.fighter":`Fighter`,"rank.favourite":`Favourite`,"rank.champion":`Champion`,"rank.next":`Next: {name}, at {n} rivals beaten`,"rank.top":`The highest rank there is`,"rank.new":`NEW RANK`,"rite.done":`CHAPTER {n} COMPLETE`,"rite.rank":`You rise to`,"rite.rank.same":`You remain`,"rite.arena":`NEW ARENA`,"rite.ahead":`{chapter}: {n} rivals wait there. Its champion: {name}.`,"rite.season.title":`SEASON {n} BEGINS`,"rite.season":`Season {n} is yours. The same men come again, tougher, for richer purses.`,"rite.end.title":`CHAMPION OF THE ARENAS`,"rite.end":`Four seasons, four Golden Champions: the slave is the champion. The arenas stay open: fight on for gold and glory.`,"rite.on":`ONWARD`,"res.rite":`THE CEREMONY`,"rite.say.slave":``,"rite.say.novice":`The first blood is yours.`,"rite.say.fighter":`The pit is behind you. From now on you fight before a paying crowd.`,"rite.say.favourite":`The crowd shouts your name. The great arena knows it now.`,"rite.say.champion":`A slave no more. No one stands above you.`,"gate.season":`Season {n}`,"gate.champion":`The champion`,"gate.rival":`Rival {n} of {of}`,"gate.rematch":`Rematch`,"gate.pip":`Rival {n}: {name}`,"gate.purse":`Purse`,"gate.purse.rematch":`Rematch purse`,"gate.bonuses":`+ bonuses for armour kept, health left, parries, a swift win`,"gate.fight":`FIGHT`,"gate.fight.rematch":`REMATCH`,"side.name":`{name} with the {weapon}`,"side.short":`Side fight`,"side.kind":`Side fight`,"side.stop":`Side fight: {name}`,"side.fight":`SIDE FIGHT`,"side.again":`FIGHT AGAIN`,"side.road":`THE ROAD`,"side.won":`Won here`,"side.won.n":`×{n}`,"side.won.none":`Not yet`,"side.note":`Off the road and easier than its fights: a small purse and some experience. Counts for the chapter gate.`,"side.note.again":`Fight it as often as you like: every win pays a little less.`,"side.ahead":`Opens when the road comes to {name}.`,"pay.side":`Side purse`,"res.sub.side":`Side fight won: {name}`,"res.sub.side.lost":`Side fight lost: {name}`,"gate.wins":`Chapter gate: {have} of {need} wins`,"gate.open":`The gate is open.`,"gate.shut":`Chapter gate · {have} of {need} wins`,"gate.shut.do":`Win a side fight of this chapter first.`,"gate.rule":`He fights only those who beat the {n} before him and won {m} side fight here.`,"gate.locked":`GATE SHUT`,"shop.title":`SMITH`,"shop.sets":`Armour`,"shop.weapons":`Weapons`,"shop.shields":`Shields`,"shop.tier":`Tier {n}`,"shop.pair":`One in each hand`,"shop.two":`Two hands`,"shop.one":`One hand`,"shop.shield":`Shield {n}`,"wall.on":`ON YOU`,"wall.on.n":`ON YOU {n}/4`,"wall.yours":`YOURS`,"wall.soon":`SOON`,"wall.next":`NEXT STEP`,"wall.save":`SAVE FOR`,"wall.with":`WITH IT ON`,"wall.now":`ON YOU NOW`,"wall.buy":`BUY {part}`,"wall.wear":`WEAR {part}`,"wall.all":`ALL {n}`,"wall.short":`{n} short`,"wall.worn":`{n}/4 worn`,"wall.class":`With this on you fight as {to}, not {from}.`,"wall.next.none":`You wear the best there is.`,"wall.next.wear":`yours: put it on`,"wall.next.short":`{n} short`,"wall.reach":`reaches {n} parts on the {road} shelf`,"wall.reach.one":`reaches 1 part on the {road} shelf`,"wall.reach.none":`reaches nothing on the {road} shelf yet`,"zone.at":`AT THE SMITH`,"zone.cheap":`cheapest first`,"zone.sets":`SETS`,"zone.sets.note":`all four parts of one set on you: its set feature`,"zone.yours.n":`{n}/4 yours`,"zone.set":`{set} set`,"zone.back":`Back to the parts`,"bare.helmet":`Bare head`,"bare.chest":`Bare chest`,"bare.pauldrons":`Bare shoulders`,"bare.legs":`Bare legs`,"bare.note":`Nothing worn here`,"class.light":`Light`,"class.medium":`Medium`,"class.heavy":`Heavy`,"class.note.light":` Light armour: stamina comes back {a}% faster and a dodge carries {b}% further, but each part takes {c}% less.`,"class.note.medium":` Medium armour: nothing added, nothing taken.`,"class.note.heavy":` Heavy armour: each part takes {c}% more, but stamina comes back {a}% slower and a dodge carries {b}% less far.`,"job.helmet":`broken guard: reeling −{n}%`,"job.pauldrons":`parry window +{n}%`,"job.legs":`knocked down: up {n}% sooner`,"job.chest":`takes the most blows`,"feat.title":`Set feature`,"feat.none":`None: wear all four parts of one set`,"feat.barbar":`Pit Fury`,"feat.barbar.text":`+{n}% damage for every piece of your armour broken off.`,"feat.deri":`Light Feet`,"feat.deri.text":`The first attack within {secs} s of a dodge does +{n}% damage.`,"feat.gladyator":`Crowd's Darling`,"feat.gladyator.text":`The crowd warms to you {n}% faster.`,"feat.kuzeyli":`Berserker`,"feat.kuzeyli.text":`Under {under}% health your blows do +{n}% damage.`,"feat.zincir":`Close Weave`,"feat.zincir.text":`Blocked blows take {n}% less off your shield.`,"feat.lamel":`Second Breath`,"feat.lamel.text":`Once a fight: when stamina falls under {under}, {n} of it comes back at once.`,"feat.hacli":`Vow`,"feat.hacli.text":`Once a fight: under {under}% health, {n}% of your health comes back.`,"feat.plaka":`Juggernaut`,"feat.plaka.text":`Heavy blows and signature moves cost {n}% less stamina.`,"feat.kara":`Shieldbreaker`,"feat.kara.text":`Your blows take {n}% more off a shield.`,"feat.altin":`Champion's Poise`,"feat.altin.text":`+{n} stamina.`,"barracks.armour":`Armour`,"barracks.class":`Weight`,"barracks.regen":`Stamina comes back`,"barracks.dodge":`Dodge carries`,"barracks.same":`as it is`,"shop.worn":`WORN`,"shop.owned":`OWNED`,"shop.wear":`WEAR`,"shop.buy":`BUY`,"shop.short":`SHORT`,"shop.trying":`trying on`,"shop.info":`What it does`,"slot.helmet":`Helmet`,"slot.chest":`Chest`,"slot.pauldrons":`Shoulders`,"slot.legs":`Legs`,"piece.name":`{set}: {part}`,"shop.set.wear":`WEAR SET`,"forge.label":`Forge`,"forge.do":`FORGE +{n}`,"forge.max":`FINEST WORK`,"forge.note.weapon":` Each step of the smith's work: +{n}% damage.`,"forge.note.shield":` Each step of the smith's work: +{n}% shield.`,"forge.each":`+{n}% a step`,"stat.armour":`Armour`,"stat.speed":`Speed`,"stat.weight":`Weight`,"stat.shield":`Shield`,"stat.damage":`Damage`,"stat.reach":`Reach`,"unit.kg":`{n} kg`,"unit.m":`{n} m`,"unit.cm":`{n} cm`,"shop.note.shield":`The shield takes the first blows, and blocked ones cost it little.`,"shop.note.noshield":`Not carried with the {name}: that takes both hands.`,"shop.blade":`The blade alone`,"shop.note.blade":`Without a shield the blade is the guard: hold it to the side the blow comes from and it holds, turn it there just as the blow lands and it is turned aside; the wrong side and the blow gets through. {n}% quicker on the feet.`,"shop.note.pair":`One in each hand`,"shop.note.two":`Both hands`,"shop.note.one":`One hand, with a shield`,"shop.note.fast":`: no shield, but +{n}% on your feet.`,"shop.note.wreck":` Wrecks a raised shield.`,"shop.note.weak":` Weak against a raised shield.`,"shop.note.swing":` Every swing costs {n} stamina.`,"set.title":`SETTINGS`,"set.sound":`Sound`,"set.on":`ON`,"set.off":`OFF`,"set.volume":`Volume`,"set.shake":`Camera shake`,"set.cue":`Sign of the coming blow`,"set.fps":`Show FPS`,"set.tips":`First-fight tips`,"set.tips.again":`SHOW AGAIN`,"set.lang":`Language`,"set.lang.auto":`Automatic`,"set.finisher":`Finisher slow-motion`,"fin.title":`Finisher!`,"fin.sub":`{name} falls`,"set.record":`{w} won · {l} lost`,"set.erase":`ERASE PROGRESS`,"set.erase.sure":`REALLY ERASE?`,"key.move":`Move`,"key.strike":`Strike`,"key.block":`Block`,"key.bash":`Shield blow`,"key.dodge":`Dodge`,"key.look":`Look`,"key.lock":`Lock on / off`,"key.pause":`Pause`,"key.move.m":`W A S D`,"key.strike.m":`Click (+ direction; hold: heavy blow)`,"key.block.m":`Hold right click + W A D S (or push the mouse) toward his blow`,"key.bash.m":`Block + click`,"key.dodge.m":`Space`,"key.lock.m":`F`,"key.pause.m":`Esc`,"key.move.t":`Left thumb`,"key.strike.t":`Attack (hold: heavy blow)`,"key.block.t":`Hold BLOCK, slide toward his blow`,"key.dodge.t":`Dodge`,"key.look.t":`Drag on the right`,"res.champion":`CHAMPION!`,"res.victory":`VICTORY`,"res.defeated":`DEFEATED`,"res.sub.champion":`Season {n} is yours. A new season begins: the same ten, tougher, for richer purses.`,"res.sub.won":`{name} yields`,"res.sub.fell":`{name} is down`,"res.sub.fell.n":`{name} is down · {n} of {of} beaten`,"res.sub.won.n":`{name} yields · {n} of {of} beaten`,"res.sub.lost":`{name} stands. Tougher armour saves your health.`,"res.winnings":`Winnings`,"res.consolation":`Consolation`,"res.purse":`Your purse`,"res.afford.set":`You can afford the {name} armour.`,"res.afford":`You can afford the {name}.`,"res.next":`NEXT RIVAL`,"res.again":`TRY AGAIN`,"res.school":`SCHOOL`,"res.train":`TRAIN`,"res.smith":`SMITH`,"res.xp":`+{n} XP`,"res.levelup":`LEVEL UP!`,"res.worked":`FEATS AT WORK`,"res.worked.n":`× {n}`,"res.gain.attr":`+{n} attribute point`,"res.gain.attrs":`+{n} attribute points`,"res.gain.tier":`New feat tier!`,"pay.purse":`Purse`,"pay.rematch":`Rematch purse`,"pay.champion":`Champion's purse`,"pay.crown":`Crown purse`,"pay.kept":`Armour kept ×{n}`,"pay.crowd":`The crowd liked it ({n}%)`,"pay.health":`Health left {n}%`,"pay.parries":`Parries ×{n}`,"pay.swift":`Swift victory`,"pay.title":`Champion of the arena`,"pay.show":`For a good show`,"pay.broken":`Armour broken ×{n}`,"pay.showmanship":`Showmanship +{n}%`,"lock.crown":`Win a village crown`,"lock.great":`Enter the Great Amphitheatre`,"lock.season":`Win a season`,"lock.short.crown":`Village crown`,"lock.short.great":`Great arena`,"lock.short.season":`Win a season`,"fight.leave":`Leave the fight`,"hud.round":`ROUND {n}`,"hud.click":`CLICK TO FIGHT`,"hud.tap":`TAP TO FIGHT`,"hud.paused.click":`PAUSED · CLICK TO FIGHT`,"hud.paused.tap":`PAUSED · TAP TO FIGHT`,"hud.hint":`WASD move · Click attack (+ direction) · Hold: heavy · Right click + W/A/D/S (or push the mouse): block that side · Block + click: shield · Space dodge · E signature · R feat`,"say.fight":`FIGHT!`,"say.victory":`VICTORY`,"say.defeated":`DEFEATED`,"say.bash":`SHIELD BASH`,"say.knockdown":`KNOCKDOWN`,"say.knocked":`KNOCKED DOWN`,"say.parry":`PARRY!`,"say.parried":`PARRIED!`,"say.guardbreak":`GUARD BREAK`,"say.rage":`RAGE!`,"say.wind":`SECOND WIND`,"say.disarm":`DISARMED HIM!`,"say.disarmed":`YOUR WEAPON!`,"say.winded":`OUT OF BREATH`,"say.surge":`LAST EFFORT!`,"say.surge.rival":`HE RALLIES`,"say.ovation":`THE CROWD ROARS!`,"say.scar.leg":`HIS LEG IS HURT`,"say.scar.arm":`HIS ARM IS HURT`,"say.scar.body":`HE IS WINDED FOR GOOD`,"say.scar.head":`A BLOW TO THE HEAD`,"say.scarred.leg":`YOUR LEG IS HURT`,"say.scarred.arm":`YOUR ARM IS HURT`,"say.scarred.body":`YOUR RIBS ARE HURT`,"say.scarred.head":`YOUR HEAD RINGS`,"wound.leg":`LEG`,"wound.arm":`ARM`,"wound.body":`RIBS`,"wound.head":`HEAD`,"hud.crowd":`CROWD`,"touch.target":`TARGET`,"hud.duo":`TWO RIVALS`,"hud.hint.duo":` · Q other rival`,"say.flank":`LOOK OUT`,"say.behind":`BEHIND YOU`,"say.onedown":`ONE DOWN`,"gate.duo":`Two rivals at once`,"pay.duo":`Purse for two`,"touch.attack":`ATTACK`,"touch.block":`BLOCK`,"touch.dodge":`DODGE`,"tip.skip":`Skip`,"tip.count":`{n} / {of} · T skips`,"tip.new":`NEW SKILL: {name}`,"tip.move":`MOVE`,"tip.move.m":`Walk with W A S D. You always face your rival.`,"tip.move.t":`Walk with your left thumb. You always face your rival.`,"tip.strike":`STRIKE`,"tip.strike.m":`Click to cut. Click again for a series of three.`,"tip.strike.t":`Tap ATTACK to cut. Tap again for a series of three.`,"tip.heavy":`HEAVY BLOW`,"tip.heavy.m":`Hold the click, then let go: slower, hits hard, breaks a raised shield.`,"tip.heavy.t":`Hold ATTACK: slower, hits hard, breaks a raised shield.`,"tip.block":`BLOCK`,"tip.block.m":`He attacks now. Hold the right mouse button to raise your shield.`,"tip.block.t":`He attacks now. Hold BLOCK to raise your shield.`,"tip.parry":`PARRY`,"tip.parry.m":`Hold the right mouse button and press to the side his blow comes from (W, A, D; S for a thrust), or push the mouse that way, just as his blade flashes: he reels, and your next blow is free.`,"tip.parry.t":`Hold BLOCK and slide your finger to the side his blow comes from just as his blade flashes: he reels, and your next blow is free.`,"tip.dodge":`DODGE`,"tip.dodge.m":`Space leaps out of the way (it costs stamina, the yellow bar).`,"tip.dodge.t":`DODGE leaps out of the way (it costs stamina, the yellow bar).`,"tip.win":`NOW WIN`,"tip.win.m":`Armour soaks up most of a blow. Break it off, then empty his health: the red bar.`,"tip.win.t":`Armour soaks up most of a blow. Break it off, then empty his health: the red bar.`,"armour.barbar":`Pit Fighter`,"armour.deri":`Leather`,"armour.gladyator":`Gladiator`,"armour.kuzeyli":`Northman`,"armour.zincir":`Chain`,"armour.lamel":`Lamellar`,"armour.hacli":`Crusader`,"armour.plaka":`Plate`,"armour.kara":`Black Knight`,"armour.altin":`Golden Champion`,"weapon.kilic":`Arming sword`,"weapon.pala":`Sabre`,"weapon.nacak":`Hand axe`,"weapon.hancer":`Twin daggers`,"weapon.topuz":`Mace`,"weapon.mizrak":`Spear`,"weapon.balta":`Twin axes`,"weapon.yaba":`Trident`,"weapon.agirkilic":`Great sword`,"weapon.teber":`Halberd`,"weapon.cekic":`War hammer`,"shield.pasli":`Rusty round shield`,"shield.kucuk":`Buckler`,"shield.skutum":`Scutum`,"shield.yuvarlak":`Round shield`,"shield.tahta":`Plank shield`,"shield.ucurtma":`Kite shield`,"shield.hasir":`Wicker shield`,"shield.utu":`Heater shield`,"shield.kule":`Tower shield`,"shield.dikenli":`Spiked shield`,"shield.gunes":`Sun shield`,"shield.yok":`No shield`,"rival.barbar":`Pit Fighter`,"rival.deri":`Poacher`,"rival.gladyator":`Gladiator`,"rival.kuzeyli":`Northman`,"rival.zincir":`Sergeant`,"rival.lamel":`Steppe Rider`,"rival.hacli":`Crusader`,"rival.plaka":`Iron Knight`,"rival.kara":`Black Knight`,"rival.altin":`Golden Champion`,"arena.sand-pit":`Sand pit`,"arena.village-pit":`Village fair pit`,"arena.amphitheatre":`Great amphitheatre`,"arena.amphitheatre.short":`Amphitheatre`,"arena.school":`The school`,"say.shake.off":`CAMERA SHAKE OFF`,"say.shake.on":`CAMERA SHAKE ON`,"say.cue.off":`BLOW SIGN OFF`,"say.cue.on":`BLOW SIGN ON`,"say.parry.n":`PARRY ×{n}`,"say.open":`WIDE OPEN!`,"say.answer":`BIG COUNTER!`,"tip.aim":`PARRY`,"tip.aim.m":`A sign shows where his blow comes from. Hold the right mouse button and press that way (W, A, D; S for a thrust) just before it lands: he reels, and your next blow is free.`,"tip.aim.t":`A sign shows where his blow comes from. Hold BLOCK and slide your finger that way just before it lands: he reels, and your next blow is free.`,"armour.hurda":`Scrap Iron`,"armour.agci":`Net Fighter`,"armour.bozkir":`Steppe Rider`,"armour.parali":`Sellsword`,"armour.aslan":`Lionskin`,"armour.kole":`Rags`,"rival.hurda":`Tinker`,"rival.agci":`Net Fighter`,"rival.bozkir":`Horse Archer`,"rival.parali":`Sellsword`,"rival.aslan":`Lion Hunter`,"rival.kole":`Slave`,"rival.s1b":`Cutpurse`,"rival.s3b":`Duellist`,"rival.f1b":`Raider`,"rival.f3b":`Watchman`,"rival.a2b":`Lancer`,"rival.a4b":`Hammer Knight`,"feat.hurda":`Scrapper`,"feat.hurda.text":`+{n}% damage to a rival lying on the ground.`,"feat.agci":`Tightening Net`,"feat.agci.text":`Every blow landed in a row adds +{n}% damage to the next (up to {under} blows).`,"feat.bozkir":`Rider's Charge`,"feat.bozkir.text":`The cut made out of a run does +{n}% damage.`,"feat.parali":`Paid in Full`,"feat.parali.text":`Every fight pays {n}% more gold.`,"feat.aslan":`Lion's Roar`,"feat.aslan.text":`Breaking a piece of the rival's armour gives {n} stamina back.`,"pay.paid":`Paid in full +{n}%`,"say.bind":`LOCKED! HAMMER ATTACK`,"say.bind.won":`THROWN BACK! HE IS OPEN`,"say.bind.down":`THROWN DOWN!`,"say.bind.lost":`HE THROWS YOU BACK`,"say.bind.fell":`HE THROWS YOU DOWN`,"say.shun":`HE SLIPS AWAY`,"rule.missio":`Fill the crowd. If you fall, they may spare you.`,"rule.mud":`The mud spreads. Fight on hard ground.`,"rule.sword":`No sword. Reach it. He will cut you off.`,"rule.mitte":`MITTE!`,"rule.mitte.sub":`The crowd spares you. Fight again.`,"say.mud":`MUD! YOU ARE SLOW`,"say.sun":`THE SUN IS IN YOUR EYES`,"say.stakes":`INTO THE STAKES!`,"say.stakes.you":`YOU HIT THE STAKES`,"say.wall":`INTO THE WALL!`,"say.wall.you":`YOU HIT THE WALL`,"say.burn":`INTO THE FIRE!`,"say.burn.you":`YOU ARE BURNING`,"hud.hint.touch":`Left thumb: move · ATTACK: tap to cut, hold for a heavy blow · BLOCK and slide: block that side · DODGE: leap away`,"card.new":`NEW MOVE`,"card.kick":`THE KICK`,"card.kick.m":`Two cuts caught on his shield, and the third click is a kick that knocks it open.`,"card.kick.t":`Two cuts caught on his shield, and the third tap is a kick that knocks it open.`,"card.branch":`CHOP AND SWEEP`,"card.branch.m":`Click, then HOLD the second click: a chop from above. Click, click, HOLD: a sweep all the way round.`,"card.branch.t":`Tap, then HOLD ATTACK: a chop from above. Tap, tap, HOLD: a sweep all the way round.`,"card.ram":`THE SHOULDER`,"card.ram.m":`W + click while his shield is up: your shoulder breaks his guard and drives him back. Drive him into the stakes.`,"card.ram.t":`Forward + ATTACK while his shield is up: your shoulder breaks his guard and drives him back. Drive him into the stakes.`,"card.bind":`WEAPONS LOCKED`,"card.bind.m":`When your blow and his meet, the blades lock. Hammer the click to throw him back.`,"card.bind.t":`When your blow and his meet, the blades lock. Hammer ATTACK to throw him back.`,"card.gkick":`KICK FROM THE GROUND`,"card.gkick.m":`Knocked down with him standing over you? Click: a kick that throws him off.`,"card.gkick.t":`Knocked down with him standing over you? Tap ATTACK: a kick that throws him off.`,"say.kick":`KICK! GUARD OPEN`,"say.kick.open":`KICK!`,"say.ram":`SHOULDER! GUARD BROKEN`,"say.ram.open":`SHOULDER!`,"say.stumble":`MISSED!`,"say.cut":`CUT SHORT!`,"say.spare":`HONOUR! THE CROWD ROARS`,"tip.kick":`OPEN HIS GUARD`,"tip.kick.m":`His shield is up. Click three times: after two cuts on the shield the third is a kick that knocks it open.`,"tip.kick.t":`His shield is up. Tap ATTACK three times: after two cuts on the shield the third is a kick that knocks it open.`,"kit.notch.1":`Battle-nicked`,"kit.notch.2":`Veteran`,"kit.wins":`{n} fights won in it`,"kit.dented":`Dented`,"kit.dented.text":`Takes {n}% less until it is mended.`,"kit.repair":`Repair`,"kit.repair.all":`Repair all worn`,"kit.paint.tunic":`Tunic`,"kit.paint.plume":`Crest and plume`,"kit.paint.arms":`Arms of the shield`,"kit.paint.own":`As it comes`,"trophy.laurel":`Laurel Helm`,"trophy.laurel.job":`The crowd warms to you {n}% faster.`,"trophy.jade":`Jade Heart`,"trophy.jade.job":`Stamina comes back {n}% faster.`,"trophy.sun":`Mantle of the Sun`,"trophy.sun.job":`+{n} stamina.`,"care.btn":`Care`,"care.title":`ARMOUR CARE`,"care.repair":`Repair`,"care.paint":`Paint`,"care.trophies":`Trophies`,"care.dents":`{n} dented parts: each takes {p}% less until repaired.`,"care.dents.one":`1 dented part: it takes {p}% less until repaired.`,"care.armour":`Armour {a} of {b}`,"care.worn":`worn`,"care.kept":`not worn`,"care.sound":`Nothing is dented. Your armour is sound.`,"care.rule":`A helmet, chest or shoulders broken off or beaten below a third in a fight comes out dented.`,"care.paint.note":`Paint is free. It shows on your fighter at once.`,"care.paint.noshield":`Your weapon leaves no hand for a shield: the arms show when you carry one.`,"care.trophies.n":`Armour trophies won: {n}`,"care.trophy.on":`At work`,"care.trophy.off":`Wear {part} to use it.`,"care.trophy.away":`Put away: it looks and works as the bought part.`,"care.trophy.wear":`Wear it`,"care.trophy.plain":`Put away`,"care.yard":`{n} parts dented: repair`,"care.yard.one":`Armour dented: repair`,"care.barracks":`Armour trophies {n}`,"news.title":`YOUR ARMOUR`,"news.dent":`Your {part} got dented: repair it at the smith.`,"news.notch.1":`New notches: your {set} armour is battle-nicked.`,"news.notch.2":`Your {set} armour is a veteran's now.`,"show.finisher":`The last cut +{a}%`,"show.shieldwork":`The shield takes {a}% less`,"show.applause":`Favour +{a}%`,"show.darling":`The crowd's purse +{a}%`,"barracks.trophies":`Trophies`,"barracks.titles":`Titles`,"barracks.notitles":`None yet. Beat the champion of a chapter and they will have a name for you.`,"cup.next":`{a} of {b}`,"cup.top":`All three won`,"cup.pit":`Cup of the Pit`,"cup.fair":`Palm of the Fair`,"cup.arena":`The Golden Champion's cup`,"cup.seasons":`Seasons won`,"cup.sides":`Side fights`,"cup.wins":`Fights won`,"cup.gold":`Gold earned`,"cup.sets":`Whole armours`,"cup.master":`Weapons mastered`,"title.of.champion":`Champion of the Arena`,"title.of.fair":`Champion of the Fair`,"title.of.pit":`Champion of the Pit`,"title.of.roads":`Man of the Back Roads`,"title.of.veteran":`Veteran of the Sand`,"title.of.collector":`Keeper of Armours`,"title.of.rich":`The Golden Purse`,"title.of.blade":`Master of Arms`,"chip.long":`Long reach`,"chip.close":`Close in`,"chip.quick":`Quick`,"chip.slow":`Slow`,"chip.heavy":`Heavy blows`,"chip.wreck":`Breaks shields`,"chip.weak":`Weak on shields`,"chip.cross":`Crossed guard`,"style.reach":`Keep away`,"style.reach.what":`Blows at the very tip hit harder and throw him back; up close the spear is weak. Stay at its length.`,"style.bleed":`Bleed`,"style.bleed.what":`Every sting opens a cut that bleeds through his armour. Stay on him: with no new cut the wounds close.`,"style.crush":`Crush the guard`,"style.crush.what":`Every blow on his guard wears it down until it gives way. A mace turns blows aside badly.`,"style.riposte":`Parry and answer`,"style.riposte.what":`Easier to parry, and the quick answer after a parry cuts much deeper.`,"perk.reach.2":`The tip reaches closer in`,"perk.reach.3":`The tip hits harder`,"perk.bleed.2":`Up to 7 bleeding cuts`,"perk.bleed.3":`A sting on a bleeding man gives breath back`,"perk.crush.2":`His guard wears down faster`,"perk.crush.3":`A broken guard leaves him open longer`,"perk.riposte.2":`An even longer moment to parry`,"perk.riposte.3":`Every parry gives breath back`,"trait.daze":`Stuns`,"trait.wide":`Too wide to parry`,"trait.hook":`Hooks the guard`,"trait.quick":`Fastest`,"trait.through":`Hurts through the guard`,"trait.push":`Throws him back`,"trait.down":`Knocks down`,"trait.round":`Hits all round`,"say.hook":`GUARD HOOKED!`,"say.hooked":`YOUR GUARD IS HOOKED`,"say.daze":`STUNNED!`,"say.dazed":`YOU ARE STUNNED`,"say.crushed":`GUARD CRUSHED!`,"say.bleed":`HE BLEEDS`,"wcard.sig":`Signature`,"wcard.sig.locked":`Signature move: land {n} blows`,"wcard.good":`Good against him`,"wcard.bad":`Hard against him`,"touch.sig":`SKILL`,"arenas.title":`THE ARENAS`,"arenas.village":`THE VILLAGE SIDE`,"arenas.village.sub":`open to every fighter: grow here first`,"arenas.great":`THE GREAT ARENA`,"arenas.great.sub":`a level and an entry fee, paid once`,"arenas.season":`Season {n} of {m}: the same men, tougher, for richer purses`,"arenas.season.free":`Season {n}: free play. You are the champion of the arenas`,"arenas.rung":`Rung {n}`,"arenas.two":`Two at once`,"arenas.champion":`Arena champion`,"arenas.locked":`LOCKED`,"arenas.needs":`needs both:`,"arenas.inside":`Inside: {n} rivals`,"arenas.open":`OPEN THE GATE`,"arenas.gate":`THE GATE`,"arenas.crown":`Crown won`,"arenas.half":`Rematches pay half`,"arenas.next":`Next:`,"arenas.again":`Rematch:`,"arenas.beaten":`{n} of {of} beaten`,"arenas.paid":`Fee paid`,"arenas.enter":`ENTER`,"arenas.rematch":`REMATCH`,"diff.easy":`EASY`,"diff.medium":`MEDIUM`,"diff.hard":`HARD`,"hazard.mud":`mud`,"hazard.stakes":`stakes`,"hazard.braziers":`braziers`,"hazard.sun":`low sun`,"door.title":`THE GATE`,"door.level":`Level {n}`,"door.you":`You are LV {n}`,"door.fee":`Entry fee`,"door.fee.short":`Fee`,"door.have":`You have {n}`,"door.have.left":`You have {n} · {m} left after paying`,"door.have.short":`You have {n} · {m} short`,"door.still":`Still needed:`,"door.levels":`{n} levels`,"door.levels.one":`1 level`,"door.gold":`{n} gold`,"door.ready":`Both are yours: the gate can open`,"door.inside":`WHO WAITS INSIDE`,"door.purses":`purses {n}`,"door.yours":`THE GATE IS YOURS TO OPEN`,"door.shut":`THE GATE IS SHUT`,"door.asks":`The gatekeeper of a great arena asks two things of a fighter from the village pits.`,"door.note.ok":`Paid once. The arena stays open for good, and its fights can be fought in any order with the others.`,"door.note.level":`Win in the village pits to grow: {n} more levels. The fee is paid once, and the arena stays open for good.`,"door.note.gold":`Paid once, the arena stays open for good. Earn the missing {n} gold in the village: the {name} pays {m}, rematches pay half.`,"door.pay":`PAY`,"door.pay.enter":`& ENTER`,"door.later":`NOT NOW`,"door.back":`BACK TO THE VILLAGE`,"champ.title":`THE CHAMPION'S GATE`,"champ.rule":`The Golden Champion fights only a fighter who wears the great arena's crown and a crown of the village.`,"champ.open":`Two crowns are yours: the Golden Champion waits.`,"champ.crowns":`{n} of 3 crowns`,"champ.fight":`FIGHT`,"champ.shut":`GATE SHUT`,"crite.crown":`THE CROWN OF THE {name}`,"crite.final":`THE GOLDEN CHAMPION HAS FALLEN`,"crite.next":`WHAT NOW`,"crite.door":`Its gate asks level {n} and {m} gold, paid once.`,"crite.great":`Win its crown: with a village crown it opens the champion's gate.`,"crite.village":`One crown of the village more opens the champion's gate.`,"crite.gate":`THE CHAMPION'S GATE IS OPEN`,"crite.gate.say":`The Golden Champion waits for you.`,"intro.dream":`One day, you will stand here.`,"intro.but":`But first…`,"intro.where":`Thracia · AD 107`,"intro.bought":`Bought for thirty coins.`,"intro.sister":`His village burned. His sister sold.`,"intro.lanista":`“Fight, slave. Or die in the mud.”`,"intro.lanista.who":`— Orbilius, the lanista`,"intro.win":`Win, and Rome will know your name.`,"intro.title":`Slave to Champion`,"intro.first":`Your first fight`,"intro.skip":`SKIP`,"set.film":`Opening film`,"set.film.play":`WATCH`,"hint.close":`CLOSE IN`,"hint.strike":`CLICK: STRIKE`,"hint.strike.t":`TAP: STRIKE`,"hint.block":`HOLD: BLOCK`,"hint.block.t":`HOLD: BLOCK`,"hint.heavy":`HOLD: HEAVY BLOW`,"hint.heavy.t":`HOLD: HEAVY BLOW`,"hint.kick":`3RD CLICK: KICK`,"hint.kick.t":`3RD TAP: KICK`,"hint.aim":`BLOCK TOWARD HIS BLOW`,"hint.aim.t":`SLIDE TOWARD HIS BLOW`,"hint.dodge":`DODGE`,"hint.dodge.t":`DODGE`,"hint.armour":`BREAK HIS ARMOUR`,"ri.weak":`Weak spot`,"ri.weak.noshield":`No shield`,"ri.weak.slow":`Slow with the {w}`,"ri.weak.brittle":`Armour cracks fast`,"ri.weak.heavy":`Heavy on his feet`,"ri.weak.short":`Short reach`,"ri.weak.long":`Get inside his reach`,"ri.weak.light":`Light blows`,"ri.weak.none":`Few weak spots`,"ri.champion":`{arena} champion`,"ri.ranked":`Emperor’s Games · {rank}`,"ri.with":`and {name}, {epithet}`,"ri.skip":`CLICK TO FIGHT`,"ri.skip.t":`TAP TO FIGHT`,"set.rintro":`Rival intros`},Cu=[{id:`en`,name:`English`},{id:`tr`,name:`Türkçe`},{id:`es`,name:`Español`},{id:`pt`,name:`Português`},{id:`ru`,name:`Русский`},{id:`de`,name:`Deutsch`},{id:`fr`,name:`Français`},{id:`it`,name:`Italiano`},{id:`pl`,name:`Polski`},{id:`id`,name:`Bahasa Indonesia`},{id:`vi`,name:`Tiếng Việt`},{id:`th`,name:`ไทย`},{id:`hi`,name:`हिन्दी`},{id:`ar`,name:`العربية`},{id:`zh`,name:`简体中文`},{id:`zh-TW`,name:`繁體中文`},{id:`ja`,name:`日本語`},{id:`ko`,name:`한국어`}],wu=new Set([`ar`]),Tu={en:Su},Eu=e=>Cu.some(t=>t.id===e),Du=()=>Cu.map(e=>e.id).filter(e=>Tu[e]),Ou={be:`ru`,kk:`ru`,uk:`ru`,uz:`ru`,ms:`id`,in:`id`};function ku(e){if(typeof e!=`string`||!e)return null;let t=e.trim().replace(/_/g,`-`).toLowerCase();if(/^zh\b/.test(t))return/-hans\b/.test(t)?`zh`:/-(hant|tw|hk|mo)\b/.test(t)?`zh-TW`:`zh`;if(/^yue\b/.test(t))return`zh-TW`;let n=t.split(`-`)[0],r=Ou[n]??n;return Eu(r)&&r!==`zh-TW`?r:null}function Au(){try{return ku(new URLSearchParams(location.search).get(`lang`))}catch{return null}}function ju(){try{for(let e of navigator.languages?.length?navigator.languages:[navigator.language]){let t=ku(e);if(t)return t}}catch{}return null}function Mu(e,t=null){let n=ku(t),r=ju();return Au()??ku(e)??(n===`zh`&&r===`zh-TW`?r:n)??r??`en`}var Nu=`en`,Pu=Su,Fu=()=>Nu;function Iu(e){Nu=Tu[e]?e:`en`,Pu=Tu[Nu]??Su;try{document.documentElement.lang=Nu,document.documentElement.classList.toggle(`rtl`,wu.has(Nu))}catch{}}function Lu(e,t){let n=Pu[e]??Su[e]??e;return t?n.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):e):n}var Ru=(e,t)=>Lu(e,t);function zu(e){let t=new Map,n=new Map,r=e.clone();return Bu(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Bu(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Bu(e.children[r],t.children[r],n)}var Vu=class extends he{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ju(e)}),this.register(function(e){return new Yu(e)}),this.register(function(e){return new id(e)}),this.register(function(e){return new ad(e)}),this.register(function(e){return new od(e)}),this.register(function(e){return new Zu(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new ed(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new td(e)}),this.register(function(e){return new Xu(e)}),this.register(function(e){return new rd(e)}),this.register(function(e){return new nd(e)}),this.register(function(e){return new Gu(e)}),this.register(function(e){return new sd(e,Wu.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new sd(e,Wu.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new cd(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=x.extractUrlBase(e);a=x.resolveURL(t,this.path)}else a=x.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new St(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===ld){try{a[Wu.KHR_BINARY_GLTF]=new fd(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Wu.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Rd(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Wu.KHR_MATERIALS_UNLIT:a[t]=new Ku;break;case Wu.KHR_DRACO_MESH_COMPRESSION:a[t]=new pd(i,this.dracoLoader);break;case Wu.KHR_TEXTURE_TRANSFORM:a[t]=new md;break;case Wu.KHR_MESH_QUANTIZATION:a[t]=new hd;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Hu(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Uu(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Wu={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Gu=class{constructor(e){this.parser=e,this.name=Wu.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,r=`light:`+e,i=t.cache.get(r);if(i)return i;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,l=new s(16777215);o.color!==void 0&&l.setRGB(o.color[0],o.color[1],o.color[2],oe);let u=o.range===void 0?0:o.range;switch(o.type){case`directional`:c=new n(l),c.target.position.set(0,0,-1),c.add(c.target);break;case`point`:c=new et(l),c.distance=u;break;case`spot`:c=new an(l),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle===void 0?0:o.spot.innerConeAngle,o.spot.outerConeAngle=o.spot.outerConeAngle===void 0?Math.PI/4:o.spot.outerConeAngle,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+o.type)}return c.position.set(0,0,0),Ad(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||`light_`+e),i=Promise.resolve(c),t.cache.add(r,i),i}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Ku=class{constructor(){this.name=Wu.KHR_MATERIALS_UNLIT}getMaterialType(){return ke}extendParams(e,t,n){let r=[];e.color=new s(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],oe),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Yt))}return Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=Wu.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=Wu.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Uu(this.parser,e,this.name)===null?null:Ut}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new I(e,e)}return Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=Wu.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Uu(this.parser,e,this.name)===null?null:Ut}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=Wu.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Uu(this.parser,e,this.name)===null?null:Ut}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=Wu.KHR_MATERIALS_SHEEN}getMaterialType(e){return Uu(this.parser,e,this.name)===null?null:Ut}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new s(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],oe)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Yt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=Wu.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Uu(this.parser,e,this.name)===null?null:Ut}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=Wu.KHR_MATERIALS_VOLUME}getMaterialType(e){return Uu(this.parser,e,this.name)===null?null:Ut}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new s().setRGB(i[0],i[1],i[2],oe),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=Wu.KHR_MATERIALS_IOR}getMaterialType(e){return Uu(this.parser,e,this.name)===null?null:Ut}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);return n===null?Promise.resolve():(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3),Promise.resolve())}},td=class{constructor(e){this.parser=e,this.name=Wu.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Uu(this.parser,e,this.name)===null?null:Ut}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new s().setRGB(i[0],i[1],i[2],oe),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Yt)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=Wu.EXT_MATERIALS_BUMP}getMaterialType(e){return Uu(this.parser,e,this.name)===null?null:Ut}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=Wu.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Uu(this.parser,e,this.name)===null?null:Ut}extendMaterialParams(e,t){let n=Uu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=Wu.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},ad=class{constructor(e){this.parser=e,this.name=Wu.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},od=class{constructor(e){this.parser=e,this.name=Wu.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},sd=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},cd=class{constructor(e){this.name=Wu.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==yd.TRIANGLES&&e.mode!==yd.TRIANGLE_STRIP&&e.mode!==yd.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new V,n=new z,a=new G,s=new z(1,1,1),c=new vt(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new bt(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new ce,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new bt(t.array,t.itemSize,t.normalized))}mt.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},ld=`glTF`,ud=12,dd={JSON:1313821514,BIN:5130562},fd=class{constructor(e){this.name=Wu.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ud),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ld)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-ud,i=new DataView(e,ud),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===dd.JSON){let r=new Uint8Array(e,ud+a,t);this.content=n.decode(r)}else if(r===dd.BIN){let n=ud+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},pd=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Wu.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=wd[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=wd[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=bd[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,oe,n)})})}},md=class{constructor(){this.name=Wu.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},hd=class{constructor(){this.name=Wu.KHR_MESH_QUANTIZATION}},gd=class extends it{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},_d=new G,vd=class extends gd{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return _d.fromArray(i).normalize().toArray(i),i}},yd={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bd={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xd={9728:Re,9729:kt,9984:ve,9985:Tt,9986:Ye,9987:a},Sd={33071:vn,33648:Ue,10497:pt},Cd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wd={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Td={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Ed={CUBICSPLINE:void 0,LINEAR:Te,STEP:pn},Dd={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Od(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new te({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function kd(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Ad(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function jd(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Md(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Nd(e){let t,n=e.extensions&&e.extensions[Wu.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Pd(n.attributes):e.indices+`:`+Pd(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Pd(e.targets[n]);return t}function Pd(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Fd(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Id(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Ld=new V,Rd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Hu,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new Ce(this.options.manager):new Mt(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new St(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return kd(i,a,r),Ad(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Wu.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(x.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Cd[r.type],t=bd[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new R(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Cd[r.type],o=bd[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new sn(f,u/s),t.cache.add(n,c)),p=new gn(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new R(f,a,d);if(r.sparse!==void 0){let t=Cd.SCALAR,n=bd[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new R(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=xd[n.magFilter]||1006,t.minFilter=xd[n.minFilter]||1008,t.wrapS=Sd[n.wrapS]||1e3,t.wrapT=Sd[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new dn(e);t.needsUpdate=!0,n(t)}),t.load(x.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Ad(e,a),e.userData.mimeType=a.mimeType||Id(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Wu.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Wu.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Wu.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Xt,xe.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _,xe.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return te}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},c=i.extensions||{},l=[];if(c[Wu.KHR_MATERIALS_UNLIT]){let e=r[Wu.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),l.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new s(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],oe),o.opacity=e[3]}n.baseColorTexture!==void 0&&l.push(t.assignTexture(o,`map`,n.baseColorTexture,Yt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),l.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let u=i.alphaMode||Dd.OPAQUE;if(u===Dd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Dd.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ke&&(l.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new I(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ke&&(l.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ke){let e=i.emissiveFactor;o.emissive=new s().setRGB(e[0],e[1],e[2],oe)}return i.emissiveTexture!==void 0&&a!==ke&&l.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Yt)),Promise.all(l).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Ad(n,i),t.associations.set(n,{materials:e}),i.extensions&&kd(r,n,i),n})}createUniqueName(e){let t=ct.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Wu.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Bd(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Nd(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Wu.KHR_DRACO_MESH_COMPRESSION]?i(o):Bd(new ce,o,t),o.mode===yd.TRIANGLE_STRIP?e=e.then(e=>cn(e,1)):o.mode===yd.TRIANGLE_FAN&&(e=e.then(e=>cn(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Od(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===yd.TRIANGLES||u.mode===yd.TRIANGLE_STRIP||u.mode===yd.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new yt(l,f):new k(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===yd.LINES)d=new pe(l,f);else if(u.mode===yd.LINE_STRIP)d=new Ee(l,f);else if(u.mode===yd.LINE_LOOP)d=new m(l,f);else if(u.mode===yd.POINTS)d=new Lt(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Md(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Ad(d,i),u.extensions&&kd(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&kd(r,c[0],i),c[0];let l=new rn;i.extensions&&kd(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new Pt(yn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Qt(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ad(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new V;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new jt(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new g(i,void 0,l);return Ad(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Ld)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new z().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Ot:t.length>1?new rn:t.length===1?t[0]:new mt,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Ad(o,i),i.extensions&&kd(n,o,i),i.matrix!==void 0){let e=new V;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new rn;n.name&&(i.name=r.createUniqueName(n.name)),Ad(i,n),n.extensions&&kd(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(zu(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof xe||e instanceof dn)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,i,a){let s=[],c=e.name?e.name:e.uuid,l=[];function u(e){e.morphTargetInfluences&&l.push(e.name?e.name:e.uuid)}Td[a.path]===Td.weights?(u(e),e.isGroup&&e.children.forEach(u)):l.push(c);let d;switch(Td[a.path]){case Td.weights:d=r;break;case Td.rotation:d=nn;break;case Td.translation:case Td.scale:d=o;break;default:switch(n.itemSize){case 1:d=r;break;default:d=o}}let f=i.interpolation===void 0?Te:Ed[i.interpolation],p=this._getArrayFromAccessor(n);for(let e=0,n=l.length;e<n;e++){let n=new d(l[e]+`.`+Td[a.path],t.array,p,f);i.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),s.push(n)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Fd(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof nn?vd:gd)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zd(e,t,n){let r=t.attributes,a=new i;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,i=e.max;if(t!==void 0&&i!==void 0){if(a.set(new z(t[0],t[1],t[2]),new z(i[0],i[1],i[2])),e.normalized){let t=Fd(bd[e.componentType]);a.min.multiplyScalar(t),a.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let o=t.targets;if(o!==void 0){let e=new z,t=new z;for(let r=0,i=o.length;r<i;r++){let i=o[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Fd(bd[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}a.expandByVector(e)}e.boundingBox=a;let s=new _t;a.getCenter(s.center),s.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=s}function Bd(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=wd[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return je.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),Ad(e,t),zd(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:jd(e,t.targets,n)})}function Vd(e,t){let n=e.index?e.toNonIndexed():e;return t&&n.computeVertexNormals(),n.setAttribute(`uv`,new R(new Float32Array(n.attributes.position.count*2),2)),n}var Hd=(e,t,n,r=10)=>Vd(new re(e,e,n-t,r).translate(0,(t+n)/2,0),!1),Ud=(e,t,n,r,i=1,a=1,o=1)=>Vd(new Qe(e,12,8).scale(i,a,o).translate(t,n,r),!1),Wd=(e,t,n)=>Vd(new u(e,t,6,12).rotateX(Math.PI/2).translate(0,n,0),!1),Gd=(e,t,n,r,i,a,o=0)=>Vd(new wt(e,t,n).translate(r,i,a).rotateY(o),!0);function Kd(e,t,n,r,i,a=[0,1,0],o=8){let s=new O(e,t,o).translate(0,t/2,0);return s.applyQuaternion(new G().setFromUnitVectors(new z(0,1,0),new z(...a).normalize())),Vd(s.translate(n,r,i),!0)}function qd(e){let t=[],n=new z,r=new z,i=new z,a=new z,o=new z,s=([e,t,n,r])=>[new z(t,e,0),new z((t+n)/2,e,r),new z(n,e,0),new z((t+n)/2,e,-r)],c=(e,o,s,c)=>{a.crossVectors(n.copy(o).sub(e),r.copy(s).sub(e));let l=a.dot(i.copy(e).add(o).add(s).multiplyScalar(1/3).sub(c))<0;for(let n of l?[e,s,o]:[e,o,s])t.push(n.x,n.y,n.z)},l=e.map(s);for(let t=0;t+1<l.length;t++){let n=l[t],r=l[t+1];o.set((e[t][1]+e[t][2]+e[t+1][1]+e[t+1][2])/4,(e[t][0]+e[t+1][0])/2,0);for(let e=0;e<4;e++){let t=(e+1)%4;c(n[e],n[t],r[t],o),c(n[e],r[t],r[e],o)}}for(let[t,n]of[[0,1],[l.length-1,l.length-2]]){let r=l[t];o.set((e[n][1]+e[n][2])/2,e[n][0],0),c(r[0],r[1],r[2],o),c(r[0],r[2],r[3],o)}let u=new ce;return u.setAttribute(`position`,new R(new Float32Array(t),3)),Vd(u,!0)}var Jd=e=>Vd(qd(e.map(([e,t,n,r])=>[e,-n,-t,r])).rotateZ(-Math.PI/2),!0),Yd={topuz:()=>({wood:[Hd(.018,-.13,.48)],iron:[Ud(.056,0,.57,0,1,1.15,1),Hd(.027,.44,.5,8),Ud(.025,0,-.135,0),...[0,1,2,3,4,5].map(e=>Gd(.05,.13,.016,.068,.57,0,e*Math.PI/3)),Kd(.02,.08,0,.63,0)],leather:[Wd(.02,.006,-.075),Wd(.02,.006,.075)]}),cekic:()=>({wood:[Hd(.021,-.5,1.02)],iron:[Gd(.2,.11,.11,.03,.99,0),Gd(.035,.15,.15,.145,.99,0),Hd(.03,.9,1.06,8),Kd(.042,.17,-.07,.99,0,[-1,-.25,0],4),Kd(.022,.12,0,1.04,0),Ud(.028,0,-.5,0),Gd(.012,.26,.05,0,.8,0)],leather:[Wd(.023,.006,-.08),Wd(.023,.006,.08),Wd(.023,.006,.28),Wd(.023,.006,.44)]}),agirkilic:()=>({blade:[qd([[.1,-.05,.05,.011],[1.05,-.044,.044,.01],[1.2,-.03,.03,.007],[1.32,-.004,.004,.002]])],iron:[Gd(.016,.62,.024,0,.45,0)],gold:[Gd(.38,.032,.036,0,.085,0),Ud(.026,-.19,.085,0),Ud(.026,.19,.085,0),Ud(.036,0,-.335,0),Wd(.021,.007,-.1)],dark:[Hd(.02,-.31,.07)]}),hancer:()=>({blade:[qd([[.07,-.032,.032,.008],[.33,-.026,.026,.007],[.46,-.003,.003,.002]])],gold:[Gd(.12,.02,.028,0,.062,0),Ud(.022,0,-.084,0)],dark:[Hd(.017,-.072,.055)]}),yaba:()=>({wood:[Hd(.019,-.72,1.12)],iron:[Hd(.027,1.05,1.17,8),Gd(.26,.034,.032,0,1.18,0),Kd(.026,.09,0,-.72,0,[0,-1,0])],blade:[qd([[1.18,-.016,.016,.012],[1.44,-.02,.02,.011],[1.48,-.04,.04,.01],[1.6,-.003,.003,.002]]),...[-.112,.112].map(e=>qd([[1.18,e-.013,e+.013,.011],[1.36,e-.016,e+.016,.01],[1.39,e-.034,e+.034,.009],[1.49,e-.003,e+.003,.002]]))],leather:[Wd(.021,.006,-.09),Wd(.021,.006,.09),Wd(.021,.006,.26),Wd(.021,.006,.42)]}),teber:()=>({wood:[Hd(.02,-.75,1.28)],blade:[Jd([[.012,1.06,1.24,.016],[.08,1.03,1.27,.013],[.16,.97,1.34,.008],[.21,.94,1.37,.0015]]),qd([[1.27,-.022,.022,.013],[1.35,-.032,.032,.012],[1.62,-.003,.003,.002]])],iron:[Hd(.028,1,1.29,8),Jd([[-.19,1.085,1.1,.002],[-.11,1.12,1.17,.008],[-.012,1.11,1.2,.012]]),Kd(.026,.09,0,-.75,0,[0,-1,0]),Gd(.012,.3,.052,0,.86,0)],leather:[Wd(.022,.006,-.09),Wd(.022,.006,.09),Wd(.022,.006,.3),Wd(.022,.006,.46)]})};function Xd(e){let t=[];for(let[n,r]of Object.entries(Yd))for(let[i,a]of Object.entries(r())){let r=d(a);r.setAttribute(`_ao`,new R(new Float32Array(r.attributes.position.count).fill(1),1)),t.push({attach:`sword`,kind:i,tag:n,geo:r,mat:i}),e.includes(n)&&t.push({attach:`offhand`,kind:i,tag:n,geo:r,mat:i})}return t}var Zd={on:new URLSearchParams(location.search).get(`sallanma`)!==`0`},Qd={back:.2,side:.07,up:.08,flare:.07},$d=55,ef=80,tf=7,nf=new z(0,.02,.2),rf=.45;function af(){return{back:{value:new _n},skirt:{value:new _n},p:new z,v:new z,init:!1,t:0,phase:Math.random()*6.28,s:[0,0,0],sv:[0,0,0],hips:new z,yaw:0,skirtOn:!1,ph:0,most:0,inward:0,bad:!1}}var of=new G,sf=new G,cf=new z,lf=new z,uf=new z,df=new z,ff=new z,pf=new z;function mf(e,t){let n=e.sway;if(!n||!Zd.on||!n.init)return;e.cuirass.getWorldQuaternion(of);let r=Math.random()<.5?-1:1;n.v.addScaledVector(uf.set(r*.7,.5,1.1).applyQuaternion(of),t*1.4),n.sv[0]+=r*t*.5,n.sv[2]+=t*.9}function hf(e,t,n=!1){let r=e.sway;if(!r||!Zd.on||t<=0)return;if(t=Math.min(t,.1),r.t+=t,gf(e,r,t),n){r.back.value.set(0,0,0,0),r.init=!1;return}e.cuirass.updateWorldMatrix(!0,!1),e.cuirass.getWorldQuaternion(of),sf.copy(of).invert(),df.set(0,-1,0).applyQuaternion(sf),lf.copy(nf).addScaledVector(df.add(ff.set(0,1,0)),rf),lf.x+=.012*Math.sin(r.t*1.3+r.phase),lf.z+=.008*(1+Math.sin(r.t*.9+r.phase*2)),e.cuirass.localToWorld(cf.copy(lf)),(!r.init||r.p.distanceToSquared(cf)>1)&&(r.p.copy(cf),r.v.set(0,0,0),r.init=!0);let i=Math.ceil(t/(1/120)),a=t/i;for(let e=0;e<i;e++)uf.copy(cf).sub(r.p).multiplyScalar($d).addScaledVector(r.v,-3.2),r.v.addScaledVector(uf,a),r.p.addScaledVector(r.v,a);e.cuirass.localToWorld(ff.copy(nf)),uf.copy(r.p).sub(ff).applyQuaternion(sf),Number.isFinite(uf.x+uf.y+uf.z)||(r.bad=!0,uf.set(0,0,0),r.v.set(0,0,0)),r.inward=Math.max(r.inward,-uf.z);let o=pf.copy(uf);if(uf.z=Math.min(Qd.back,Math.max(0,uf.z)),uf.x=Math.max(-Qd.side,Math.min(Qd.side,uf.x)),uf.y=Math.max(-.03,Math.min(Qd.up,uf.y)),uf.z!==o.z||uf.x!==o.x||uf.y!==o.y){let e=df.copy(r.v).applyQuaternion(sf);uf.z!==o.z&&(e.z=0),uf.x!==o.x&&(e.x*=.3),uf.y!==o.y&&(e.y=0),r.v.copy(e.applyQuaternion(of)),r.p.copy(ff).add(df.copy(uf).applyQuaternion(of))}let s=(uf.z*uf.z+uf.x*uf.x)/(2*rf);r.ph+=t*(1.5+25*Math.min(1,r.v.length())),r.back.value.set(uf.x,Math.min(Qd.up,uf.y+s),uf.z+.5*Math.abs(uf.x),r.ph%6283.185),r.most=Math.max(r.most,Math.hypot(r.back.value.x,r.back.value.y,r.back.value.z))}function gf(e,t,n){e.hips.updateWorldMatrix(!0,!1),e.hips.getWorldPosition(cf),(!t.skirtOn||t.hips.distanceToSquared(cf)>1)&&(t.hips.copy(cf),t.yaw=_f(e),t.skirtOn=!0);let r=_f(e),i=r-t.yaw;i=Math.atan2(Math.sin(i),Math.cos(i)),uf.copy(cf).sub(t.hips).divideScalar(n),t.hips.copy(cf),t.yaw=r,e.hips.getWorldQuaternion(of),uf.applyQuaternion(of.invert());let a=Math.hypot(uf.x,uf.z),o=[-uf.x*.02,-uf.z*.02,Math.min(.03,Math.abs(i/n)*.006+a*.004)];for(let e=0;e<3;e++){let r=(Math.max(-.06,Math.min(.06,o[e]))-t.s[e])*ef-t.sv[e]*tf;t.sv[e]+=r*n,t.s[e]+=t.sv[e]*n,Number.isFinite(t.s[e])||(t.bad=!0,t.s[e]=0,t.sv[e]=0)}let s=Math.hypot(t.s[0],t.s[1]),c=s>Qd.flare?Qd.flare/s:1;t.skirt.value.set(t.s[0]*c,t.s[1]*c,Math.max(0,Math.min(Qd.flare*.6,t.s[2])),0)}function _f(e){return e.hips.getWorldQuaternion(of),ff.set(0,0,-1).applyQuaternion(of),Math.atan2(ff.x,-ff.z)}var vf=35*Math.PI/180,yf=8*Math.PI/180,bf=W.hipY+W.waist,xf=bf+W.neck+.125,Sf=.9,Cf=null,wf=[],Tf=!1,Ef=new Map,Df={x:.108,y:-.03,z:-.162,yaw:-.421},Of=e=>new V().makeRotationY(e*Df.yaw).setPosition(e*Df.x,bf+Df.y,Df.z);function kf(){let e=(e,t,n,r=0)=>new V().makeRotationZ(r).setPosition(e,t,n),t=new V;Ef.set(`hips`,e(0,W.hipY,0)).set(`chest`,e(0,bf,0)).set(`cuirass`,e(0,bf,0)),Ef.set(`rimL`,Of(-1)).set(`rimR`,Of(1)),Ef.set(`head`,e(0,xf,0)).set(`helmet`,e(0,xf,0));for(let[n,r]of[[-1,`L`],[1,`R`]]){let i=n*W.shoulderX,a=bf+W.shoulderY,o=n*Math.sin(vf),s=-Math.cos(vf);Ef.set(`upper`+r,e(i,a,0,n*vf)).set(`fore`+r,e(i+o*W.upper,a+s*W.upper,0,n*vf)),Ef.set(`pauldron`+r,e(n*(W.shoulderX+.012),a+.03,0));let c=n*W.hipX,l=W.hipY-W.hipDrop,u=n*Math.sin(yf),d=-Math.cos(yf),f=W.thigh+W.shin;Ef.set(`thigh`+r,e(c,l,0,n*yf)).set(`shin`+r,e(c+u*W.thigh,l+d*W.thigh,0,n*yf)),Ef.set(`foot`+r,e(c+u*f,l+d*f-W.ankleUp,-W.ankleBack)),Ef.set(`hand`+r,t)}Ef.set(`sword`,t).set(`offhand`,t).set(`shield`,t).set(`body`,t)}var Af=new URLSearchParams(location.search).get(`govde`),jf=Af===`v3`,Mf=Af===`v2`||jf,Nf=jf?`v3`:`v2b`,Pf=null,Ff=null,If=Number(new URLSearchParams(location.search).get(`dolgu`)??.42),Lf=e=>`./`+e+({"feats/blood-a.jpg":`c3beac0473`,"feats/blood-b.jpg":`35424c0c0b`,"feats/cry-a.jpg":`2ed018de6b`,"feats/cry-b.jpg":`e9d4a39a43`,"feats/dare-a.jpg":`429c94fa29`,"feats/dare-b.jpg":`f7f81005aa`,"feats/firm-a.jpg":`f400b32da9`,"feats/firm-b.jpg":`c89b7cda45`,"feats/fourth-a.jpg":`73308b8931`,"feats/fourth-b.jpg":`2b51ac1b4a`,"feats/quake-a.jpg":`8a8e32aeb3`,"feats/quake-b.jpg":`06f318a462`,"feats/roll-a.jpg":`47e8273d6d`,"feats/roll-b.jpg":`f3e0f997be`,"feats/split-a.jpg":`c50d06fbc8`,"feats/split-b.jpg":`400d1d501f`,"feats/stance-a.jpg":`aef018f95e`,"feats/stance-b.jpg":`9f69e1d368`,"feats/verdict-a.jpg":`b543052254`,"feats/verdict-b.jpg":`d80053505f`,"feats/wall-a.jpg":`1739f6c3a5`,"feats/wall-b.jpg":`33d5071b51`,"feats/wind-a.jpg":`071ea4ff1c`,"feats/wind-b.jpg":`0dadeb92cd`,"models/fighter-v2-rakip.webp":`577d66b266`,"models/fighter-v2.glb":`594f56dc37`,"models/fighter-v3-rakip.png":`0cfbe0c226`,"models/fighter-v3.glb":`960b3cdf98`,"models/fighter.glb":`219f4274b2`,"sfx/bank.m4a":`01a2a703be`,"sfx/bank.ogg":`95015ea907`,"sfx/kalabalik.m4a":`f1cf95dd81`,"sfx/kalabalik.ogg":`4761c9335d`,"sfx/muzik-dovus.m4a":`5769daa954`,"sfx/muzik-dovus.ogg":`c90e88f986`,"sfx/muzik-gorkem.m4a":`e41bab6d73`,"sfx/muzik-gorkem.ogg":`f69e48274c`,"sfx/muzik-menu.m4a":`b267928d55`,"sfx/muzik-menu.ogg":`19caa3ec61`,"sfx/muzik-yenilgi.m4a":`fa9a851d05`,"sfx/muzik-yenilgi.ogg":`51228f895c`,"sfx/muzik-zafer.m4a":`4dc9aa6331`,"sfx/muzik-zafer.ogg":`0455c1de10`,"sfx/yeni.m4a":`86fd458ec8`,"sfx/yeni.ogg":`d094a332c1`}[e]?`?v=`+{"feats/blood-a.jpg":`c3beac0473`,"feats/blood-b.jpg":`35424c0c0b`,"feats/cry-a.jpg":`2ed018de6b`,"feats/cry-b.jpg":`e9d4a39a43`,"feats/dare-a.jpg":`429c94fa29`,"feats/dare-b.jpg":`f7f81005aa`,"feats/firm-a.jpg":`f400b32da9`,"feats/firm-b.jpg":`c89b7cda45`,"feats/fourth-a.jpg":`73308b8931`,"feats/fourth-b.jpg":`2b51ac1b4a`,"feats/quake-a.jpg":`8a8e32aeb3`,"feats/quake-b.jpg":`06f318a462`,"feats/roll-a.jpg":`47e8273d6d`,"feats/roll-b.jpg":`f3e0f997be`,"feats/split-a.jpg":`c50d06fbc8`,"feats/split-b.jpg":`400d1d501f`,"feats/stance-a.jpg":`aef018f95e`,"feats/stance-b.jpg":`9f69e1d368`,"feats/verdict-a.jpg":`b543052254`,"feats/verdict-b.jpg":`d80053505f`,"feats/wall-a.jpg":`1739f6c3a5`,"feats/wall-b.jpg":`33d5071b51`,"feats/wind-a.jpg":`071ea4ff1c`,"feats/wind-b.jpg":`0dadeb92cd`,"models/fighter-v2-rakip.webp":`577d66b266`,"models/fighter-v2.glb":`594f56dc37`,"models/fighter-v3-rakip.png":`0cfbe0c226`,"models/fighter-v3.glb":`960b3cdf98`,"models/fighter.glb":`219f4274b2`,"sfx/bank.m4a":`01a2a703be`,"sfx/bank.ogg":`95015ea907`,"sfx/kalabalik.m4a":`f1cf95dd81`,"sfx/kalabalik.ogg":`4761c9335d`,"sfx/muzik-dovus.m4a":`5769daa954`,"sfx/muzik-dovus.ogg":`c90e88f986`,"sfx/muzik-gorkem.m4a":`e41bab6d73`,"sfx/muzik-gorkem.ogg":`f69e48274c`,"sfx/muzik-menu.m4a":`b267928d55`,"sfx/muzik-menu.ogg":`19caa3ec61`,"sfx/muzik-yenilgi.m4a":`fa9a851d05`,"sfx/muzik-yenilgi.ogg":`51228f895c`,"sfx/muzik-zafer.m4a":`4dc9aa6331`,"sfx/muzik-zafer.ogg":`0455c1de10`,"sfx/yeni.m4a":`86fd458ec8`,"sfx/yeni.ogg":`d094a332c1`}[e]:``);async function Rf(){try{let e=await new Vu().loadAsync(Lf(`models/fighter-${Af}.glb`));e.scene.updateMatrixWorld(!0);let t=[],n=new V;if(e.scene.traverse(e=>{let r=e;if(!r.isMesh)return;let i=e;for(;i&&!i.name.includes(`__`);)i=i.parent;let[a=``,o=``]=i?.name.split(`__`)??[],s=Ef.get(a);if(!s)return;let c=r.material;c.name===`v2b`&&(c.alphaTest=.5,c.transparent=!1,c.depthWrite=!0,c.side=2),jf&&(c.flatShading=!0,c.needsUpdate=!0,c.map&&(c.map.magFilter=c.map.minFilter=Re,c.map.generateMipmaps=!1,c.map.needsUpdate=!0),c.map&&(c.emissiveMap=c.map,c.emissive.setScalar(If))),r.isSkinnedMesh||r.geometry.applyMatrix4(n.copy(s).invert().multiply(r.matrixWorld)),t.push({attach:a,kind:o,geo:r.geometry,mat:c,joints:r.isSkinnedMesh?r.skeleton.bones.map(e=>e.name):null})}),!t.some(e=>e.joints))throw Error(`no skinned body in fighter-v2.glb`);let r=t.find(e=>e.mat.name===Nf)?.mat;if(r?.map)try{let e=await new Ce().loadAsync(Lf(`models/fighter-${Af}-rakip.${jf?`png`:`webp`}`));e.flipY=!1,e.colorSpace=Yt,e.wrapS=r.map.wrapS,e.wrapT=r.map.wrapT,jf&&(e.magFilter=e.minFilter=Re,e.generateMipmaps=!1),Ff=r.clone(),Ff.map=e,jf&&(Ff.emissiveMap=e)}catch{Ff=null}Pf=t}catch(e){console.warn(`fighter-v2 not loaded, using the first body`,e)}}var zf={top:-.07,depth:.1,up:.75,axis:.01,inward:.75,side:.3};function Bf(e){let t=e.getAttribute(`position`),n=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e);if(i>=zf.top)continue;let o=n((zf.top-i)/zf.depth)*n((a+.04)/.06);o<=0||t.setXYZ(e,r*(1-zf.side*o),i+(zf.top-i)*zf.up*o,a-Math.max(0,a-zf.axis)*zf.inward*o)}t.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingSphere()}async function Vf(e=Lf(`models/fighter.glb`)){if(Cf)return!0;try{let t=await new Vu().loadAsync(e);kf(),t.scene.updateMatrixWorld(!0);let n=[],r=new V;if(t.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let i=e;for(;i&&!i.name.includes(`__`);)i=i.parent;if(!i)return;let[a,o=``,s=``]=i.name.split(`__`),c=Ef.get(a);if(!c)return;let l=t.geometry;t.isSkinnedMesh?wf=t.skeleton.bones.map(e=>e.name):(l.applyMatrix4(r.copy(c).invert().multiply(t.matrixWorld)),(a===`head`||a===`helmet`)&&l.scale(Sf,Sf,Sf),a===`head`&&o===`skull`&&Bf(l));let u=l.getAttribute(`_sway`),d;if(u){let e=0;for(let t=0;t<u.count;t++)e=Math.max(e,u.getX(t));e>.001?d=t.isSkinnedMesh?`skirt`:`back`:l.deleteAttribute(`_sway`)}n.push({attach:a,kind:o,tag:s,geo:l,mat:t.material.name,skinned:!!t.isSkinnedMesh,sway:d})}),!n.some(e=>e.skinned))throw Error(`no skinned body in `+e);for(let e of Xd(un.filter(e=>nt[e].pair)))n.push({...e,skinned:!1});return Tf=n.every(e=>e.geo.hasAttribute(`_ao`)),Cf=n,Mf&&await Rf(),!0}catch(e){return console.warn(`fighter model not loaded, using the built-in one`,e),!1}}var Hf=new WeakMap,Uf=(e,t,n)=>n?.[t.mat]??e.mats[t.mat]??e.mats.steel;function Wf(e,t,n){[`steel`,`steel2`,`trim`].forEach((r,i)=>{let[a,o,s]=t[r];e[r].setGrain(t.grain[i]),e[r].color.setHex(a).multiplyScalar(r===`trim`?1:n),e[r].roughness=o,e[r].metalness=s,e[r].setShine(s>.5?1.3:1)})}var Gf=new Set([`sleeves`,`sleeveCuff`,`tights`]),Kf=new Set([`arms`,`legs`,`shirtHem`]),qf=new Set([`boots`,`laces`,`sole`]),Jf=new Set([`tights`,`legs`,`shortsLegs`,`loin`]),Yf=new Set([`shorts`,`shortsLegs`]),Xf=new Set([`shirt`,`shirtMarks`,`shirtSkin`]),Zf=new Set([`shirtFit`]),Qf=new s,$f=[0,.4,1],ep=.85,tp=new Set([`plume`,`crimson`,`royal`]);function np(e){let t=new rn,n=(e,n,r,i,a,o=0)=>{let s=new k(e,n);s.position.set(r,i,a),s.rotation.z=o,s.castShadow=!0,t.add(s)};return n(new re(.036,.036,.008,16).rotateX(Math.PI/2),e.gold,0,0,0),n(new Qe(.011,10,8).scale(1,1,.6),e.crimson,0,0,-.006),n(new wt(.016,.05,.004),e.crimson,-.012,-.045,.001,-.25),n(new wt(.016,.05,.004),e.crimson,.012,-.045,.001,.25),t}var rp=new qe,ip=new z,ap=new z;function op(e,t,n){e.root.updateMatrixWorld(!0);let r=.095,i=.3;e.chest.localToWorld(ip.set(r,i,-.7)),e.chest.localToWorld(ap.set(r,i,0)).sub(ip).normalize(),rp.set(ip,ap);let a=rp.intersectObjects(t.on.filter(e=>{let t=e.userData.part;return t.attach===`cuirass`&&!t.skinned}),!1)[0];a?(e.cuirass.add(n),e.cuirass.worldToLocal(n.position.copy(a.point))):(e.chest.add(n),n.position.set(r,i,-.2)),n.position.z-=.005}var sp=(e,t,n)=>[t??e[0],n?.62:e[1],n?0:e[2]],cp=(e,t,n)=>Qf.setHex(e).lerp(new s(t),n).getHex();function lp(e,t,n,r){let i=t.uuid+n,a=e.swayed.get(i);return a?a.copy(t):(a=t.clone(),e.swayed.set(i,a)),a.asSway(n,n===`back`?r.back:r.skirt)}function up(e,t){let n=Hf.get(e);if(!n||!Cf)return;for(let e of n.on)e.removeFromParent();n.on.length=0;let r=zt[t.set],i=nt[t.weapon],a=n.rival?.8:1;Wf(n.mats,r,a);let o=ue(t),s=e=>e in zt,c=t.kit,l=(e,r)=>{let i=c?.parts?.[r],o=!i||!i.nick&&!i.dent&&!i.tint;if(o&&e===t.set)return;let s=o?e:e+`|`+i.nick+`|`+ +!!i.dent+`|`+(i.tint?.id??``),l=n.other.get(s);l||(l={steel:n.mats.steel.clone(),steel2:n.mats.steel2.clone(),trim:n.mats.trim.clone()},n.other.set(s,l));let u=zt[e],d=i?.tint;Wf(l,d?{...u,steel:sp(u.steel,d.steel,d.stone===`steel`),steel2:sp(u.steel2,d.steel2,d.stone===`steel2`),trim:sp(u.trim,d.trim,d.stone===`trim`)}:u,a);for(let e of[`steel`,`steel2`,`trim`])l[e].nick=$f[i?.nick??0]??0,l[e].wear=i?.dent?ep:0;return l};c?.plume!==void 0&&(n.mats.crest??=n.mats.plume.clone()).color.setHex(c.plume),n.mats.shieldA.color.setHex(c?.arms?.[0]??n.shieldA),n.mats.shieldB.color.setHex(c?.arms?.[1]??n.shieldB);for(let r of Cf){if(s(r.tag)?o[ae(r.attach)]!==r.tag:r.tag!==(i.model??t.weapon)&&r.tag!==t.shield)continue;let a=s(r.tag)?l(r.tag,ae(r.attach)):void 0,u=c?.plume!==void 0&&r.attach===`helmet`&&tp.has(r.mat)?n.mats.crest:void 0;if(r.attach===`offhand`&&!i.pair||Pf&&s(r.tag))continue;let d=n.made.get(r);if(!d){if(r.skinned){let e=new yt(r.geo,Uf(n,r,a));e.bind(n.skeleton,new V),e.frustumCulled=!1,d=e}else d=new k(r.geo,u??Uf(n,r,a));d.castShadow=d.receiveShadow=!0,d.userData.part=r,n.made.set(r,d)}d.material=u??Uf(n,r,a),r.sway&&e.sway&&Zd.on&&(d.material=lp(n,d.material,r.sway,e.sway)),d.visible=!0,(r.skinned?n.root:n.groups[r.attach]).add(d),n.on.push(d)}n.mats.jacket&&n.mats.jacket.color.setHex(r.sleeve??n.cloth).multiplyScalar(r.sleeve===void 0?1:a),n.mats.shirt.color.setHex(r.under).multiplyScalar(n.rival?.85:1),c?.tunic!==void 0&&(n.mats.shirt.color.setHex(c.tunic),n.mats.jacket?.color.setHex(c.tunic)),n.badge?.removeFromParent(),c?.badge&&op(e,n,n.badge??=np(n.mats));let u=zt[o.legs],d=zt[o.pauldrons];e.bareHead=o.helmet===ut;for(let e of n.tunic){let t=e.userData.part.kind,n=Jf.has(t)?!!u.padded:!!r.padded;e.visible=Yf.has(t)?o.legs===ut:t===`loin`?!n&&o.legs!==`kole`:Gf.has(t)?n:Kf.has(t)?!n:qf.has(t)?!u.sandals:t===`sandal`?!!u.sandals:Xf.has(t)?!!r.openChest:!Zf.has(t)||!r.openChest}if(n.on.some(e=>e.userData.part.kind===`chausses`))for(let e of n.tunic)e.userData.part.kind===`tights`&&(e.visible=!1);if(e.shirt&&(e.shirt.open=!!r.openChest),n.left.fist&&n.left.open){let e=i.grip!==`shield`;n.left.fist.visible=e,n.left.open.visible=!e}n.mats.boots?.color.setHex(u.boots??n.boots).multiplyScalar(u.boots===void 0?1:a),n.mats.hand.color.setHex(d.gloves?n.leather:n.skin),n.mats.hand.setGrain(d.gloves?`leather`:`skin`);let f=0,p=i.to;for(let e of n.on)e.userData.part.attach===`sword`&&(e.geometry.computeBoundingBox(),f=Math.min(f,e.geometry.boundingBox.min.y),p=Math.max(p,e.geometry.boundingBox.max.y));e.hold={grip:i.grip,book:i.book,at:i.at,lo:f,hi:p},e.bladeBase.position.set(0,i.from,0),e.bladeTip.position.set(0,i.to,0),e.glint.position.set(0,i.to-.09,0),jf&&(e.sword.position.y=_p[1]+(t.weapon===`pala`?.005:0))}function dp(e,t,n){let r=Hf.get(e);r&&(r.mats.shirt?.color.setHex(t),n!==void 0&&r.mats.shorts?.color.setHex(n))}function fp(e,t){let n=Hf.get(e);if(!n||!Cf||Pf)return;n.skin=Ze[t.skin]??Ze[0];let r=ot[t.colour]??ot[0];for(let e of[`skin`,`torso`])n.mats[e].color.setHex(n.skin);n.mats.lip.color.setHex(n.skin).multiply(pp),n.mats.hair.color.setHex(r),n.mats.beard.color.setHex(r),n.mats.beard.u.uFadeTo.value.setHex(n.skin),n.mats.hand.grain===`skin`&&n.mats.hand.color.setHex(n.skin);for(let[e,r,i]of[[n.hair,`hair`,t.hair],[n.beard,`beard`,t.beard]]){e.clear();for(let t of Cf){if(t.attach!==`head`||t.kind!==r||t.tag!==i)continue;let a=new k(t.geo,r===`beard`&&t.geo.hasAttribute(`_fade`)?n.mats.beard:n.mats[t.mat]??n.mats.hair);a.castShadow=a.receiveShadow=!0,a.userData.part=t,a.userData.base=!0,e.add(a)}}}var pp=new s(14461598);function mp(e,t=Jt,n=e.rival?Et(1):en){let r=(e,t,n=0,r=0)=>new vu({color:e,roughness:t,metalness:n,side:r}).useAo(Tf),i={cloth:r(e.cloth,.82),cloth2:r(e.cloth2,.86),trim:r(e.trim,.3,.9),steel:r(e.steel,.3,.85),steel2:r(e.steel2,.36,.85),shirt:r(cp(e.cloth,e.rival?8409151:10988198,.34),.9),shorts:r(cp(e.cloth,e.rival?2760220:11051150,e.rival?.65:.88),.9),leather:r(e.leather,.7),skin:r(e.skin,.62),hair:r(e.hair,.8),pants:r(e.pants,.85),boots:r(e.boots,.66),dark:r(1907228,.5),lip:r(e.skin,.55),white:r(16777215,.3),eye:r(14998992,.35),iris:r(5979428,.3),hand:r(e.skin,.62),plume:r(e.plume,.75,0,2),blade:r(15659768,.22,.9),iron:r(9212054,.38,.85,2),gold:r(13608008,.32,.9),crimson:r(8268322,.78,0,2),royal:r(6561052,.74,0,2),bone:r(14472123,.7,0,2),rust:r(10112810,.78,.45,2),wood:r(7031342,.85,0,2),shieldA:r(e.shieldA,.6,.05,2),shieldB:r(e.shieldB,.6,.05,2)};for(let e in i)i[e].setGrain(hp[e]??`none`,e===`pants`||e===`iron`?.7:1);i.torso=i.skin.clone().asTorso(),i.blade.setShine(1.5),i.beard=i.hair.clone().asFade({value:new s(e.skin)});let a=(e,t=0,n=0,r=0)=>{let i=new rn;return i.position.set(t,n,r),e.add(i),i},o=new rn,c=a(o,0,W.hipY,0),l=a(c,0,W.waist,0),u=a(l,0,W.neck+.125,0);for(let e of[c,l,u])e.rotation.order=`YXZ`;let d=()=>[a(o),a(o)],f=d(),p=d(),m=d(),h=d(),g=d(),_=d(),v=d();for(let e of _)e.rotation.order=`YXZ`;let y=[a(c),a(c)],b=a(c),x=a(c),S=a(u),C=a(l),w=a(o),T=a(m[1]),E=a(m[0]),D=[-1,1].map(e=>{let t=a(C,e*Df.x,Df.y,Df.z);return t.rotation.order=`YXZ`,t.rotation.y=e*Df.yaw,t});E.rotation.set(gp[0],gp[1],gp[2]),jf&&(T.position.set(_p[0],_p[1],_p[2]),E.position.set(_p[1],-_p[0],-_p[2]));let O={hips:c,chest:l,head:u,helmet:S,cuirass:C,rimL:D[0],rimR:D[1],shield:w,sword:T,offhand:E,upperL:f[0],upperR:f[1],foreL:p[0],foreR:p[1],handL:m[0],handR:m[1],thighL:h[0],thighR:h[1],shinL:g[0],shinR:g[1],footL:_[0],footR:_[1],pauldronL:v[0],pauldronR:v[1]},A=wf.map(e=>O[e]??o),j=new jt(A,wf.map(e=>(Ef.get(e)??new V).clone().invert())),M=[],N=new Map,ee={};for(let t of Pf??[]){if(t.kind===(e.rival?`hair`:`hairR`))continue;let n=e.rival&&Ff&&t.mat.name===Nf?Ff:t.mat,r;if(t.joints){let e=t.joints.join(),i=N.get(e);i||N.set(e,i=new jt(t.joints.map(e=>O[e]??o),t.joints.map(e=>(Ef.get(e)??new V).clone().invert())));let a=new yt(t.geo,n);a.bind(i,new V),a.frustumCulled=!1,o.add(a),r=a}else r=new k(t.geo,n),O[t.attach].add(r);r.castShadow=r.receiveShadow=!0,r.userData.part={attach:t.attach,kind:`v2`,tag:``,geo:t.geo,mat:t.mat.name,skinned:!!t.joints},r.userData.base=!0,t.attach===`handL`&&(t.kind===`fist`||t.kind===`open`)&&(ee[t.kind]=r)}for(let e of Cf){if(e.tag||Pf)continue;let t=e.kind===`sleeves`?i.jacket??=i.cloth.clone():i[e.mat]??i.steel,n;if(e.skinned){let r=new yt(e.geo,t);r.bind(j,new V),r.frustumCulled=!1,o.add(r),n=r}else n=new k(e.geo,t),O[e.attach].add(n);n.castShadow=!0,n.receiveShadow=!0,n.userData.part=e,n.userData.base=!0,M.push(n)}let P=new rn,te=new rn;u.add(P,te);let F=xu();F.scale.set(1.25,1,1.05),F.position.y=.015,o.add(F);let ne=new mt,re=new mt;T.add(ne,re);let ie=new hn(new rt({map:bp(),blending:2,depthWrite:!1,depthTest:!1,transparent:!0,opacity:0}));ie.scale.setScalar(.01),T.add(ie);let I=e=>e.userData.part.kind,L={root:o,hips:c,chest:l,head:u,upper:f,fore:p,hand:m,thigh:h,shin:g,foot:_,flap:y,tabF:b,tabB:x,pauldron:v,shield:w,sword:T,helmet:S,cuirass:C,bladeBase:ne,bladeTip:re,glint:ie,hair:P,shirt:{loose:M.filter(e=>Xf.has(I(e))),fit:M.filter(e=>Zf.has(I(e))),open:!1},offhand:E,sway:af(),rim:D};return Hf.set(L,{rival:e.rival,mats:i,groups:O,on:[],made:new Map,root:o,skeleton:j,cloth:e.cloth,other:new Map,tunic:M,hair:P,beard:te,leather:e.leather,skin:e.skin,boots:e.boots,left:ee,plume:e.plume,shieldA:e.shieldA,shieldB:e.shieldB,swayed:new Map}),up(L,t),fp(L,n),L}var hp={cloth:`cloth`,cloth2:`cloth`,shirt:`cloth`,shorts:`cloth`,pants:`cloth`,crimson:`cloth`,royal:`cloth`,leather:`leather`,boots:`leather`,skin:`skin`,hand:`skin`,lip:`skin`,hair:`hair`,plume:`hair`,trim:`steel`,steel:`plate`,steel2:`plate`,blade:`steel`,gold:`steel`,iron:`rough`,rust:`rough`,bone:`bone`,wood:`wood`,shieldA:`paint`,shieldB:`paint`},gp=[0,0,-Math.PI/2],_p=[.0768,.012,-.0113];function vp(e,t=!1,n=Jt,r){return Cf&&!t?mp(e,n,r):fn(e)}var yp=null;function bp(){if(yp)return yp;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(255,240,200,0.55)`),n.addColorStop(1,`rgba(255,220,160,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),t.globalCompositeOperation=`lighter`,t.fillStyle=`rgba(255,255,255,0.9)`,t.beginPath(),t.ellipse(32,32,31,2.2,0,0,7),t.fill(),t.beginPath(),t.ellipse(32,32,2.2,31,0,0,7),t.fill(),yp=new b(e),yp.colorSpace=Yt,yp}var xp=[`hip`,`hipRot`,`chest`,`head`,`rh`,`blade`,`lh`,`shield`,`off`,`homeL`,`homeR`,`rElb`,`lElb`,`kick`],Sp=e=>{let t={};return xp.forEach((n,r)=>{t[n]=[e[1+r*3],e[2+r*3],e[3+r*3]]}),t},Cp=Sp([0,0,-.153,0,.952,.16,-.018,-.11,.155,.024,-.126,.098,-.153,.268,-.278,.275,-.481,.876,.03,.01,-.151,.504,-.911,.165,.377,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.113,-.558,-.822,-.668,-.654,-.354,0,0,0]);function wp(e,t,n){let r=[];t!==void 0&&r.push([t,Cp]);for(let t of e)r.push([t[0],Sp(t),`lin`]);return n!==void 0&&r.push([n,Cp,`io`]),{keys:r}}var Tp=1.6,Ep=1.85,Dp=3.6,Op={mc_idle:wp([[0,0,-.153,0,.952,.16,-.018,-.11,.155,.024,-.126,.098,-.153,.268,-.278,.275,-.481,.876,.03,.01,-.151,.504,-.911,.165,.377,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.113,-.558,-.822,-.668,-.654,-.354,0,0,0],[.028,0,-.155,-.004,.952,.155,-.017,-.11,.163,.029,-.126,.063,-.156,.278,-.277,.275,-.406,.902,.147,.024,-.147,.519,-.895,.177,.409,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.115,-.559,-.821,-.702,-.641,-.312,0,0,0],[.056,-.004,-.157,-.007,.952,.152,-.005,-.11,.183,.036,-.126,.008,-.228,.311,-.277,.213,-.27,.92,.282,.085,-.137,.527,-.843,.213,.494,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.006,-.552,-.834,-.736,-.65,-.189,0,0,0],[.083,-.009,-.157,-.006,.952,.148,0,-.11,.186,.038,-.126,.056,-.251,.342,-.28,.133,-.13,.917,.378,.135,-.152,.513,-.769,.243,.591,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.136,-.525,-.84,-.779,-.617,-.113,0,0,0],[.111,-.012,-.154,-.004,.952,.143,.002,-.11,.186,.036,-.126,.078,-.257,.351,-.262,.131,-.176,.916,.36,.145,-.169,.505,-.749,.259,.609,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.139,-.553,-.822,-.786,-.607,-.118,0,0,0],[.139,-.014,-.151,-.002,.952,.141,.004,-.11,.183,.034,-.126,.098,-.256,.346,-.244,.149,-.258,.909,.328,.139,-.189,.499,-.762,.257,.595,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.115,-.586,-.802,-.762,-.623,-.18,0,0,0],[.167,-.014,-.15,-.002,.952,.14,.005,-.11,.182,.034,-.126,.123,-.255,.337,-.238,.166,-.313,.902,.297,.125,-.208,.495,-.788,.24,.567,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.097,-.603,-.792,-.723,-.639,-.262,0,0,0],[.194,-.014,-.15,-.003,.952,.14,.007,-.11,.181,.033,-.126,.151,-.251,.327,-.234,.18,-.357,.895,.267,.108,-.218,.471,-.816,.211,.538,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.087,-.618,-.782,-.679,-.649,-.343,0,0,0],[.222,-.013,-.152,-.006,.952,.14,.008,-.11,.181,.034,-.126,.178,-.244,.322,-.238,.193,-.375,.887,.271,.095,-.221,.461,-.839,.17,.517,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.067,-.614,-.786,-.656,-.65,-.384,0,0,0],[.25,-.012,-.153,-.008,.952,.138,.008,-.11,.181,.035,-.126,.204,-.233,.319,-.241,.205,-.391,.875,.287,.086,-.222,.46,-.858,.131,.496,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.044,-.608,-.793,-.638,-.654,-.406,0,0,0],[.278,-.012,-.154,-.01,.952,.134,.01,-.11,.181,.036,-.126,.22,-.225,.315,-.243,.223,-.418,.852,.316,.066,-.224,.456,-.874,.117,.471,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.01,-.606,-.796,-.637,-.637,-.434,0,0,0],[.306,-.011,-.155,-.009,.952,.129,.007,-.11,.177,.035,-.126,.182,-.212,.303,-.248,.261,-.46,.822,.334,.031,-.222,.442,-.902,.1,.421,.28,.8,.52,-.17,.24,-.151,.2,-.22,.55,.048,-.612,-.789,-.622,-.612,-.488,0,0,0],[.333,-.011,-.157,-.006,.952,.125,.001,-.11,.168,.03,-.126,.071,-.18,.283,-.254,.309,-.529,.783,.329,-.015,-.219,.419,-.937,.084,.34,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.114,-.626,-.772,-.586,-.581,-.565,0,0,0],[.361,-.012,-.158,-.001,.952,.123,-.006,-.11,.161,.021,-.126,-.022,-.092,.256,-.261,.349,-.63,.728,.271,-.073,-.228,.379,-.972,.086,.22,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.163,-.641,-.75,-.523,-.514,-.68,0,0,0],[.389,-.015,-.157,.006,.952,.126,-.014,-.11,.152,.012,-.126,-.002,-.025,.239,-.27,.364,-.682,.703,.203,-.113,-.229,.352,-.985,.11,.133,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.199,-.63,-.751,-.474,-.469,-.745,0,0,0],[.417,-.02,-.153,.013,.952,.125,-.026,-.11,.145,.013,-.126,.035,.023,.253,-.293,.337,-.671,.697,.254,-.12,-.207,.385,-.982,.146,.117,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.202,-.566,-.799,-.499,-.518,-.695,0,0,0],[.444,-.025,-.15,.021,.952,.124,-.033,-.11,.135,.017,-.126,.054,.037,.278,-.321,.284,-.584,.695,.419,-.11,-.182,.42,-.972,.187,.142,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.174,-.476,-.862,-.547,-.563,-.62,0,0,0],[.472,-.03,-.146,.031,.952,.119,-.035,-.11,.13,.019,-.126,.064,.04,.292,-.347,.227,-.432,.7,.569,-.095,-.165,.439,-.967,.177,.185,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.133,-.388,-.912,-.584,-.584,-.564,0,0,0],[.5,-.035,-.144,.039,.952,.117,-.032,-.11,.125,.018,-.126,.072,.042,.289,-.368,.185,-.337,.712,.616,-.087,-.155,.455,-.963,.178,.203,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.109,-.322,-.94,-.608,-.593,-.528,0,0,0],[.528,-.039,-.143,.045,.952,.116,-.034,-.11,.123,.023,-.126,.094,.042,.279,-.379,.166,-.298,.74,.603,-.075,-.152,.469,-.959,.17,.225,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.095,-.295,-.951,-.622,-.604,-.498,0,0,0],[.556,-.042,-.143,.05,.952,.117,-.038,-.11,.123,.027,-.126,.113,.039,.269,-.387,.157,-.242,.772,.588,-.063,-.153,.477,-.956,.162,.246,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.083,-.285,-.955,-.629,-.614,-.478,0,0,0],[.583,-.043,-.143,.053,.952,.113,-.043,-.11,.125,.032,-.126,.123,.036,.262,-.389,.159,-.162,.812,.56,-.054,-.157,.477,-.949,.169,.264,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.078,-.29,-.954,-.633,-.612,-.474,0,0,0],[.611,-.045,-.146,.056,.952,.115,-.05,-.11,.125,.035,-.126,.13,.043,.257,-.388,.166,-.068,.844,.531,-.042,-.162,.481,-.945,.164,.285,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.081,-.301,-.95,-.634,-.619,-.464,0,0,0],[.639,-.049,-.148,.059,.952,.12,-.059,-.11,.13,.032,-.126,.139,.047,.252,-.388,.171,.031,.866,.499,-.013,-.164,.493,-.927,.164,.337,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.069,-.317,-.946,-.653,-.632,-.418,0,0,0],[.667,-.053,-.151,.06,.952,.125,-.069,-.11,.136,.026,-.126,.147,.052,.249,-.39,.175,.133,.878,.46,.025,-.162,.507,-.899,.171,.403,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.05,-.334,-.941,-.676,-.647,-.353,0,0,0],[.694,-.052,-.152,.058,.952,.13,-.068,-.11,.142,.021,-.126,.101,.011,.254,-.389,.165,.185,.879,.439,.037,-.161,.508,-.89,.171,.424,.28,.8,.52,-.17,.239,-.149,.199,-.219,.547,.024,-.332,-.943,-.677,-.655,-.334,0,0,0],[.722,-.05,-.153,.055,.952,.131,-.062,-.11,.149,.015,-.126,.049,-.075,.264,-.386,.149,.21,.879,.428,.036,-.16,.502,-.891,.169,.421,.28,.8,.52,-.17,.239,-.149,.199,-.219,.547,-.004,-.323,-.947,-.669,-.661,-.34,0,0,0],[.75,-.047,-.154,.051,.952,.132,-.056,-.11,.158,.011,-.126,.037,-.182,.273,-.382,.131,.232,.879,.415,.034,-.159,.497,-.893,.165,.419,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.031,-.313,-.949,-.661,-.667,-.345,0,0,0],[.778,-.042,-.153,.045,.952,.132,-.042,-.11,.163,.009,-.126,.069,-.232,.297,-.373,.121,.09,.887,.453,.024,-.168,.488,-.904,.154,.399,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.065,-.329,-.942,-.646,-.66,-.382,0,0,0],[.806,-.034,-.152,.037,.952,.13,-.031,-.11,.163,.007,-.126,.097,-.245,.308,-.363,.117,0,.889,.459,.022,-.179,.486,-.909,.145,.39,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.09,-.351,-.932,-.637,-.656,-.404,0,0,0],[.833,-.025,-.149,.027,.952,.127,-.023,-.11,.161,.011,-.126,.109,-.242,.308,-.353,.114,-.057,.893,.446,.022,-.188,.49,-.917,.141,.374,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.102,-.361,-.927,-.626,-.658,-.418,0,0,0],[.861,-.016,-.148,.015,.952,.128,-.018,-.11,.162,.012,-.126,.108,-.234,.304,-.345,.117,-.106,.897,.429,.022,-.188,.496,-.919,.155,.363,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.102,-.372,-.923,-.621,-.666,-.414,0,0,0],[.889,-.008,-.148,.003,.952,.136,-.017,-.11,.157,.021,-.126,.112,-.221,.297,-.333,.134,-.17,.907,.385,.026,-.186,.505,-.923,.148,.354,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.08,-.396,-.915,-.612,-.681,-.402,0,0,0],[.917,0,-.148,-.008,.952,.142,-.015,-.11,.151,.026,-.126,.116,-.204,.287,-.319,.158,-.237,.917,.322,.027,-.183,.514,-.93,.129,.344,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.048,-.426,-.903,-.602,-.695,-.393,0,0,0],[.944,.006,-.148,-.013,.952,.146,-.011,-.11,.15,.029,-.126,.122,-.184,.277,-.305,.188,-.307,.922,.236,.023,-.18,.518,-.936,.105,.336,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.008,-.465,-.885,-.597,-.7,-.391,0,0,0],[.972,.007,-.149,-.011,.952,.149,-.012,-.11,.148,.03,-.126,.111,-.167,.271,-.293,.22,-.38,.913,.151,.018,-.175,.516,-.934,.104,.342,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.039,-.503,-.864,-.611,-.69,-.387,0,0,0],[1,0,-.153,0,.952,.16,-.018,-.11,.155,.024,-.126,.098,-.153,.268,-.278,.275,-.481,.876,.03,.01,-.151,.504,-.911,.165,.377,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.113,-.558,-.822,-.668,-.654,-.354,0,0,0]]),mc_slash:wp([[.1,-.008,-.158,.011,1.034,.219,.106,.121,.136,.009,.188,.031,-.249,.194,.054,.391,-.692,.708,-.14,-.462,-.17,.248,-.534,.346,-.772,.28,.8,.52,-.194,.258,.002,.219,-.244,.54,.781,-.43,-.453,-.164,-.52,-.838,0,0,0],[.183,-.008,-.163,.018,1.057,.241,.118,.167,.112,.012,.206,.006,-.281,.205,.138,.305,-.808,.544,-.227,-.49,-.203,.153,-.409,.314,-.857,.28,.8,.52,-.221,.274,.043,.218,-.261,.541,.801,-.449,-.396,-.09,-.325,-.941,0,0,0],[.267,-.007,-.169,.026,1.078,.268,.116,.207,.086,.017,.224,-.018,-.315,.203,.221,.208,-.896,.348,-.277,-.498,-.23,.058,-.275,.351,-.895,.28,.8,.52,-.276,.302,-.198,.216,-.279,.546,.83,-.44,-.344,-.09,-.325,-.941,0,0,0],[.35,-.007,-.176,.034,1.07,.293,.112,.235,.059,.023,.221,-.05,-.345,.189,.279,.131,-.954,.115,-.276,-.492,-.249,-.02,-.188,.405,-.895,.28,.8,.52,-.302,.338,-.331,.215,-.301,.599,.841,-.4,-.363,-.09,-.325,-.941,0,0,0],[.433,-.009,-.183,.042,1.028,.311,.103,.247,.029,.027,.193,-.094,-.366,.183,.309,.057,-.964,-.098,-.247,-.479,-.263,-.079,-.163,.453,-.877,.28,.8,.52,-.298,.371,-.384,.218,-.322,.663,.82,-.41,-.398,-.09,-.325,-.941,0,0,0],[.517,-.011,-.185,.052,.969,.309,.079,.215,.027,.025,.177,-.149,-.357,.214,.312,.001,-.941,-.223,-.256,-.477,-.269,-.061,-.323,.42,-.848,.28,.8,.52,-.286,.361,-.359,.223,-.341,.82,.74,-.504,-.445,.095,.072,-.993,0,0,0],[.6,-.013,-.184,.063,.883,.296,.04,.139,.03,.026,.125,-.183,-.31,.252,.299,-.041,-.884,-.352,-.309,-.47,-.275,.008,-.524,.362,-.771,.28,.8,.52,-.282,.336,-.359,.227,-.358,1.018,.642,-.605,-.471,.059,-.072,-.996,0,0,0],[.7,-.014,-.183,.075,.762,.282,-.01,.025,.042,.034,.067,-.187,-.239,.287,.278,-.081,-.824,-.485,-.292,-.426,-.274,.118,-.72,.311,-.62,.28,.8,.52,-.279,.307,-.359,.228,-.376,1.309,.637,-.729,-.25,-.065,-.186,-.98,0,0,0],[.8,-.015,-.191,.089,.567,.266,-.039,-.085,.074,.036,-.015,-.207,-.166,.303,.254,-.14,-.77,-.607,-.197,-.358,-.276,.246,-.859,.298,-.416,.28,.8,.52,-.277,.275,-.359,.225,-.395,1.558,.667,-.738,.106,-.216,-.318,-.923,0,0,0],[.9,-.017,-.207,.101,.352,.252,-.042,-.161,.122,.014,-.045,-.219,-.08,.359,.216,-.122,-.729,-.59,-.348,-.275,-.238,.341,-.92,.333,-.206,.28,.8,.52,-.273,.246,-.359,.236,-.395,1.565,.568,-.708,.419,-.362,-.45,-.816,0,0,0],[1,-.018,-.227,.109,.165,.243,-.004,-.201,.197,-.038,-.004,-.202,.019,.391,.217,-.067,-.558,-.554,-.618,-.236,-.21,.362,-.91,.364,-.198,.28,.8,.52,-.27,.226,-.359,.246,-.38,1.468,.475,-.685,.552,-.337,-.586,-.737,0,0,0],[1.113,-.019,-.247,.116,-.001,.232,.046,-.231,.278,-.099,.058,-.166,.12,.43,.208,.109,-.043,-.203,-.978,-.225,-.2,.355,-.891,.362,-.274,.28,.8,.52,-.268,.21,-.359,.253,-.36,1.323,.266,-.812,.519,-.242,-.681,-.691,0,0,0],[1.225,-.019,-.26,.123,-.133,.243,.078,-.293,.343,-.14,.1,-.111,.208,.285,.162,.444,.844,.382,-.377,-.218,-.224,.34,-.888,.357,-.291,.28,.8,.52,-.268,.195,-.359,.253,-.339,1.152,.389,-.917,.087,-.176,-.688,-.704,0,0,0],[1.338,-.019,-.267,.129,-.233,.275,.095,-.388,.392,-.164,.105,-.039,.276,-.006,.032,.551,.735,.484,.474,-.206,-.279,.317,-.905,.346,-.247,.28,.8,.52,-.269,.181,-.359,.248,-.321,.989,.441,-.897,.025,-.134,-.623,-.771,0,0,0],[1.45,-.018,-.27,.134,-.308,.318,.106,-.461,.434,-.192,.083,.035,.302,-.15,-.054,.528,.458,.47,.754,-.188,-.348,.281,-.929,.327,-.171,.28,.8,.52,-.27,.169,-.359,.243,-.311,.909,.281,-.957,-.067,-.115,-.51,-.853,0,0,0],[1.588,-.017,-.271,.138,-.356,.37,.114,-.489,.465,-.231,.043,.087,.278,-.211,-.074,.504,-.307,.461,.833,-.174,-.401,.232,-.948,.3,-.106,.28,.8,.52,-.272,.161,-.359,.241,-.318,1.042,.397,-.917,-.033,-.115,-.391,-.913,0,0,0],[1.725,-.016,-.27,.14,-.386,.429,.119,-.494,.49,-.276,.051,.137,.256,-.25,-.075,.486,-.769,.255,.586,-.173,-.422,.191,-.953,.292,-.075,.28,.8,.52,-.275,.154,-.359,.239,-.323,1.203,.641,-.752,.153,-.119,-.312,-.942,0,0,0],[1.863,-.015,-.269,.142,-.406,.487,.12,-.488,.508,-.321,.075,.175,.234,-.279,-.085,.468,-.925,.019,.379,-.183,-.421,.189,-.943,.327,-.066,.28,.8,.52,-.277,.15,-.359,.237,-.327,1.32,.828,-.417,.376,-.121,-.311,-.943,0,0,0],[2,-.014,-.268,.145,-.425,.543,.122,-.481,.525,-.368,.098,.214,.21,-.292,-.107,.456,-.953,-.245,.181,-.194,-.42,.186,-.931,.36,-.057,.28,.8,.52,-.28,.145,-.359,.235,-.33,1.425,.851,-.068,.52,-.122,-.31,-.943,0,0,0],[2.1,-.013,-.266,.147,-.445,.6,.126,-.472,.543,-.415,.123,.254,.188,-.293,-.12,.452,-.904,-.427,.024,-.204,-.418,.184,-.918,.394,-.048,.28,.8,.52,-.282,.14,-.359,.232,-.333,1.518,.795,.17,.582,-.123,-.308,-.943,0,0,0],[2.2,-.013,-.264,.146,-.408,.624,.1,-.435,.528,-.445,.161,.226,.149,-.277,-.129,.459,-.862,-.505,-.042,-.21,-.427,.188,-.915,.397,-.072,.28,.8,.52,-.283,.142,-.359,.232,-.33,1.539,.766,.29,.574,-.087,-.323,-.942,0,0,0],[2.3,-.013,-.261,.144,-.351,.638,.062,-.391,.504,-.467,.188,.176,.1,-.262,-.128,.468,-.837,-.54,-.092,-.209,-.426,.232,-.919,.383,-.098,.28,.8,.52,-.282,.145,-.359,.232,-.326,1.551,.783,.302,.544,-.098,-.376,-.921,0,0,0],[2.4,-.013,-.259,.142,-.291,.648,.024,-.348,.476,-.489,.212,.125,.047,-.25,-.119,.477,-.842,-.528,-.113,-.206,-.423,.272,-.923,.365,-.119,.28,.8,.52,-.282,.15,-.359,.232,-.322,1.562,.826,.252,.504,-.107,-.427,-.898,0,0,0],[2.45,-.014,-.256,.139,-.188,.634,-.029,-.3,.432,-.483,.153,.047,-.041,-.234,-.107,.488,-.851,-.508,-.135,-.178,-.387,.346,-.946,.302,-.115,.28,.8,.52,-.28,.158,-.358,.233,-.313,1.538,.877,.172,.448,-.2,-.509,-.837,0,0,0],[2.5,-.014,-.253,.135,-.085,.616,-.077,-.251,.388,-.476,.086,-.02,-.136,-.216,-.092,.499,-.87,-.472,-.14,-.144,-.346,.405,-.969,.23,-.087,.28,.8,.52,-.278,.167,-.359,.236,-.306,1.501,.923,.061,.379,-.282,-.583,-.762,0,0,0],[2.55,-.016,-.253,.129,.074,.562,-.128,-.206,.34,-.435,.032,-.086,-.23,-.188,-.08,.512,-.921,-.368,-.127,-.135,-.259,.456,-.972,.23,-.046,.28,.8,.52,-.275,.181,-.359,.238,-.294,1.501,.955,-.059,.29,-.394,-.662,-.638,0,0,0],[2.6,-.016,-.253,.122,.271,.473,-.196,-.166,.308,-.4,.024,-.141,-.325,-.165,-.069,.522,-.96,-.266,-.09,-.137,-.152,.471,-.982,.187,-.017,.28,.8,.52,-.275,.196,-.359,.238,-.28,1.501,.96,-.176,.218,-.488,-.718,-.496,0,0,0],[2.65,-.015,-.243,.113,.415,.401,-.206,-.124,.276,-.376,.049,-.171,-.362,-.143,-.061,.529,-.981,-.193,-.03,-.171,-.119,.448,-.967,.249,-.058,.28,.8,.52,-.275,.213,-.355,.236,-.27,1.501,.948,-.28,.154,-.522,-.689,-.502,0,0,0],[2.7,-.014,-.233,.104,.555,.328,-.205,-.081,.244,-.351,.075,-.194,-.384,-.122,-.056,.535,-.993,-.115,.013,-.199,-.086,.421,-.944,.314,-.099,.28,.8,.52,-.277,.234,-.355,.232,-.265,.855,.927,-.363,.094,-.552,-.656,-.514,0,0,0],[2.75,-.013,-.223,.094,.691,.255,-.193,-.038,.212,-.325,.102,-.211,-.395,-.101,-.057,.539,-.999,-.028,.041,-.221,-.054,.391,-.914,.382,-.139,.28,.8,.52,-.281,.262,-.359,.227,-.265,.9,.898,-.438,.035,-.578,-.621,-.53,0,0,0],[2.8,-.012,-.211,.082,.743,.247,-.157,-.016,.177,-.305,.096,-.186,-.374,-.06,-.063,.545,-.996,.07,.051,-.231,-.057,.393,-.9,.413,-.14,.28,.8,.52,-.285,.291,-.359,.229,-.29,.886,.887,-.457,-.057,-.593,-.579,-.559,0,0,0],[2.85,-.01,-.199,.069,.786,.242,-.12,.006,.139,-.286,.103,-.149,-.345,-.008,-.07,.529,-.974,.222,.055,-.237,-.059,.397,-.889,.436,-.136,.28,.8,.52,-.289,.322,-.359,.225,-.32,.94,.879,-.449,-.162,-.609,-.544,-.577,0,0,0],[2.9,-.008,-.187,.055,.823,.239,-.085,.02,.108,-.266,.113,-.103,-.313,.045,-.08,.508,-.91,.407,.076,-.232,-.064,.404,-.882,.458,-.113,.28,.8,.52,-.293,.353,-.388,.22,-.332,.855,.86,-.43,-.275,-.626,-.52,-.581,0,0,0]],0,3),mc_l2:wp([[.05,-.012,-.16,.043,.393,.114,.017,-.097,.159,.075,.057,.045,-.043,-.057,-.091,.506,-.086,.875,-.477,-.232,-.151,.477,-.948,-.222,-.228,.28,.8,.52,-.231,.153,-1.054,.222,-.322,1.137,.491,-.849,-.197,-.58,-.547,-.603,0,0,0],[.121,-.013,-.15,.052,.228,.084,.055,-.048,.229,.028,.098,.014,-.001,-.109,-.036,.514,-.019,.796,-.605,-.199,-.128,.498,-.983,-.073,-.166,.28,.8,.52,-.228,.132,-1.062,.212,-.331,1.505,.447,-.894,-.026,-.72,-.431,-.544,0,0,0],[.193,-.013,-.143,.059,.068,.082,.068,.015,.27,-.012,.11,-.023,.01,-.177,.031,.506,.082,.685,-.724,-.166,-.101,.516,-.994,.066,-.093,.28,.8,.52,-.228,.116,-1.054,.212,-.269,1.243,.444,-.875,.192,-.826,-.314,-.467,0,0,0],[.264,-.012,-.137,.065,-.097,.107,.06,.077,.273,-.017,.107,-.064,.015,-.239,.093,.46,.175,.576,-.799,-.136,-.089,.527,-.986,.159,-.05,.28,.8,.52,-.231,.102,-1.054,.165,-.107,1.243,.427,-.811,.401,-.905,-.156,-.396,0,0,0],[.336,-.011,-.135,.073,-.256,.124,.056,.073,.27,-.001,.108,-.089,.014,-.269,.145,.394,.191,.475,-.859,-.085,-.1,.536,-.99,.14,.013,.28,.8,.52,-.233,.084,-1.054,.082,.068,1.243,.455,-.676,.579,-.918,-.236,-.32,0,0,0],[.407,-.01,-.138,.082,-.375,.124,.038,-.023,.277,.043,.107,-.139,.024,-.293,.175,.343,.178,.409,-.895,-.046,-.155,.527,-.999,0,.034,.28,.8,.52,-.236,.063,-1.054,.082,.267,-1.181,.476,-.538,.695,-.816,-.464,-.344,0,0,0],[.479,-.007,-.142,.091,-.492,.13,.024,-.131,.279,.068,.052,-.182,.047,-.335,.177,.305,.218,.425,-.879,-.009,-.236,.498,-.992,-.115,.058,.28,.8,.52,-.242,.042,-1.054,.139,.427,-1.007,.458,-.436,.775,-.721,-.543,-.432,0,0,0],[.55,-.004,-.146,.1,-.636,.147,.017,-.221,.277,.079,-.008,-.201,.062,-.399,.154,.285,.262,.403,-.877,-.001,-.335,.438,-.99,-.054,.129,.28,.8,.52,-.249,.02,-1.054,.199,.583,-1.021,.433,-.349,.831,-.804,-.362,-.472,0,0,0],[.625,0,-.149,.108,-.801,.169,.028,-.332,.268,.079,.017,-.181,.079,-.451,.096,.303,.061,.413,-.908,-.037,-.405,.372,-.944,.109,.311,.28,.8,.52,-.258,.001,-1.054,.214,.606,-1.122,.455,-.323,.83,-.781,-.243,-.575,0,0,0],[.7,.005,-.152,.116,-.925,.196,.054,-.484,.268,.043,.077,-.156,.116,-.418,.036,.358,-.262,.373,-.89,-.023,-.421,.356,-.837,.205,.508,.28,.8,.52,-.269,-.017,-1.054,.215,.629,-1.189,.613,-.24,.753,-.813,-.21,-.543,0,0,0],[.775,.011,-.151,.123,-.938,.203,.052,-.603,.309,.008,.148,-.106,.138,-.369,.01,.41,-.559,.219,-.8,.039,-.401,.348,-.644,.21,.735,.28,.8,.52,-.283,-.033,-1.054,.209,.637,-1.201,.747,-.077,.66,-.902,-.211,-.377,0,0,0],[.85,.017,-.143,.128,-.867,.188,.007,-.6,.343,-.007,.196,-.065,.085,-.33,-.037,.441,-.709,-.034,-.704,.037,-.37,.314,-.603,.243,.76,.28,.8,.52,-.297,-.046,-1.054,.197,.626,-1.201,.811,-.048,.583,-.881,-.234,-.412,0,0,0],[.925,.022,-.125,.134,-.683,.134,-.084,-.578,.373,-.009,.187,-.021,-.015,-.305,-.084,.452,-.684,-.306,-.662,.006,-.354,.274,-.772,.201,.603,.28,.8,.52,-.31,-.059,-1.054,.181,.579,-1.201,.842,-.057,.537,-.721,-.287,-.631,0,0,0],[1,.027,-.106,.139,-.487,.053,-.164,-.549,.399,-.008,.17,.021,-.107,-.28,-.103,.464,-.727,-.311,-.613,-.023,-.372,.239,-.976,-.005,.218,.28,.8,.52,-.321,-.07,-1.054,.169,.512,-1.201,.865,.02,.502,-.378,-.328,-.866,0,0,0],[1.14,.03,-.091,.142,-.342,-.026,-.202,-.496,.413,-.008,.133,.05,-.158,-.229,-.105,.491,-.921,-.072,-.382,-.087,-.411,.211,-1,.002,-.022,.28,.8,.52,-.328,-.077,-1.054,.164,.451,-1.201,.865,.02,.502,-.22,-.277,-.935,0,0,0],[1.28,.031,-.082,.143,-.268,-.061,-.206,-.418,.401,-.023,.108,.071,-.175,-.131,-.076,.53,-.983,-.086,.163,-.17,-.425,.173,-.975,.206,-.085,.28,.8,.52,-.331,-.079,-1.048,.162,.418,-1.201,-.015,-.983,-.18,-.151,-.232,-.961,0,0,0],[1.42,.032,-.075,.144,-.212,-.08,-.204,-.339,.382,-.043,.089,.088,-.177,.079,-.026,.545,-.573,-.129,.809,-.269,-.427,.146,-.887,.451,-.096,.28,.8,.52,-.333,-.081,-1.044,.161,.389,-1.201,-.145,-.989,-.022,-.09,-.216,-.972,0,0,0],[1.613,.033,-.069,.144,-.159,-.096,-.199,-.26,.36,-.062,.072,.099,-.169,.334,.03,.438,.215,.124,.969,-.342,-.408,.143,-.794,.598,-.108,.28,.8,.52,-.322,-.071,-1.047,.161,.367,-1.201,-.145,-.989,-.022,-.04,-.244,-.969,0,0,0],[1.807,.033,-.064,.143,-.122,-.093,-.19,-.18,.328,-.083,.062,.103,-.155,.477,.085,.263,.579,.358,.732,-.375,-.384,.126,-.756,.635,-.16,.28,.8,.52,-.312,-.061,-1.046,.161,.362,-1.201,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2,.033,-.06,.142,-.093,-.079,-.18,-.106,.291,-.098,.059,.096,-.14,.532,.104,.103,.761,.372,.531,-.411,-.346,.124,-.697,.647,-.31,.28,.8,.52,-.304,-.052,-1.047,.161,.357,-1.201,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2.1,.032,-.056,.14,-.055,-.061,-.169,-.042,.256,-.104,.057,.084,-.127,.541,.109,-.01,.824,.4,.402,-.46,-.275,.131,-.561,.706,-.432,.28,.8,.52,-.297,-.042,-1.054,.161,.349,-1.157,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2.2,.031,-.051,.137,-.015,-.04,-.159,.017,.221,-.104,.06,.069,-.116,.534,.118,-.071,.775,.554,.305,-.498,-.199,.131,-.418,.681,-.601,.28,.8,.52,-.288,-.031,-1.054,.162,.34,-1.088,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2.3,.029,-.046,.133,.038,-.021,-.15,.07,.192,-.098,.063,.048,-.111,.524,.128,-.116,.671,.723,.165,-.52,-.122,.136,-.325,.578,-.748,.28,.8,.52,-.277,-.018,-1.054,.164,.329,-.976,-.145,-.989,-.022,-.008,-.636,-.771,0,0,0],[2.361,.027,-.038,.126,.156,-.015,-.139,.081,.192,-.073,.056,.029,-.124,.516,.146,-.129,.52,.854,.012,-.516,-.042,.191,-.346,.517,-.783,.28,.8,.52,-.255,.006,-.992,.167,.307,-.816,-.145,-.989,-.022,-.188,-.574,-.797,0,0,0],[2.422,.022,-.033,.116,.305,-.018,-.119,.057,.21,-.055,.05,.021,-.149,.513,.169,-.111,.374,.923,-.095,-.486,.033,.259,-.418,.532,-.736,.28,.8,.52,-.237,.027,-.825,.175,.278,-.626,-.033,-.445,-.895,-.373,-.443,-.815,0,0,0],[2.483,.018,-.037,.107,.423,-.013,-.094,.031,.215,-.047,.053,.027,-.163,.51,.192,-.084,.241,.954,-.179,-.444,.08,.317,-.587,.457,-.668,.28,.8,.52,-.241,.028,-.638,.191,.248,-.411,.08,-.557,-.826,-.508,-.393,-.766,0,0,0],[2.544,.015,-.047,.098,.514,-.001,-.076,.015,.21,-.041,.063,.033,-.168,.495,.203,-.047,.114,.967,-.226,-.373,.103,.365,-.773,.376,-.511,.28,.8,.52,-.239,.033,-.484,.226,.209,-.152,.17,-.588,-.791,-.634,-.388,-.669,0,0,0],[2.606,.012,-.057,.089,.599,.013,-.061,0,.204,-.034,.074,.039,-.174,.467,.182,.015,-.023,.982,-.19,-.307,.101,.416,-.89,.31,-.334,.28,.8,.52,-.216,.047,-.317,.227,.093,.138,.252,-.569,-.783,-.722,-.416,-.553,0,0,0],[2.667,.008,-.068,.08,.679,.029,-.047,-.013,.196,-.028,.084,.045,-.179,.426,.167,.082,-.134,.978,-.158,-.259,.094,.45,-.93,.304,-.208,.28,.8,.52,-.196,.058,-.171,.215,-.049,.57,.356,-.532,-.768,-.771,-.425,-.474,0,0,0],[2.728,.006,-.082,.071,.745,.048,-.037,-.022,.191,-.024,.096,.047,-.184,.377,.16,.148,-.239,.965,-.108,-.213,.083,.487,-.947,.307,-.097,.28,.8,.52,-.183,.075,-.15,.215,-.151,.832,.48,-.484,-.732,-.813,-.414,-.409,0,0,0],[2.789,.004,-.1,.061,.781,.07,-.034,-.024,.189,-.021,.105,.038,-.186,.329,.128,.205,-.315,.945,-.09,-.151,.073,.525,-.967,.251,.035,.28,.8,.52,-.178,.098,-.15,.207,-.232,.869,.565,-.439,-.698,-.832,-.478,-.281,0,0,0],[2.85,.002,-.123,.05,.799,.094,-.032,-.019,.186,-.022,.114,.02,-.183,.287,.047,.272,-.321,.947,-.013,-.08,.034,.545,-.97,.187,.153,.28,.8,.52,-.176,.124,-.15,.198,-.3,1.036,.6,-.401,-.692,-.812,-.554,-.186,0,0,0]],0,3),mc_l3:wp([[.1,-.004,-.167,-.011,1.083,.102,.036,.086,.155,-.031,.152,.063,-.233,.111,.187,.347,-.867,.493,-.073,-.418,-.206,.273,-.286,.956,.065,.28,.8,.52,-.17,.284,-.142,.211,-.196,.55,.928,-.354,-.119,-.3,-.305,-.904,0,0,0],[.225,-.003,-.169,-.009,1.06,.109,.01,.105,.138,-.009,.202,-.072,-.272,.197,.241,.294,-.928,.366,-.065,-.453,-.261,.118,-.4,.909,.119,.28,.8,.52,-.171,.3,-.122,.208,-.201,.55,.882,-.372,-.288,-.075,-.172,-.982,0,0,0],[.35,-.001,-.169,-.006,.981,.109,-.029,.09,.11,.008,.232,-.217,-.289,.352,.194,.211,-.893,.449,-.032,-.406,-.302,.019,-.548,.836,-.034,.28,.8,.52,-.172,.317,-.099,.202,-.208,.55,.625,-.49,-.608,.117,-.151,-.982,0,0,0],[.475,.001,-.169,-.002,.859,.11,-.066,.056,.082,.011,.245,-.336,-.262,.434,.083,.143,-.711,.619,-.334,-.342,-.3,.036,-.634,.733,-.247,.28,.8,.52,-.173,.327,-.085,.198,-.216,.55,.333,-.629,-.702,.181,-.229,-.956,0,0,0],[.6,.001,-.168,0,.654,.108,-.09,-.01,.067,-.023,.318,-.34,-.101,.418,.045,.107,-.402,.379,-.833,-.303,-.266,.135,-.709,.625,-.326,.28,.8,.52,-.173,.322,-.084,.201,-.225,.478,.203,-.877,-.435,.067,-.344,-.937,0,0,0],[.733,0,-.167,.002,.436,.111,-.105,-.111,.084,-.068,.318,-.185,.034,.41,.021,-.014,-.319,-.008,-.948,-.269,-.24,.282,-.8,.546,-.249,.28,.8,.52,-.172,.318,-.081,.208,-.239,.336,.054,-.992,-.115,-.184,-.466,-.866,0,0,0],[.867,-.001,-.167,.003,.232,.117,-.113,-.233,.126,-.091,.203,.041,.068,.412,.025,-.158,-.347,-.233,-.908,-.199,-.186,.441,-.837,.526,-.153,.28,.8,.52,-.169,.315,-.076,.214,-.258,.149,.051,-.998,-.045,-.409,-.64,-.651,0,0,0],[1,-.002,-.167,.004,.064,.127,-.119,-.329,.166,-.084,.066,.23,.029,.448,.137,-.131,-.303,-.33,-.894,-.093,-.081,.53,-.855,.504,-.119,.28,.8,.52,-.167,.313,-.075,.219,-.277,-.044,.25,-.95,-.188,-.504,-.801,-.323,0,0,0],[1.217,-.003,-.167,.006,.001,.137,-.125,-.368,.185,-.066,.027,.335,-.021,.454,.272,.073,-.255,-.115,-.96,-.01,.01,.535,-.881,.467,-.069,.28,.8,.52,-.165,.309,-.07,.222,-.289,-.165,.521,-.775,-.358,-.532,-.845,-.056,0,0,0],[1.433,-.003,-.168,.007,.037,.146,-.137,-.366,.187,-.052,.066,.366,-.043,.328,.303,.319,-.134,.281,-.95,.018,.06,.512,-.895,.445,-.016,.28,.8,.52,-.164,.306,-.067,.222,-.292,-.157,.797,-.487,-.356,-.556,-.827,.079,0,0,0],[1.65,-.003,-.168,.009,.121,.15,-.152,-.371,.177,-.049,.085,.35,-.041,.163,.271,.423,-.066,.518,-.853,.024,.083,.498,-.899,.436,.038,.28,.8,.52,-.164,.301,-.064,.222,-.29,-.073,.924,-.362,-.123,-.587,-.799,.135,0,0,0],[1.825,-.003,-.168,.012,.254,.149,-.168,-.381,.163,-.055,.069,.306,-.04,.064,.262,.373,.025,.511,-.859,.027,.089,.493,-.899,.424,.112,.28,.8,.52,-.163,.294,-.061,.222,-.286,.07,.947,-.317,.06,-.627,-.765,.148,0,0,0],[2,-.004,-.169,.016,.428,.14,-.177,-.357,.15,-.062,.062,.235,-.065,.028,.253,.284,.166,.465,-.87,.002,.091,.47,-.899,.41,.153,.28,.8,.52,-.163,.285,-.064,.221,-.284,.221,.963,-.242,.119,-.675,-.729,.113,0,0,0],[2.1,-.004,-.172,.02,.605,.127,-.173,-.269,.136,-.065,.106,.155,-.107,.043,.234,.236,.231,.396,-.889,-.064,.09,.416,-.902,.426,.074,.28,.8,.52,-.163,.276,-.066,.218,-.283,.357,.962,-.261,.083,-.711,-.703,0,0,0,0],[2.2,-.004,-.173,.022,.756,.113,-.159,-.157,.123,-.063,.186,.093,-.143,.093,.201,.24,.178,.286,-.942,-.133,.073,.356,-.879,.466,-.096,.28,.8,.52,-.163,.269,-.068,.214,-.282,.467,.915,-.403,-.023,-.696,-.694,-.187,0,0,0],[2.3,-.004,-.167,.023,.883,.096,-.131,-.081,.117,-.056,.274,.068,-.155,.135,.14,.293,.061,.231,-.971,-.178,.032,.334,-.851,.482,-.209,.28,.8,.52,-.163,.268,-.075,.211,-.278,.536,.825,-.542,-.163,-.616,-.697,-.366,0,0,0],[2.4,-.004,-.157,.021,.982,.087,-.091,-.071,.118,-.048,.32,.072,-.162,.144,.07,.355,-.009,.254,-.967,-.19,-.03,.355,-.868,.461,-.185,.28,.8,.52,-.162,.269,-.099,.21,-.27,.553,.76,-.582,-.29,-.543,-.691,-.478,0,0,0],[2.471,-.004,-.149,.016,1.047,.1,-.052,-.09,.117,-.038,.317,.074,-.184,.13,.015,.379,-.004,.345,-.939,-.171,-.094,.394,-.901,.426,-.076,.28,.8,.52,-.16,.268,-.124,.21,-.258,.55,.745,-.563,-.358,-.53,-.656,-.537,0,0,0],[2.543,-.004,-.146,.01,1.072,.137,-.02,-.1,.116,-.029,.285,.068,-.215,.115,-.028,.378,-.025,.491,-.871,-.149,-.137,.416,-.922,.387,.023,.28,.8,.52,-.16,.266,-.143,.21,-.246,.55,.724,-.562,-.399,-.55,-.614,-.567,0,0,0],[2.614,-.004,-.147,.006,1.067,.172,.002,-.092,.115,-.017,.25,.056,-.237,.123,-.077,.367,-.128,.657,-.743,-.132,-.158,.426,-.934,.346,.087,.28,.8,.52,-.161,.256,-.165,.209,-.236,.55,.652,-.575,-.494,-.571,-.588,-.573,0,0,0],[2.686,-.003,-.148,.004,1.051,.17,-.001,-.083,.124,-.005,.237,.061,-.225,.149,-.116,.357,-.227,.734,-.64,-.101,-.162,.443,-.936,.313,.16,.28,.8,.52,-.163,.25,-.153,.208,-.231,.55,.562,-.583,-.587,-.601,-.594,-.535,0,0,0],[2.757,-.002,-.149,.003,1.035,.167,-.004,-.076,.134,.008,.223,.066,-.213,.178,-.166,.342,-.294,.827,-.479,-.068,-.166,.459,-.931,.281,.233,.28,.8,.52,-.165,.244,-.148,.206,-.228,.55,.457,-.57,-.683,-.63,-.6,-.494,0,0,0],[2.829,-.002,-.151,.001,1.019,.165,-.006,-.067,.144,.019,.21,.072,-.202,.201,-.216,.319,-.325,.896,-.302,-.035,-.17,.471,-.919,.248,.305,.28,.8,.52,-.166,.237,-.149,.204,-.224,.55,.342,-.55,-.762,-.656,-.606,-.45,0,0,0],[2.9,-.002,-.151,.001,1.019,.165,-.006,-.067,.144,.019,.21,.072,-.202,.22,-.241,.312,-.411,.892,-.188,-.035,-.17,.471,-.919,.248,.305,.28,.8,.52,-.166,.237,-.149,.204,-.224,.55,.317,-.514,-.797,-.656,-.606,-.45,0,0,0]],0,3),mc_heavy:wp([[.08,0,.023,0,.012,.292,.037,-.108,.117,-.027,-.043,.041,-.003,-.045,-.181,.519,-.337,.941,.029,.05,-.21,.502,-.906,.36,.224,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.744,-.611,-.27,-.44,-.781,-.442,0,0,0],[.127,0,-.013,0,.007,.353,.032,-.06,.056,-.038,-.095,-.035,-.034,-.113,-.134,.523,-.291,.957,.001,.102,-.184,.51,-.834,.425,.353,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.782,-.617,-.09,-.58,-.756,-.304,0,0,0],[.173,0,-.065,0,-.004,.409,.02,-.036,.062,-.056,-.086,-.139,-.028,-.149,-.07,.527,-.216,.971,-.104,.155,-.152,.507,-.749,.476,.461,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.802,-.594,.059,-.688,-.714,-.129,0,0,0],[.22,0,-.115,0,-.017,.406,-.005,-.054,.133,-.056,-.015,-.277,.013,-.146,-.01,.532,-.144,.962,-.23,.207,-.114,.498,-.685,.484,.545,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.83,-.542,.133,-.732,-.68,.053,0,0,0],[.267,0,-.155,0,-.022,.329,-.033,-.115,.22,-.038,.049,-.409,.076,-.123,.049,.535,-.096,.927,-.362,.266,-.07,.478,-.662,.401,.633,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.865,-.475,.16,-.68,-.701,.216,0,0,0],[.313,0,-.178,0,-.019,.201,-.058,-.207,.283,-.004,.048,-.446,.128,-.072,.111,.512,-.101,.861,-.499,.318,-.014,.451,-.654,.168,.738,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.907,-.391,.158,-.553,-.753,.358,0,0,0],[.36,0,-.168,0,-.009,.078,-.081,-.297,.268,.034,-.006,-.345,.145,-.029,.169,.434,-.175,.753,-.634,.351,.033,.424,-.595,.243,.766,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.949,-.278,.148,-.607,-.55,.573,0,0,0],[.407,0,-.102,0,-.002,.008,-.083,-.314,.207,.05,-.061,-.284,.106,-.025,.225,.366,-.283,.579,-.765,.355,.12,.404,-.594,.32,.738,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.974,-.156,.161,-.528,-.531,.663,0,0,0],[.453,0,-.015,0,.011,-.033,-.073,-.3,.14,.057,-.084,-.225,.071,-.047,.282,.326,-.328,.348,-.878,.301,.228,.353,-.69,.371,.621,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.972,-.089,.216,-.347,-.624,.701,0,0,0],[.5,0,.03,0,.021,-.056,-.066,-.278,.07,.068,-.097,-.158,.037,-.075,.332,.286,-.313,.109,-.943,.258,.31,.324,-.742,.393,.544,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.952,-.045,.303,-.369,-.507,.779,0,0,0],[.529,0,.03,0,.028,-.066,-.06,-.252,.003,.078,-.096,-.094,.009,-.103,.371,.246,-.255,-.098,-.962,.237,.358,.321,-.802,.336,.494,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.912,-.019,.41,-.394,-.455,.799,0,0,0],[.558,0,.03,0,.035,-.067,-.055,-.233,-.058,.084,-.087,-.041,-.016,-.126,.398,.213,-.179,-.26,-.949,.218,.372,.318,-.826,.354,.439,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.859,-.002,.512,-.446,-.416,.792,0,0,0],[.588,0,.03,0,.041,-.063,-.048,-.222,-.109,.082,-.072,-.005,-.033,-.139,.41,.192,-.115,-.39,-.913,.193,.391,.321,-.861,.339,.378,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.812,.003,.583,-.513,-.379,.77,0,0,0],[.617,0,.03,0,.046,-.053,-.043,-.221,-.153,.064,-.047,-.001,-.037,-.139,.411,.177,-.085,-.488,-.869,.178,.418,.296,-.891,.35,.291,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.769,-.016,.64,-.485,-.359,.797,0,0,0],[.646,0,.03,0,.051,-.043,-.037,-.22,-.197,.045,-.021,0,-.042,-.139,.411,.164,-.062,-.58,-.812,.166,.446,.265,-.913,.352,.204,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.723,-.031,.69,-.44,-.332,.834,0,0,0],[.675,0,.03,0,.052,-.024,-.028,-.23,-.218,.027,.003,.004,-.04,-.142,.413,.148,-.06,-.632,-.772,.155,.467,.229,-.912,.33,.243,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.688,-.023,.725,-.425,-.281,.861,0,0,0],[.704,0,.03,0,.054,-.004,-.02,-.241,-.239,.008,.027,.008,-.043,-.146,.413,.134,-.058,-.681,-.73,.141,.487,.192,-.907,.307,.289,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.653,-.014,.757,-.407,-.232,.883,0,0,0],[.733,0,.03,0,.063,.016,-.009,-.251,-.231,.002,.046,.026,-.045,-.154,.423,.121,-.077,-.689,-.721,.127,.503,.164,-.9,.288,.328,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.634,.009,.773,-.447,-.173,.878,0,0,0],[.763,0,.03,0,.077,.034,.002,-.265,-.206,.002,.06,.055,-.05,-.165,.438,.095,-.086,-.665,-.742,.111,.523,.127,-.92,.257,.296,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.607,.056,.792,-.446,-.12,.887,0,0,0],[.792,0,.03,0,.09,.052,.014,-.28,-.171,.01,.071,.09,-.052,-.18,.456,.06,-.094,-.639,-.764,.094,.535,.093,-.941,.237,.24,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.601,.133,.788,-.45,-.077,.89,0,0,0],[.821,0,.03,0,.104,.07,.026,-.297,-.127,.023,.078,.13,-.052,-.192,.465,.029,-.105,-.596,-.796,.082,.537,.066,-.954,.25,.165,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.595,.197,.779,-.436,-.044,.899,0,0,0],[.85,0,.03,0,.12,.088,.038,-.312,-.076,.039,.086,.172,-.052,-.194,.461,.014,-.109,-.533,-.839,.082,.528,.069,-.959,.264,.099,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.54,.201,.817,-.38,-.061,.923,0,0,0],[.9,0,.03,0,.136,.105,.05,-.327,-.027,.056,.091,.213,-.054,-.192,.457,-.001,-.119,-.471,-.874,.086,.517,.07,-.961,.275,.021,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.483,.204,.852,-.345,-.069,.936,0,0,0],[.95,0,.03,0,.159,.121,.059,-.333,.025,.072,.077,.23,-.043,-.173,.43,.015,-.132,-.364,-.922,.113,.488,.127,-.95,.313,.004,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.433,.143,.89,-.282,-.18,.942,0,0,0],[1,0,.03,0,.183,.137,.065,-.328,.076,.088,.042,.22,-.024,-.15,.407,.077,-.114,-.198,-.974,.125,.45,.188,-.947,.319,.031,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.46,.002,.888,-.214,-.326,.921,0,0,0],[1.1,0,.03,0,.212,.149,.061,-.309,.12,.102,0,.186,-.008,-.125,.379,.172,-.085,.03,-.996,.132,.407,.289,-.955,.282,.09,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.5,-.217,.839,-.15,-.54,.828,0,0,0],[1.2,0,.03,0,.25,.16,.048,-.277,.157,.112,-.04,.145,-.005,-.11,.336,.266,-.079,.294,-.953,.135,.343,.389,-.963,.232,.139,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.549,-.401,.734,-.1,-.729,.677,0,0,0],[1.3,0,.03,0,.305,.167,.027,-.225,.187,.108,-.069,.109,-.023,-.113,.253,.377,-.132,.669,-.731,.136,.209,.492,-.964,.132,.232,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.593,-.575,.564,-.148,-.894,.424,0,0,0],[1.4,0,.03,0,.397,.162,-.008,-.119,.198,.083,-.066,.107,-.077,-.2,.098,.505,-.19,.981,-.033,.163,.05,.525,-.948,-.095,.304,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.626,-.686,.372,-.154,-.978,.14,0,0,0],[1.5,0,.03,0,.483,.154,-.049,-.002,.206,.042,-.028,.121,-.123,-.229,-.046,.499,-.321,.776,.542,.17,-.057,.522,-.895,-.362,.261,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.825,-.5,.264,-.122,-.987,-.101,0,0,0],[1.6,0,-.125,0,.476,.166,-.08,.062,.241,-.025,.041,.043,-.133,-.169,-.113,.513,-.24,.585,.775,.123,-.098,.529,-.971,-.194,.143,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,-.187,-.965,-.185,0,0,0],[1.733,0,-.264,0,.383,.205,-.103,.071,.325,-.108,.159,-.105,-.093,-.027,-.159,.527,.005,.322,.947,-.117,-.138,.521,-.887,.374,-.27,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,-.14,-.933,-.331,0,0,0],[1.867,0,-.34,0,.229,.259,-.109,.079,.444,-.143,.203,-.183,-.043,.144,-.229,.481,.435,.116,.893,-.326,-.182,.406,-.53,.793,-.3,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,-.133,-.829,-.542,0,0,0],[2,0,-.34,0,.048,.301,-.087,.105,.56,-.125,.082,-.14,-.07,.27,-.297,.378,.764,.021,.645,-.398,-.213,.316,-.38,.913,-.148,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.012,-.807,-.59,0,0,0],[2.044,0,-.34,0,-.112,.297,-.058,.124,.633,-.094,-.004,.001,-.076,.32,-.366,.262,.908,-.084,.411,-.433,-.247,.237,-.338,.941,.007,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.222,-.83,-.512,0,0,0],[2.089,0,-.34,0,-.244,.261,-.038,.127,.671,-.061,.032,.118,-.013,.332,-.42,.133,.949,-.214,.231,-.438,-.284,.177,-.377,.918,.12,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.449,-.843,-.295,0,0,0],[2.133,0,-.34,0,-.358,.214,-.025,.121,.695,-.028,.117,.196,.076,.313,-.454,-.001,.938,-.338,.078,-.422,-.324,.145,-.455,.872,.181,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.609,-.791,-.057,0,0,0],[2.178,0,-.34,0,-.444,.163,-.018,.108,.714,-.002,.183,.262,.148,.267,-.469,-.115,.891,-.453,-.042,-.392,-.357,.152,-.533,.823,.199,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.565,.461,-.684,.681,-.732,-.027,0,0,0],[2.222,0,-.34,0,-.485,.116,-.021,.091,.726,.011,.204,.303,.168,.213,-.475,-.183,.82,-.56,-.115,-.362,-.382,.164,-.594,.777,.209,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.5,.452,-.739,.737,-.676,.002,0,0,0],[2.267,0,-.34,0,-.483,.086,-.028,.074,.728,.008,.194,.307,.155,.181,-.476,-.212,.782,-.608,-.137,-.343,-.395,.175,-.629,.746,.218,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.769,-.639,.024,0,0,0],[2.311,0,-.34,0,-.449,.079,-.033,.052,.718,-.012,.186,.288,.149,.172,-.475,-.221,.788,-.605,-.114,-.341,-.388,.194,-.622,.753,.217,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.767,-.641,.034,0,0,0],[2.356,0,-.34,0,-.416,.071,-.037,.034,.705,-.032,.179,.266,.142,.164,-.474,-.23,.793,-.603,-.088,-.339,-.381,.211,-.615,.759,.214,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.765,-.643,.043,0,0,0],[2.4,0,-.34,0,-.382,.063,-.042,.013,.695,-.05,.171,.247,.135,.155,-.473,-.238,.797,-.601,-.062,-.336,-.373,.229,-.608,.765,.213,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.764,-.644,.053,0,0,0],[2.438,0,-.34,0,-.329,.06,-.032,-.012,.694,-.082,.198,.218,.142,.157,-.472,-.238,.829,-.558,.034,-.336,-.355,.256,-.589,.787,.184,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.75,-.659,.062,0,0,0],[2.475,0,-.34,0,-.276,.057,-.022,-.037,.695,-.116,.223,.19,.148,.159,-.472,-.237,.849,-.511,.133,-.334,-.336,.283,-.571,.807,.154,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.736,-.673,.073,0,0,0],[2.513,0,-.34,0,-.224,.054,-.012,-.063,.696,-.147,.249,.161,.156,.161,-.471,-.237,.855,-.463,.233,-.331,-.316,.308,-.553,.824,.123,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.724,-.685,.084,0,0,0],[2.55,0,-.34,0,-.17,.063,-.004,-.065,.675,-.152,.28,.086,.153,.179,-.473,-.22,.86,-.312,.404,-.326,-.295,.332,-.547,.833,.077,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.616,-.78,-.113,0,0,0],[2.588,0,-.34,0,-.117,.072,.004,-.066,.652,-.158,.308,.009,.149,.197,-.475,-.201,.819,-.146,.555,-.321,-.274,.355,-.542,.84,.031,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.457,-.84,-.294,0,0,0],[2.625,0,-.34,0,-.067,.078,-.009,-.037,.628,-.135,.305,-.05,.125,.262,-.469,-.125,.697,.082,.712,-.309,-.248,.384,-.551,.834,-.032,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.193,.098,-.976,.072,-.812,-.579,0,0,0],[2.663,0,-.34,0,.008,.093,-.024,.005,.592,-.112,.275,-.095,.055,.326,-.445,-.012,.47,.318,.823,-.299,-.222,.407,-.567,.818,-.093,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.109,-.041,-.993,-.171,-.734,-.657,0,0,0],[2.7,0,-.34,0,.138,.112,-.034,.031,.548,-.101,.231,-.111,-.051,.358,-.397,.135,.159,.502,.85,-.281,-.189,.436,-.584,.798,-.148,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.099,-.144,-.985,-.328,-.694,-.641,0,0,0],[2.738,0,-.34,0,.326,.122,-.04,0,.508,-.102,.188,-.091,-.148,.338,-.347,.263,-.154,.58,.8,-.264,-.16,.457,-.609,.771,-.186,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.337,-.184,-.923,-.423,-.676,-.604,0,0,0],[2.775,0,-.34,0,.481,.15,-.038,-.024,.47,-.096,.151,-.089,-.22,.307,-.311,.337,-.376,.593,.712,-.244,-.138,.475,-.64,.743,-.196,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.495,-.195,-.847,-.49,-.663,-.566,0,0,0],[2.813,0,-.302,0,.637,.177,-.041,-.048,.431,-.091,.118,-.074,-.297,.264,-.275,.398,-.576,.577,.579,-.223,-.115,.491,-.671,.713,-.201,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.64,-.186,-.746,-.542,-.66,-.52,0,0,0],[2.85,0,-.258,0,.794,.204,-.047,-.072,.394,-.088,.093,-.046,-.372,.213,-.244,.447,-.74,.532,.411,-.203,-.09,.505,-.701,.684,-.2,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.765,-.16,-.624,-.584,-.663,-.469,0,0,0]],0,3),mc_block:wp([[0,0,-.173,.011,1.154,.161,-.013,-.291,.201,.101,.072,.092,-.192,.258,-.25,.35,-.613,.783,.107,-.035,-.175,.433,-.935,-.145,.325,.28,.8,.52,-.156,.222,-.126,.19,-.247,.575,.478,-.373,-.795,-.552,-.66,-.51,0,0,0],[.077,0,-.176,.017,1.169,.162,-.011,-.284,.197,.064,.017,.075,-.229,.252,-.265,.364,-.677,.714,.177,-.063,-.153,.411,-.902,-.217,.373,.28,.8,.52,-.157,.211,-.142,.19,-.256,.575,.559,-.292,-.776,-.635,-.58,-.51,0,0,0],[.154,0,-.18,.023,1.178,.164,-.011,-.242,.196,.03,.002,.07,-.248,.268,-.286,.346,-.703,.662,.259,-.083,-.114,.42,-.865,-.255,.433,.28,.8,.52,-.146,.216,-.074,.189,-.269,.575,.545,-.25,-.8,-.753,-.47,-.46,0,0,0],[.231,.001,-.184,.031,1.183,.167,-.012,-.176,.201,.002,.013,.078,-.258,.293,-.311,.3,-.691,.616,.379,-.098,-.066,.446,-.865,-.203,.459,.28,.8,.52,-.116,.25,.103,.187,-.283,.575,.472,-.224,-.853,-.852,-.33,-.406,0,0,0],[.308,.002,-.188,.039,1.186,.17,-.014,-.115,.204,-.026,.026,.094,-.266,.32,-.329,.244,-.65,.546,.529,-.099,-.012,.478,-.882,-.077,.464,.28,.8,.52,-.08,.296,.287,.186,-.298,.575,.373,-.204,-.905,-.916,-.19,-.353,0,0,0],[.385,.003,-.195,.047,1.187,.174,-.016,-.095,.2,-.046,.015,.101,-.279,.344,-.352,.18,-.605,.392,.693,-.079,.043,.502,-.874,.059,.482,.28,.8,.52,-.051,.332,.424,.183,-.313,.576,.264,-.175,-.949,-.955,-.074,-.288,0,0,0],[.462,.005,-.204,.055,1.185,.178,-.017,-.087,.204,-.055,0,.075,-.311,.361,-.372,.118,-.507,.268,.819,-.049,.081,.491,-.835,.18,.52,.28,.8,.52,-.045,.335,.489,.178,-.33,.571,.174,-.135,-.976,-.977,-.016,-.213,0,0,0],[.538,.007,-.217,.063,1.185,.182,-.02,-.098,.214,-.063,-.019,.069,-.316,.37,-.389,.077,-.406,.22,.887,-.045,.104,.473,-.826,.252,.505,.28,.8,.52,-.049,.321,.489,.173,-.346,.553,.136,-.08,-.988,-.982,-.017,-.19,0,0,0],[.615,.008,-.229,.069,1.185,.185,-.021,-.097,.223,-.073,-.022,.051,-.323,.37,-.4,.075,-.338,.212,.917,-.052,.117,.458,-.829,.297,.475,.28,.8,.52,-.051,.309,.489,.17,-.358,.564,.116,-.088,-.989,-.981,-.035,-.189,0,0,0],[.692,.009,-.242,.076,1.184,.188,-.023,-.096,.231,-.082,-.025,.035,-.332,.364,-.408,.072,-.268,.202,.942,-.059,.131,.442,-.832,.339,.44,.28,.8,.52,-.053,.297,.489,.168,-.37,.575,.103,-.089,-.991,-.981,-.053,-.188,0,0,0],[.769,.01,-.254,.082,1.183,.19,-.024,-.094,.24,-.092,-.028,.019,-.339,.355,-.416,.07,-.199,.189,.962,-.066,.145,.425,-.835,.378,.4,.28,.8,.52,-.055,.286,.489,.166,-.381,.585,.101,-.079,-.992,-.98,-.072,-.188,0,0,0],[.846,.011,-.259,.084,1.18,.194,-.025,-.087,.246,-.103,-.029,.012,-.348,.348,-.422,.07,-.141,.167,.976,-.069,.148,.422,-.838,.383,.388,.28,.8,.52,-.055,.282,.489,.166,-.385,.606,.084,-.09,-.992,-.979,-.076,-.191,0,0,0],[.923,.011,-.264,.085,1.178,.196,-.025,-.08,.253,-.114,-.027,.006,-.356,.339,-.429,.07,-.084,.142,.986,-.072,.151,.42,-.842,.388,.375,.28,.8,.52,-.055,.279,.489,.166,-.387,.627,.074,-.094,-.993,-.978,-.081,-.194,0,0,0],[1,.011,-.268,.087,1.176,.198,-.027,-.074,.26,-.126,-.026,0,-.364,.33,-.436,.07,-.028,.114,.993,-.076,.153,.417,-.846,.392,.363,.28,.8,.52,-.055,.276,.489,.166,-.39,.648,.08,-.087,-.993,-.977,-.086,-.196,0,0,0]]),mc_hitA:wp([[.07,.003,-.167,.032,.916,.035,.077,-.034,.641,.069,.177,.015,-.274,.314,-.197,.225,-.628,.72,.296,-.072,-.121,.484,-.952,.281,.119,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.094,-.605,-.791,-.558,-.709,-.43,0,0,0],[.106,.023,-.17,.045,.906,-.121,.116,-.048,.539,.172,.412,.373,-.155,.334,-.175,.188,-.587,.651,.481,-.083,-.222,.474,-.987,.159,.028,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.082,-.585,-.807,-.392,-.695,-.603,0,0,0],[.141,.04,-.169,.033,.921,-.249,.148,.03,.33,.252,.956,.413,-.103,.357,-.182,.153,-.511,.536,.672,-.118,-.33,.391,-.986,.067,-.152,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.039,-.547,-.836,-.165,-.567,-.807,0,0,0],[.177,.062,-.16,.013,.959,-.333,.184,.055,.11,.317,1.594,-.155,.287,.373,-.189,.101,-.432,.34,.835,-.14,-.381,.308,-.939,.036,-.343,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.041,-.521,-.853,.073,-.47,-.879,0,0,0],[.213,.092,-.147,-.01,1.01,-.347,.221,.015,.069,.368,2.043,-.557,1.016,.374,-.158,.048,-.356,.224,.907,-.149,-.362,.292,-.876,-.047,-.479,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.08,-.509,-.857,.221,-.509,-.832,0,0,0],[.249,.116,-.128,-.039,1.052,-.333,.253,-.023,-.022,.358,2.154,-.821,1.379,.366,-.116,.032,-.34,.248,.907,-.167,-.31,.323,-.853,-.073,-.518,.28,.8,.52,-.172,.234,-.129,.2,-.22,.55,-.039,-.49,-.871,.245,-.634,-.733,0,0,0],[.284,.132,-.11,-.064,1.076,-.318,.272,-.033,-.07,.305,2.048,-1.06,1.407,.354,-.088,.061,-.392,.381,.838,-.193,-.247,.364,-.896,.017,-.443,.28,.8,.52,-.175,.227,-.109,.2,-.22,.55,.044,-.514,-.857,.073,-.73,-.68,0,0,0],[.32,.136,-.103,-.085,1.047,-.31,.257,-.001,-.051,.252,1.697,-1.262,1.154,.338,-.07,.094,-.421,.557,.715,-.226,-.186,.407,-.933,.128,-.336,.28,.8,.52,-.177,.222,-.059,.2,-.22,.55,.136,-.525,-.84,-.195,-.728,-.657,0,0,0],[.378,.132,-.103,-.094,.964,-.29,.224,.03,-.005,.212,1.067,-1.321,.657,.329,-.053,.097,-.409,.702,.582,-.228,-.137,.449,-.968,.169,-.184,.28,.8,.52,-.175,.218,-.027,.2,-.22,.55,.207,-.445,-.871,-.456,-.622,-.637,0,0,0],[.436,.124,-.105,-.099,.926,-.244,.218,.008,.031,.172,.467,-1.22,.196,.339,-.041,.094,-.394,.781,.485,-.227,-.132,.461,-.971,.214,-.106,.28,.8,.52,-.17,.22,-.009,.2,-.22,.55,.239,-.34,-.909,-.57,-.506,-.648,0,0,0],[.494,.114,-.111,-.106,.954,-.167,.219,-.053,.046,.117,.132,-1.089,-.07,.367,-.046,.116,-.413,.816,.405,-.23,-.153,.473,-.927,.352,-.127,.28,.8,.52,-.165,.225,-.013,.2,-.22,.55,.257,-.305,-.917,-.561,-.51,-.652,0,0,0],[.552,.098,-.119,-.108,1.01,-.077,.202,-.098,.032,.058,.112,-.961,-.168,.386,-.063,.149,-.451,.835,.317,-.234,-.186,.464,-.903,.399,-.163,.28,.8,.52,-.162,.231,-.041,.2,-.22,.55,.274,-.348,-.897,-.506,-.533,-.678,0,0,0],[.61,.078,-.13,-.101,1.046,-.002,.159,-.088,.011,.027,.176,-.824,-.229,.395,-.091,.194,-.485,.843,.232,-.241,-.221,.445,-.858,.484,-.171,.28,.8,.52,-.165,.239,-.134,.2,-.22,.55,.281,-.439,-.853,-.431,-.547,-.718,0,0,0],[.668,.06,-.139,-.09,1.017,.028,.11,-.049,.002,.027,.219,-.663,-.247,.395,-.129,.224,-.499,.847,.184,-.217,-.242,.446,-.852,.508,-.126,.28,.8,.52,-.168,.24,-.143,.2,-.22,.55,.235,-.536,-.811,-.403,-.566,-.72,0,0,0],[.726,.045,-.146,-.08,.954,.051,.077,-.038,-.031,.016,.221,-.456,-.239,.387,-.174,.229,-.483,.862,.154,-.166,-.245,.466,-.89,.454,-.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.126,-.621,-.774,-.45,-.579,-.679,0,0,0],[.784,.034,-.154,-.067,.915,.106,.068,-.071,-.087,-.018,.194,-.233,-.232,.361,-.213,.23,-.46,.878,.131,-.111,-.234,.487,-.923,.383,.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.029,-.661,-.749,-.507,-.605,-.614,0,0,0],[.842,.026,-.154,-.05,.925,.119,.046,-.08,-.027,-.007,.18,-.151,-.212,.339,-.23,.244,-.472,.874,.112,-.08,-.217,.501,-.94,.32,.117,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.047,-.635,-.771,-.563,-.613,-.555,0,0,0],[.9,.017,-.153,-.033,.933,.133,.025,-.09,.034,.003,.163,-.068,-.192,.316,-.247,.256,-.48,.873,.088,-.048,-.198,.512,-.944,.262,.2,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.067,-.609,-.79,-.608,-.625,-.49,0,0,0]],0,1),mc_hitB:wp([[.07,.02,-.132,-.034,.88,.255,-.052,-.1,.276,0,.172,-.311,-.384,.323,-.216,.142,-.39,.79,.474,.054,-.042,.41,-.663,.315,.679,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.165,-.338,-.926,-.828,-.557,-.069,0,0,0],[.101,.02,-.117,-.055,.808,.339,-.062,-.071,.331,-.001,.194,-.337,-.409,.336,-.187,.1,-.352,.771,.53,.102,.012,.381,-.379,.482,.79,.28,.8,.52,-.168,.233,-.135,.201,-.22,.555,.177,-.256,-.95,-.906,-.369,.208,0,0,0],[.133,.017,-.099,-.071,.8,.41,-.085,-.057,.375,.006,.403,-.165,-.209,.347,-.161,.122,-.395,.808,.437,.118,.042,.365,-.218,.566,.795,.28,.8,.52,-.157,.194,-.046,.201,-.22,.58,.253,-.206,-.945,-.943,-.148,.298,0,0,0],[.164,.013,-.088,-.077,.889,.419,-.128,-.06,.412,.014,.723,.188,.031,.344,-.139,.215,-.482,.839,.251,.118,.053,.384,-.254,.587,.769,.28,.8,.52,-.155,.167,-.014,.2,-.22,.6,.41,-.185,-.893,-.969,-.018,.248,0,0,0],[.195,.011,-.09,-.074,.996,.372,-.165,-.068,.445,.024,.9,.48,.054,.306,-.138,.321,-.503,.853,.138,.092,.055,.42,-.394,.601,.695,.28,.8,.52,-.163,.156,-.075,.2,-.22,.606,.587,-.181,-.789,-.989,-.03,.144,0,0,0],[.226,.012,-.102,-.067,1.084,.322,-.187,-.079,.475,.033,.97,.625,.026,.25,-.154,.406,-.482,.872,.081,.055,.049,.452,-.537,.608,.585,.28,.8,.52,-.167,.154,-.11,.2,-.22,.601,.711,-.22,-.668,-.989,-.139,.048,0,0,0],[.258,.01,-.116,-.06,1.138,.307,-.206,-.085,.506,.039,1.051,.653,.036,.206,-.175,.454,-.458,.887,.054,.034,.038,.481,-.626,.593,.506,.28,.8,.52,-.171,.151,-.16,.2,-.22,.586,.719,-.342,-.605,-.976,-.219,-.007,0,0,0],[.289,.007,-.132,-.056,1.158,.305,-.214,-.082,.531,.029,1.141,.603,.054,.171,-.198,.478,-.427,.903,.039,.022,.031,.499,-.675,.586,.449,.28,.8,.52,-.174,.149,-.187,.2,-.22,.558,.659,-.478,-.58,-.961,-.274,-.035,0,0,0],[.32,.004,-.147,-.053,1.135,.308,-.199,-.08,.559,.015,1.186,.507,.104,.148,-.217,.482,-.383,.923,.032,.026,.029,.511,-.694,.588,.417,.28,.8,.52,-.175,.15,-.196,.2,-.22,.55,.568,-.584,-.58,-.945,-.327,-.024,0,0,0],[.356,0,-.158,-.054,1.093,.331,-.171,-.088,.589,-.017,1.206,.418,.188,.136,-.234,.472,-.359,.933,.035,.05,.025,.522,-.69,.596,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.492,-.633,-.598,-.923,-.383,.025,0,0,0],[.393,-.002,-.162,-.057,1.067,.349,-.152,-.093,.606,-.043,1.178,.39,.205,.127,-.245,.467,-.337,.94,.053,.071,.016,.526,-.682,.615,.396,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.452,-.653,-.607,-.897,-.439,.057,0,0,0],[.429,-.003,-.161,-.06,1.055,.35,-.142,-.092,.606,-.062,1.104,.399,.148,.119,-.251,.467,-.318,.945,.074,.07,-.009,.533,-.696,.609,.38,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.431,-.665,-.61,-.875,-.484,.026,0,0,0],[.465,-.005,-.16,-.064,1.041,.35,-.132,-.092,.605,-.083,1.031,.41,.09,.111,-.256,.467,-.299,.95,.095,.072,-.033,.538,-.707,.605,.367,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.409,-.677,-.612,-.85,-.526,-.007,0,0,0],[.501,-.006,-.16,-.068,1.029,.351,-.122,-.091,.605,-.101,.961,.427,.033,.103,-.262,.466,-.28,.953,.116,.076,-.058,.542,-.714,.603,.357,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.387,-.687,-.615,-.824,-.565,-.042,0,0,0],[.538,-.007,-.157,-.07,1.019,.345,-.11,-.089,.591,-.111,.878,.458,-.027,.097,-.269,.469,-.268,.955,.128,.066,-.082,.538,-.743,.545,.389,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.368,-.694,-.619,-.813,-.575,-.095,0,0,0],[.574,-.008,-.154,-.072,1.01,.338,-.098,-.084,.574,-.122,.8,.493,-.086,.09,-.274,.47,-.255,.957,.139,.056,-.105,.532,-.772,.483,.414,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.349,-.699,-.624,-.799,-.582,-.15,0,0,0],[.61,-.008,-.148,-.068,1.001,.322,-.08,-.08,.533,-.109,.701,.516,-.104,.095,-.279,.466,-.259,.958,.126,.044,-.121,.524,-.817,.397,.418,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.331,-.699,-.634,-.764,-.611,-.206,0,0,0],[.646,-.008,-.146,-.061,.994,.304,-.063,-.075,.488,-.092,.595,.485,-.087,.107,-.283,.461,-.281,.953,.115,.033,-.13,.515,-.853,.321,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.346,-.68,-.647,-.727,-.637,-.256,0,0,0],[.683,-.007,-.145,-.055,.986,.288,-.052,-.076,.452,-.075,.462,.401,-.068,.124,-.285,.452,-.311,.946,.09,.025,-.135,.507,-.881,.254,.4,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.381,-.643,-.664,-.692,-.66,-.291,0,0,0],[.719,-.007,-.145,-.049,.981,.274,-.046,-.08,.415,-.059,.324,.295,-.063,.14,-.284,.435,-.328,.941,.084,.017,-.138,.5,-.899,.209,.385,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.406,-.607,-.683,-.663,-.677,-.319,0,0,0],[.755,-.006,-.146,-.043,.976,.258,-.04,-.084,.383,-.047,.256,.241,-.065,.155,-.285,.425,-.35,.935,.058,.011,-.14,.496,-.908,.195,.371,.28,.8,.52,-.175,.159,-.178,.2,-.22,.55,.388,-.6,-.7,-.648,-.683,-.336,0,0,0],[.791,-.005,-.146,-.037,.972,.244,-.037,-.088,.348,-.034,.187,.187,-.073,.168,-.285,.414,-.374,.927,.034,.006,-.141,.491,-.916,.182,.357,.28,.8,.52,-.176,.169,-.185,.2,-.22,.55,.369,-.593,-.716,-.633,-.689,-.354,0,0,0],[.828,-.004,-.147,-.031,.969,.23,-.031,-.091,.315,-.022,.119,.135,-.082,.181,-.286,.403,-.398,.917,.011,0,-.143,.487,-.924,.169,.342,.28,.8,.52,-.176,.179,-.192,.2,-.22,.55,.35,-.586,-.731,-.617,-.694,-.371,0,0,0],[.864,-.003,-.148,-.025,.965,.216,-.027,-.096,.282,-.013,.112,.124,-.09,.198,-.284,.386,-.412,.911,0,-.001,-.145,.488,-.924,.175,.34,.28,.8,.52,-.173,.21,-.171,.2,-.22,.55,.309,-.589,-.747,-.621,-.689,-.373,0,0,0],[.9,-.003,-.148,-.02,.96,.202,-.023,-.098,.249,-.006,.108,.113,-.098,.213,-.282,.37,-.426,.905,-.01,-.001,-.146,.49,-.924,.181,.338,.28,.8,.52,-.17,.24,-.151,.2,-.22,.55,.269,-.591,-.761,-.626,-.683,-.376,0,0,0]],0,1),mc_hardA:wp([[.05,.005,-.173,.045,.901,-.02,.119,0,.855,.088,.198,-.022,-.328,.314,-.197,.225,-.628,.72,.296,-.072,-.121,.484,-.952,.281,.119,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.094,-.605,-.791,-.558,-.709,-.43,0,0,0],[.075,.033,-.178,.065,.886,-.245,.175,-.021,.708,.237,.536,.494,-.156,.334,-.175,.188,-.587,.651,.481,-.083,-.222,.474,-.987,.159,.028,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.082,-.585,-.807,-.392,-.695,-.603,0,0,0],[.1,.057,-.176,.047,.907,-.43,.221,.092,.407,.353,1.32,.551,-.081,.357,-.182,.153,-.511,.536,.672,-.118,-.33,.391,-.986,.067,-.152,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.039,-.547,-.836,-.165,-.567,-.807,0,0,0],[.125,.089,-.164,.019,.962,-.55,.273,.127,.09,.446,2.238,-.266,.481,.373,-.189,.101,-.432,.34,.835,-.14,-.381,.308,-.939,.036,-.343,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.041,-.521,-.853,.073,-.47,-.879,0,0,0],[.15,.133,-.145,-.014,1.036,-.57,.326,.071,.031,.519,2.886,-.845,1.53,.374,-.158,.048,-.356,.224,.907,-.149,-.362,.292,-.876,-.047,-.479,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.08,-.509,-.857,.221,-.509,-.832,0,0,0],[.175,.168,-.117,-.056,1.096,-.55,.372,.016,-.1,.506,3.046,-1.225,2.053,.366,-.116,.032,-.34,.248,.907,-.167,-.31,.323,-.853,-.073,-.518,.28,.8,.52,-.172,.234,-.129,.2,-.22,.55,-.039,-.49,-.871,.245,-.634,-.733,0,0,0],[.2,.189,-.092,-.092,1.13,-.528,.399,.001,-.169,.428,2.893,-1.569,2.093,.354,-.088,.061,-.392,.381,.838,-.193,-.247,.364,-.896,.017,-.443,.28,.8,.52,-.175,.227,-.109,.2,-.22,.55,.044,-.514,-.857,.073,-.73,-.68,0,0,0],[.27,.196,-.082,-.123,1.089,-.517,.378,.047,-.141,.352,2.387,-1.86,1.729,.338,-.07,.094,-.421,.557,.715,-.226,-.186,.407,-.933,.128,-.336,.28,.8,.52,-.177,.222,-.059,.2,-.22,.55,.136,-.525,-.84,-.195,-.728,-.657,0,0,0],[.34,.19,-.08,-.135,.97,-.488,.33,.091,-.075,.294,1.481,-1.945,1.013,.329,-.053,.097,-.409,.702,.582,-.228,-.137,.449,-.968,.169,-.184,.28,.8,.52,-.175,.218,-.027,.2,-.22,.55,.207,-.445,-.871,-.456,-.622,-.637,0,0,0],[.41,.179,-.084,-.143,.915,-.422,.322,.06,-.023,.237,.616,-1.8,.349,.339,-.041,.094,-.394,.781,.485,-.227,-.132,.461,-.971,.214,-.106,.28,.8,.52,-.17,.22,-.009,.2,-.22,.55,.239,-.34,-.909,-.57,-.506,-.648,0,0,0],[.48,.165,-.093,-.153,.955,-.311,.324,-.028,-.002,.158,.134,-1.611,-.034,.367,-.046,.116,-.413,.816,.405,-.23,-.153,.473,-.927,.352,-.127,.28,.8,.52,-.165,.225,-.013,.2,-.22,.55,.257,-.305,-.917,-.561,-.51,-.652,0,0,0],[.533,.142,-.104,-.156,1.036,-.182,.298,-.093,-.021,.074,.105,-1.427,-.175,.386,-.063,.149,-.451,.835,.317,-.234,-.186,.464,-.903,.399,-.163,.28,.8,.52,-.162,.231,-.041,.2,-.22,.55,.274,-.348,-.897,-.506,-.533,-.678,0,0,0],[.585,.112,-.119,-.145,1.087,-.074,.237,-.079,-.052,.028,.197,-1.229,-.262,.395,-.091,.194,-.485,.843,.232,-.241,-.221,.445,-.858,.484,-.171,.28,.8,.52,-.165,.239,-.134,.2,-.22,.55,.281,-.439,-.853,-.431,-.547,-.718,0,0,0],[.638,.086,-.133,-.13,1.045,-.031,.166,-.022,-.065,.029,.259,-.997,-.288,.395,-.129,.224,-.499,.847,.184,-.217,-.242,.446,-.852,.508,-.126,.28,.8,.52,-.168,.24,-.143,.2,-.22,.55,.235,-.536,-.811,-.403,-.566,-.72,0,0,0],[.69,.065,-.144,-.115,.955,.004,.119,-.006,-.113,.013,.262,-.7,-.277,.387,-.174,.229,-.483,.862,.154,-.166,-.245,.466,-.89,.454,-.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.126,-.621,-.774,-.45,-.579,-.679,0,0,0],[.742,.049,-.155,-.096,.899,.082,.105,-.054,-.193,-.036,.223,-.378,-.267,.361,-.213,.23,-.46,.878,.131,-.111,-.234,.487,-.923,.383,.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.029,-.661,-.749,-.507,-.605,-.614,0,0,0],[.795,.037,-.154,-.072,.914,.101,.074,-.067,-.107,-.02,.203,-.26,-.238,.339,-.23,.244,-.472,.874,.112,-.08,-.217,.501,-.94,.32,.117,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.047,-.635,-.771,-.563,-.613,-.555,0,0,0],[.848,.025,-.154,-.048,.924,.122,.044,-.081,-.019,-.006,.178,-.141,-.209,.316,-.247,.256,-.48,.873,.088,-.048,-.198,.512,-.944,.262,.2,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.067,-.609,-.79,-.608,-.625,-.49,0,0,0],[.9,.012,-.153,-.024,.937,.14,.013,-.096,.068,.008,.154,-.021,-.181,.293,-.263,.266,-.483,.873,.061,-.018,-.176,.515,-.934,.21,.288,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.089,-.583,-.808,-.643,-.639,-.423,0,0,0]],0,1),mc_hardB:wp([[.05,.025,-.126,-.044,.86,.281,-.061,-.097,.31,-.007,.184,-.426,-.449,.323,-.216,.142,-.39,.79,.474,.054,-.042,.41,-.663,.315,.679,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.165,-.338,-.926,-.828,-.557,-.069,0,0,0],[.071,.026,-.106,-.07,.768,.389,-.075,-.06,.381,-.008,.212,-.458,-.481,.336,-.187,.1,-.352,.771,.53,.102,.012,.381,-.379,.482,.79,.28,.8,.52,-.168,.233,-.135,.201,-.22,.555,.177,-.256,-.95,-.906,-.369,.208,0,0,0],[.093,.021,-.084,-.091,.758,.48,-.104,-.042,.436,0,.48,-.238,-.224,.347,-.161,.122,-.395,.808,.437,.118,.042,.365,-.218,.566,.795,.28,.8,.52,-.157,.194,-.046,.201,-.22,.58,.253,-.206,-.945,-.943,-.148,.298,0,0,0],[.114,.016,-.069,-.099,.871,.492,-.159,-.047,.483,.011,.889,.213,.082,.344,-.139,.215,-.482,.839,.251,.118,.053,.384,-.254,.587,.769,.28,.8,.52,-.155,.167,-.014,.2,-.22,.6,.41,-.185,-.893,-.969,-.018,.248,0,0,0],[.136,.014,-.073,-.095,1.008,.432,-.206,-.056,.526,.024,1.116,.587,.112,.306,-.138,.321,-.503,.853,.138,.092,.055,.42,-.394,.601,.695,.28,.8,.52,-.163,.156,-.075,.2,-.22,.606,.587,-.181,-.789,-.989,-.03,.144,0,0,0],[.157,.015,-.088,-.085,1.121,.367,-.234,-.07,.564,.036,1.206,.772,.076,.25,-.154,.406,-.482,.872,.081,.055,.049,.452,-.537,.608,.585,.28,.8,.52,-.167,.154,-.11,.2,-.22,.601,.711,-.22,-.668,-.989,-.139,.048,0,0,0],[.179,.013,-.106,-.077,1.19,.348,-.258,-.078,.604,.043,1.31,.808,.089,.206,-.175,.454,-.458,.887,.054,.034,.038,.481,-.626,.593,.506,.28,.8,.52,-.171,.151,-.16,.2,-.22,.586,.719,-.342,-.605,-.976,-.219,-.007,0,0,0],[.2,.009,-.127,-.071,1.216,.346,-.268,-.074,.636,.03,1.425,.744,.112,.171,-.198,.478,-.427,.903,.039,.022,.031,.499,-.675,.586,.449,.28,.8,.52,-.174,.149,-.187,.2,-.22,.558,.659,-.478,-.58,-.961,-.274,-.035,0,0,0],[.256,.005,-.146,-.068,1.186,.349,-.25,-.071,.672,.012,1.483,.622,.176,.148,-.217,.482,-.383,.923,.032,.026,.029,.511,-.694,.588,.417,.28,.8,.52,-.175,.15,-.196,.2,-.22,.55,.568,-.584,-.58,-.945,-.327,-.024,0,0,0],[.312,.001,-.159,-.069,1.133,.379,-.214,-.082,.71,-.028,1.508,.508,.283,.136,-.234,.472,-.359,.933,.035,.05,.025,.522,-.69,.596,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.492,-.633,-.598,-.923,-.383,.025,0,0,0],[.368,-.002,-.164,-.073,1.099,.401,-.19,-.088,.732,-.062,1.472,.471,.306,.127,-.245,.467,-.337,.94,.053,.071,.016,.526,-.682,.615,.396,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.452,-.653,-.607,-.897,-.439,.057,0,0,0],[.424,-.004,-.163,-.077,1.084,.403,-.176,-.087,.732,-.087,1.378,.484,.232,.119,-.251,.467,-.318,.945,.074,.07,-.009,.533,-.696,.609,.38,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.431,-.665,-.61,-.875,-.484,.026,0,0,0],[.48,-.006,-.163,-.082,1.066,.403,-.164,-.087,.731,-.113,1.283,.498,.158,.111,-.256,.467,-.299,.95,.095,.072,-.033,.538,-.707,.605,.367,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.409,-.677,-.612,-.85,-.526,-.007,0,0,0],[.511,-.007,-.162,-.087,1.051,.404,-.151,-.086,.731,-.137,1.194,.52,.086,.103,-.262,.466,-.28,.953,.116,.076,-.058,.542,-.714,.603,.357,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.387,-.687,-.615,-.824,-.565,-.042,0,0,0],[.543,-.009,-.158,-.089,1.038,.396,-.135,-.083,.713,-.149,1.088,.559,.008,.097,-.269,.469,-.268,.955,.128,.066,-.082,.538,-.743,.545,.389,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.368,-.694,-.619,-.813,-.575,-.095,0,0,0],[.574,-.01,-.154,-.092,1.027,.388,-.12,-.077,.692,-.163,.988,.603,-.067,.09,-.274,.47,-.255,.957,.139,.056,-.105,.532,-.772,.483,.414,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.349,-.699,-.624,-.799,-.582,-.15,0,0,0],[.606,-.01,-.147,-.087,1.015,.368,-.098,-.071,.639,-.146,.862,.633,-.091,.095,-.279,.466,-.259,.958,.126,.044,-.121,.524,-.817,.397,.418,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.331,-.699,-.634,-.764,-.611,-.206,0,0,0],[.637,-.01,-.144,-.079,1.005,.344,-.076,-.066,.581,-.125,.726,.593,-.069,.107,-.283,.461,-.281,.953,.115,.033,-.13,.515,-.853,.321,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.346,-.68,-.647,-.727,-.637,-.256,0,0,0],[.669,-.009,-.143,-.071,.996,.324,-.062,-.066,.535,-.103,.555,.485,-.044,.124,-.285,.452,-.311,.946,.09,.025,-.135,.507,-.881,.254,.4,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.381,-.643,-.664,-.692,-.66,-.291,0,0,0],[.7,-.009,-.143,-.063,.989,.306,-.053,-.072,.489,-.083,.379,.35,-.038,.14,-.284,.435,-.328,.941,.084,.017,-.138,.5,-.899,.209,.385,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.406,-.607,-.683,-.663,-.677,-.319,0,0,0],[.731,-.008,-.144,-.055,.983,.286,-.047,-.076,.447,-.066,.292,.281,-.041,.155,-.285,.425,-.35,.935,.058,.011,-.14,.496,-.908,.195,.371,.28,.8,.52,-.175,.159,-.178,.2,-.22,.55,.388,-.6,-.7,-.648,-.683,-.336,0,0,0],[.763,-.007,-.145,-.047,.978,.268,-.042,-.082,.402,-.05,.203,.212,-.05,.168,-.285,.414,-.374,.927,.034,.006,-.141,.491,-.916,.182,.357,.28,.8,.52,-.176,.169,-.185,.2,-.22,.55,.369,-.593,-.716,-.633,-.689,-.354,0,0,0],[.794,-.006,-.145,-.04,.973,.25,-.035,-.085,.359,-.035,.117,.146,-.062,.181,-.286,.403,-.398,.917,.011,0,-.143,.487,-.924,.169,.342,.28,.8,.52,-.176,.179,-.192,.2,-.22,.55,.35,-.586,-.731,-.617,-.694,-.371,0,0,0],[.826,-.004,-.146,-.032,.968,.232,-.03,-.091,.318,-.024,.108,.131,-.072,.198,-.284,.386,-.412,.911,0,-.001,-.145,.488,-.924,.175,.34,.28,.8,.52,-.173,.21,-.171,.2,-.22,.55,.309,-.589,-.747,-.621,-.689,-.373,0,0,0],[.857,-.003,-.147,-.025,.963,.214,-.025,-.095,.276,-.014,.102,.117,-.082,.213,-.282,.37,-.426,.905,-.01,-.001,-.146,.49,-.924,.181,.338,.28,.8,.52,-.17,.24,-.151,.2,-.22,.55,.269,-.591,-.761,-.626,-.683,-.376,0,0,0],[.889,-.002,-.149,-.016,.96,.196,-.023,-.101,.236,.001,.113,.113,-.1,.233,-.28,.341,-.448,.894,-.004,.001,-.148,.495,-.922,.18,.344,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.218,-.584,-.782,-.637,-.675,-.372,0,0,0],[.92,-.001,-.151,-.008,.956,.178,-.022,-.106,.195,.011,.12,.105,-.128,.252,-.279,.308,-.465,.885,.012,.005,-.149,.5,-.916,.173,.361,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.165,-.572,-.804,-.653,-.665,-.363,0,0,0]],0,1),mc_death:wp([[0,.033,-.142,-.162,.62,-.273,.048,-.069,.26,-.099,.48,.628,-.027,.275,-.262,.369,-.939,.228,.256,-.109,-.176,.459,-.981,.067,.18,.28,.8,.52,-.195,.139,-.007,.199,-.243,-.066,.725,.009,-.688,-.619,-.572,-.538,0,0,0],[.031,.044,-.122,-.189,.645,-.281,.068,-.096,.093,-.095,.503,.387,-.036,.241,-.081,.488,-.932,-.362,.004,-.178,-.341,.349,-.974,.228,-.007,.28,.8,.52,-.202,-.019,.075,.199,-.243,-.067,.832,.226,-.507,-.41,-.395,-.822,0,0,0],[.063,.051,-.107,-.209,.662,-.252,.07,-.097,-.029,-.061,.519,-.008,.016,.251,.119,.428,-.655,-.752,.072,-.226,-.461,.131,-.93,.351,-.104,.28,.8,.52,-.209,-.145,.139,.199,-.243,-.067,.741,.275,-.612,-.063,-.153,-.986,0,0,0],[.094,.057,-.097,-.228,.682,-.22,.069,-.092,-.112,-.017,.56,-.381,.074,.266,.284,.279,-.372,-.856,.359,-.148,-.503,-.171,-.901,.316,-.297,.28,.8,.52,-.209,-.169,.16,.199,-.243,-.067,.652,.124,-.748,.29,.132,-.948,0,0,0],[.125,.062,-.089,-.246,.701,-.19,.065,-.082,-.164,.029,.616,-.692,.136,.273,.368,.204,-.17,-.752,.637,.02,-.451,-.317,-.818,.28,-.502,.28,.8,.52,-.209,-.17,.152,.199,-.243,-.067,.643,-.053,-.764,.503,.349,-.791,0,0,0],[.156,.066,-.083,-.264,.713,-.172,.062,-.069,-.18,.064,.672,-.883,.181,.294,.392,.15,-.176,-.504,.846,.056,-.453,-.309,-.744,.275,-.609,.28,.8,.52,-.209,-.17,.136,.199,-.243,-.067,.706,-.28,-.65,.649,.315,-.693,0,0,0],[.188,.07,-.083,-.28,.715,-.172,.062,-.063,-.142,.073,.68,-.877,.159,.321,.364,.141,-.305,-.301,.903,-.035,-.49,-.251,-.723,.266,-.638,.28,.8,.52,-.209,-.171,.13,.199,-.243,-.067,.678,-.348,-.647,.604,.179,-.777,0,0,0],[.219,.073,-.084,-.295,.716,-.176,.062,-.056,-.094,.077,.676,-.797,.114,.34,.328,.143,-.442,-.135,.887,-.122,-.483,-.141,-.75,.215,-.626,.28,.8,.52,-.208,-.171,.128,.199,-.243,-.067,.638,-.366,-.677,.492,.042,-.87,0,0,0],[.25,.075,-.087,-.31,.721,-.183,.071,-.051,-.04,.075,.672,-.685,.064,.341,.303,.166,-.559,-.018,.829,-.172,-.469,-.055,-.795,.198,-.573,.28,.8,.52,-.208,-.172,.127,.198,-.243,-.067,.641,-.348,-.684,.387,-.059,-.92,0,0,0],[.281,.078,-.091,-.325,.733,-.193,.09,-.045,.023,.069,.678,-.539,.014,.324,.286,.21,-.671,.038,.74,-.205,-.462,-.002,-.839,.229,-.494,.28,.8,.52,-.208,-.171,.127,.198,-.243,-.067,.688,-.293,-.664,.289,-.122,-.95,0,0,0],[.313,.081,-.096,-.34,.744,-.202,.107,-.04,.085,.061,.691,-.392,-.034,.302,.27,.251,-.759,.104,.643,-.231,-.453,.052,-.872,.266,-.411,.28,.8,.52,-.208,-.171,.128,.198,-.243,-.067,.737,-.237,-.633,.185,-.178,-.966,0,0,0],[.344,.083,-.104,-.357,.762,-.208,.128,-.037,.141,.051,.716,-.25,-.078,.271,.259,.292,-.826,.155,.542,-.252,-.437,.094,-.884,.311,-.347,.28,.8,.52,-.209,-.171,.135,.198,-.242,-.067,.796,-.181,-.577,.101,-.23,-.968,0,0,0],[.375,.084,-.115,-.377,.787,-.21,.151,-.036,.191,.038,.75,-.111,-.123,.229,.253,.333,-.88,.187,.437,-.271,-.416,.126,-.881,.362,-.305,.28,.8,.52,-.21,-.17,.151,.198,-.242,-.067,.859,-.123,-.496,.037,-.276,-.96,0,0,0],[.406,.085,-.131,-.399,.812,-.213,.177,-.041,.224,.026,.783,-.002,-.16,.182,.248,.366,-.917,.217,.335,-.288,-.395,.156,-.868,.42,-.266,.28,.8,.52,-.21,-.17,.153,.199,-.242,-.059,.912,-.073,-.404,-.027,-.315,-.949,0,0,0],[.438,.085,-.156,-.427,.837,-.221,.208,-.055,.231,.014,.811,.062,-.186,.134,.248,.391,-.94,.242,.24,-.307,-.376,.185,-.842,.485,-.237,.28,.8,.52,-.209,-.171,.135,.198,-.241,-.035,.952,-.034,-.305,-.085,-.35,-.933,0,0,0],[.469,.086,-.199,-.466,.861,-.238,.249,-.075,.222,-.001,.833,.092,-.202,.091,.249,.406,-.95,.269,.157,-.325,-.358,.213,-.807,.54,-.24,.28,.8,.52,-.207,-.173,.084,.198,-.241,-.001,.977,-.009,-.214,-.106,-.406,-.908,0,0,0],[.5,.09,-.25,-.51,.881,-.269,.303,-.089,.227,-.017,.858,.105,-.207,.058,.252,.416,-.948,.306,.09,-.346,-.343,.233,-.767,.587,-.257,.28,.8,.52,-.205,-.174,-.058,.198,-.24,.013,.991,-.002,-.137,-.106,-.458,-.883,0,0,0],[.531,.095,-.312,-.562,.9,-.317,.376,-.093,.261,-.037,.889,.1,-.199,.037,.256,.422,-.934,.354,.044,-.363,-.332,.243,-.741,.62,-.259,.28,.8,.52,-.203,-.174,-.139,.203,-.241,-.198,.997,-.009,-.081,-.133,-.467,-.874,0,0,0],[.563,.099,-.394,-.629,.916,-.395,.476,-.082,.328,-.066,.931,.067,-.169,.036,.254,.428,-.905,.423,.03,-.374,-.318,.252,-.726,.642,-.246,.28,.8,.52,-.201,-.169,-.21,.222,-.224,-.494,.997,-.037,-.062,-.221,-.415,-.883,0,0,0],[.594,.1,-.497,-.715,.945,-.514,.615,-.056,.436,-.117,.998,.065,-.127,.046,.248,.436,-.864,.502,.038,-.372,-.306,.269,-.724,.656,-.213,.28,.8,.52,-.203,-.166,-.355,.25,-.233,-.749,.995,-.072,-.064,-.342,-.325,-.882,0,0,0],[.625,.094,-.629,-.825,1.044,-.698,.845,-.02,.577,-.167,1.133,.138,-.071,.098,.226,.45,-.822,.561,.098,-.351,-.31,.285,-.741,.659,-.131,.28,.8,.52,-.203,-.164,-.406,.279,-.243,-.946,.979,-.141,-.144,-.428,-.26,-.865,0,0,0],[.656,.087,-.743,-.942,1.279,-.875,1.194,.003,.709,-.188,1.376,.271,.02,.17,.183,.482,-.78,.6,.176,-.325,-.328,.288,-.767,.641,-.032,.28,.8,.52,-.185,-.2,-.317,.305,-.262,-1.088,.933,-.224,-.281,-.494,-.199,-.847,0,0,0],[.688,.071,-.735,-1.028,1.603,-.987,1.549,-.126,.509,.08,1.634,.123,.353,.362,.063,.411,-.576,.714,.399,-.251,-.45,.186,-.766,.525,.37,.28,.8,.52,-.189,-.282,-.235,.265,-.268,-1.237,.627,-.333,-.705,-.576,-.007,-.818,0,0,0],[.719,.043,-.736,-1.082,1.748,-1.086,1.744,-.258,.313,.208,1.941,-.443,.965,.509,.051,.207,-.13,.905,.405,-.253,-.463,.13,-.617,.404,.675,.28,.8,.52,-.233,-.344,-.249,.224,-.276,-1.234,.294,-.42,-.858,-.782,.257,-.567,0,0,0],[.75,.011,-.737,-1.129,1.813,-1.136,1.859,-.41,.171,.234,2.332,-.688,1.404,.547,.046,-.055,.169,.985,-.038,-.336,-.433,.064,-.409,.287,.866,.28,.8,.52,-.29,-.408,-.267,.179,-.286,-1.205,.294,-.42,-.858,-.801,.563,-.201,0,0,0],[.781,-.015,-.738,-1.154,1.888,-1.176,1.958,-.429,.243,.266,2.424,-.623,1.408,.536,.069,-.11,.085,.964,-.251,-.362,-.414,.048,-.149,.14,.979,.28,.8,.52,-.345,-.441,-.425,.131,-.296,-1.198,.294,-.42,-.858,-.767,.641,.029,0,0,0],[.813,-.032,-.739,-1.169,1.994,-1.237,2.093,-.366,.297,.282,2.529,-.559,1.389,.535,.115,-.072,-.049,.959,-.278,-.375,-.404,.014,-.127,.1,.987,.28,.8,.52,-.401,-.463,-.783,.078,-.308,-1.257,-.034,-.342,-.939,-.746,.664,.057,0,0,0],[.844,-.04,-.74,-1.178,2.209,-1.299,2.337,-.221,.34,.263,2.759,-.599,1.596,.529,.156,-.016,-.154,.944,-.292,-.379,-.4,.022,-.197,.199,.96,.28,.8,.52,-.436,-.461,-.933,.012,-.33,-1.438,.082,-.374,-.924,-.738,.673,.049,0,0,0],[.875,-.045,-.741,-1.187,2.359,-1.325,2.501,-.13,.355,.241,2.862,-.684,1.816,.525,.168,-.013,-.217,.921,-.324,-.378,-.4,.034,-.232,.299,.926,.28,.8,.52,-.445,-.465,-.92,-.044,-.351,-1.638,.1,-.397,-.912,-.738,.673,.049,0,0,0],[.906,-.044,-.741,-1.19,2.306,-1.316,2.451,-.121,.348,.242,2.73,-.676,1.791,.519,.184,-.037,-.25,.907,-.338,-.352,-.425,-.001,-.227,.278,.933,.28,.8,.52,-.449,-.481,-.979,-.067,-.348,-1.721,.064,-.372,-.926,-.594,.45,-.666,0,0,0],[.938,-.042,-.74,-1.193,2.195,-1.305,2.328,-.14,.318,.258,2.656,-.635,1.703,.513,.193,-.058,-.254,.91,-.327,-.348,-.426,-.038,-.239,.242,.941,.28,.8,.52,-.447,-.493,-.993,-.084,-.345,-1.725,-.015,-.256,-.967,-.573,.466,-.674,0,0,0],[.969,-.042,-.738,-1.193,2.097,-1.324,2.21,-.163,.257,.266,2.64,-.626,1.605,.513,.192,-.063,-.255,.928,-.272,-.36,-.415,-.05,-.196,.201,.96,.28,.8,.52,-.447,-.495,-.998,-.096,-.344,-1.749,-.055,-.183,-.982,-.561,.495,-.664,0,0,0],[1,-.042,-.738,-1.194,2.041,-1.314,2.134,-.177,.228,.266,2.566,-.615,1.518,.514,.192,-.061,-.255,.949,-.188,-.386,-.39,-.052,-.213,.207,.955,.28,.8,.52,-.446,-.496,-1.003,-.098,-.334,-1.76,-.082,-.101,-.991,-.561,.495,-.664,0,0,0]]),mc_death2:wp([[0,-.012,-.047,-.018,.52,.137,-.015,-.006,.721,-.148,.457,.302,-.141,.089,-.265,.476,-.477,.384,.791,-.109,-.313,.441,-.896,.427,.119,.28,.8,.52,-.266,.006,-.242,.242,.042,-.171,.963,.052,-.264,-.62,-.442,-.648,0,0,0],[.033,-.009,-.058,-.006,.499,.108,-.006,.008,.703,-.141,.454,.289,-.126,.119,-.299,.448,-.489,.383,.784,-.167,-.364,.379,-.921,.389,.01,.28,.8,.52,-.27,-.009,-.242,.257,.039,-.154,.915,-.034,-.402,-.62,-.274,-.735,0,0,0],[.067,-.006,-.071,.008,.455,.075,.008,.019,.683,-.13,.434,.328,-.097,.152,-.346,.402,-.497,.347,.795,-.205,-.42,.292,-.929,.369,-.031,.28,.8,.52,-.274,-.026,-.242,.256,.016,-.038,.818,-.103,-.566,-.62,-.274,-.735,0,0,0],[.1,-.001,-.091,.025,.403,.034,.018,.023,.663,-.113,.421,.343,-.061,.181,-.389,.347,-.492,.359,.793,-.207,-.467,.208,-.937,.346,.055,.28,.8,.52,-.28,-.046,-.246,.248,-.002,.141,.676,-.152,-.721,-.821,.178,-.543,0,0,0],[.133,.004,-.117,.042,.342,-.015,.022,.019,.648,-.092,.415,.329,-.026,.195,-.423,.295,-.503,.372,.78,-.185,-.491,.169,-.951,.293,.099,.28,.8,.52,-.286,-.067,-.244,.241,-.019,.492,.537,-.17,-.826,-.818,.159,-.553,0,0,0],[.167,.009,-.147,.06,.272,-.07,.017,.006,.634,-.067,.416,.308,.004,.204,-.448,.248,-.535,.363,.763,-.16,-.499,.173,-.96,.258,.105,.28,.8,.52,-.292,-.09,-.236,.235,-.037,1.201,.45,-.146,-.881,-.818,.159,-.553,0,0,0],[.2,.015,-.184,.079,.211,-.123,.003,-.005,.615,-.039,.428,.327,.002,.206,-.463,.218,-.571,.368,.734,-.157,-.492,.193,-.951,.287,.117,.28,.8,.52,-.295,-.113,-.361,.225,-.039,1.796,.428,-.112,-.897,-.818,.159,-.553,0,0,0],[.233,.021,-.224,.099,.161,-.174,-.014,-.013,.588,-.018,.443,.366,-.022,.204,-.474,.194,-.606,.384,.696,-.169,-.48,.214,-.931,.342,.127,.28,.8,.52,-.289,-.138,-.361,.216,-.031,1.935,.419,-.083,-.904,-.818,.159,-.553,0,0,0],[.267,.027,-.317,.132,.183,-.198,-.033,-.021,.481,.026,.404,.43,-.128,.203,-.475,.193,-.718,.379,.583,-.187,-.494,.158,-.935,.343,.089,.28,.8,.52,-.28,-.178,-2.559,.2,-.051,1.854,.474,-.053,-.879,-.818,.159,-.553,0,0,0],[.3,.029,-.495,.192,.292,-.174,-.044,-.033,.324,.171,.231,.217,-.042,.228,-.464,.194,-.785,.169,.596,-.132,-.524,.111,-.977,.211,.045,.28,.8,.52,-.283,-.234,-3.274,.181,-.084,1.932,.502,-.013,-.865,-.818,.159,-.553,0,0,0],[.333,.017,-.471,.203,.407,-.118,-.024,-.05,.328,.161,.392,-.119,.207,.199,-.459,.231,-.6,.02,.8,-.089,-.509,.194,-.931,.207,.299,.28,.8,.52,-.339,-.302,2.667,.177,-.128,1.78,.497,-.091,-.863,-.818,.159,-.553,0,0,0],[.367,.011,-.484,.212,.489,-.103,-.025,-.027,.373,.137,.522,-.128,.175,.203,-.433,.275,-.609,.053,.791,-.086,-.495,.227,-.854,.257,.453,.28,.8,.52,-.333,-.323,2.666,.181,-.142,1.774,.368,-.235,-.899,-.818,.159,-.553,0,0,0],[.4,.009,-.47,.216,.476,-.105,-.059,-.039,.388,.121,.498,.14,.042,.229,-.442,.237,-.607,.086,.79,-.102,-.486,.241,-.805,.307,.508,.28,.8,.52,-.328,-.329,2.667,.184,-.146,1.775,.446,-.115,-.888,-.818,.159,-.553,0,0,0],[.433,.009,-.46,.221,.435,-.101,-.085,-.061,.396,.103,.44,.404,-.06,.234,-.461,.191,-.542,.047,.839,-.135,-.479,.238,-.786,.356,.506,.28,.8,.52,-.331,-.336,2.678,.183,-.152,1.777,.431,-.052,-.901,-.818,.159,-.553,0,0,0],[.467,.012,-.456,.226,.407,-.061,-.087,-.061,.366,.072,.384,.453,-.125,.215,-.48,.167,-.47,.071,.88,-.176,-.479,.209,-.787,.387,.481,.28,.8,.52,-.339,-.345,2.687,.18,-.16,1.787,.369,-.064,-.927,-.818,.159,-.553,0,0,0],[.5,.018,-.456,.233,.407,-.018,-.086,-.074,.354,.042,.319,.332,-.195,.197,-.489,.163,-.441,.131,.888,-.211,-.486,.153,-.794,.39,.465,.28,.8,.52,-.343,-.354,2.691,.174,-.167,1.802,.419,-.043,-.907,-.818,.159,-.553,0,0,0],[.533,.024,-.457,.24,.399,.034,-.079,-.074,.346,.014,.245,.251,-.27,.178,-.489,.182,-.429,.158,.889,-.218,-.505,.042,-.837,.323,.442,.28,.8,.52,-.351,-.364,2.702,.167,-.173,1.818,.475,-.052,-.878,-.818,.159,-.553,0,0,0],[.567,.03,-.461,.247,.368,.095,-.054,-.098,.339,-.014,.186,.226,-.288,.164,-.486,.203,-.397,.22,.891,-.215,-.505,.06,-.828,.334,.45,.28,.8,.52,-.361,-.376,2.732,.161,-.179,1.834,.502,-.074,-.862,-.818,.159,-.553,0,0,0],[.6,.038,-.468,.256,.317,.158,-.032,-.127,.333,-.032,.13,.263,-.248,.162,-.479,.219,-.351,.257,.9,-.227,-.467,.187,-.81,.462,.362,.28,.8,.52,-.368,-.386,2.783,.154,-.187,1.851,.594,-.046,-.803,-.818,.159,-.553,0,0,0],[.633,.051,-.514,.281,.193,.368,.004,-.08,.308,-.062,.06,.259,-.248,.223,-.465,.195,-.109,.385,.916,-.234,-.396,.304,-.777,.585,.232,.28,.8,.52,-.319,-.423,2.669,.204,-.241,1.833,.447,-.052,-.893,-.818,.159,-.553,0,0,0],[.667,.063,-.56,.306,.039,.58,.079,-.035,.282,-.09,-.042,.254,-.229,.28,-.446,.163,.113,.531,.84,-.227,-.312,.394,-.748,.657,.092,.28,.8,.52,-.29,-.443,2.654,.23,-.289,1.946,.288,-.079,-.955,-.818,.159,-.553,0,0,0],[.7,.076,-.606,.331,-.169,.78,.214,.01,.256,-.118,-.192,.244,-.179,.332,-.422,.126,.279,.68,.678,-.207,-.222,.461,-.732,.68,-.041,.28,.8,.52,-.282,-.449,2.761,.23,-.33,2.187,.125,-.124,-.984,-.818,.159,-.553,0,0,0],[.733,.089,-.652,.356,-.465,.946,.445,.055,.228,-.144,-.422,.216,-.082,.376,-.395,.083,.361,.812,.458,-.199,-.109,.503,-.734,.637,-.236,.28,.8,.52,-.288,-.44,2.964,.211,-.359,2.475,-.029,-.184,-.982,-.392,-.814,-.43,0,0,0],[.767,.101,-.698,.382,-.871,1.045,.792,.098,.199,-.169,-.755,.151,.07,.413,-.364,.035,.35,.911,.217,-.238,.055,.494,-.729,.436,-.528,.28,.8,.52,-.301,-.421,-3.094,.187,-.365,2.736,-.166,-.256,-.952,-.316,-.946,-.069,0,0,0],[.8,.11,-.735,.417,-1.472,1.085,1.458,.029,.126,-.226,-1.557,.4,.388,.424,-.297,-.191,.326,.939,-.109,-.24,.108,.484,-.774,.333,-.539,.28,.8,.52,-.28,-.381,-3.207,.279,-.346,2.509,-.385,-.122,-.915,-.461,-.886,-.048,0,0,0],[.833,.112,-.736,.435,-1.725,1.09,1.728,.007,.084,-.257,-1.834,.485,.511,.43,-.256,-.232,.263,.942,-.208,-.3,.173,.43,-.698,.331,-.635,.28,.8,.52,-.303,-.345,-3.23,.311,-.3,2.442,-.365,-.007,-.931,-.568,-.82,-.074,0,0,0],[.867,.11,-.737,.446,-1.837,1.138,1.834,.01,.053,-.275,-1.875,.533,.5,.46,-.236,-.192,.27,.943,-.192,-.372,.174,.368,-.648,.16,-.745,.28,.8,.52,-.36,-.311,-3.159,.311,-.252,2.452,-.22,.122,-.968,-.459,-.887,-.048,0,0,0],[.9,.106,-.736,.442,-1.845,1.22,1.835,.048,.059,-.263,-1.892,.671,.544,.489,-.229,-.113,.276,.946,-.169,-.446,.174,.275,-.516,-.037,-.856,.28,.8,.52,-.424,-.286,-2.935,.308,-.294,2.378,-.055,.18,-.982,-.278,-.947,.162,0,0,0],[.933,.105,-.736,.432,-1.866,1.288,1.842,.083,.061,-.241,-2.029,.714,.672,.503,-.225,-.021,.275,.948,-.162,-.473,.195,.207,-.449,-.127,-.885,.28,.8,.52,-.454,-.283,-2.924,.297,-.361,2.37,-.055,.18,-.982,-.309,-.933,.182,0,0,0],[.967,.103,-.736,.427,-1.863,1.31,1.831,.082,.062,-.22,-2.086,.718,.739,.501,-.23,-.006,.267,.949,-.169,-.475,.197,.196,-.437,-.083,-.896,.28,.8,.52,-.441,-.3,-2.845,.305,-.367,2.358,-.055,.18,-.982,-.36,-.931,.066,0,0,0],[1,.104,-.736,.429,-1.843,1.296,1.814,.093,.074,-.218,-2.105,.73,.767,.498,-.236,-.011,.255,.951,-.174,-.482,.19,.19,-.42,-.13,-.898,.28,.8,.52,-.407,-.318,-3.032,.316,-.364,2.367,-.055,.18,-.982,-.317,-.937,.143,0,0,0]]),mc_roar:wp([[.1,-.002,-.142,-.006,.915,.115,.041,-.131,.172,-.065,.373,.039,.007,.153,-.171,.502,-.768,.635,-.083,-.193,-.064,.449,-.84,.448,-.305,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.623,-.569,-.537,-.421,-.812,-.406,0,0,0],[.138,-.012,-.15,-.016,.908,.117,.042,-.164,.2,-.067,.371,.026,.038,.013,0,.551,-.687,.577,-.442,-.087,.059,.445,-.814,.532,-.234,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.827,-.553,-.106,-.619,-.783,-.069,0,0,0],[.175,-.021,-.165,-.024,.925,.17,.036,-.155,.176,-.063,.312,.019,-.002,-.022,.17,.482,-.643,.366,-.673,-.083,.194,.289,-.716,.547,-.434,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.924,-.351,.151,-.755,-.624,.204,0,0,0],[.213,-.023,-.178,-.024,1.001,.193,.033,-.161,.159,-.05,.385,.22,.029,-.006,.273,.408,-.633,.168,-.756,-.115,.23,.192,-.622,.479,-.62,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.981,-.156,.117,-.818,-.55,.167,0,0,0],[.25,-.014,-.186,-.019,1.068,.152,.037,-.144,.142,-.042,.526,.4,.06,.08,.231,.393,-.651,.241,-.72,-.131,.202,.185,-.519,.493,-.698,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.961,-.276,-.034,-.813,-.58,.061,0,0,0],[.288,.027,-.156,-.005,1.078,-.032,.031,-.128,.16,-.015,.64,.585,-.028,.26,-.04,.485,-.749,.586,-.307,-.216,.008,.379,-.562,.6,-.57,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.646,-.557,-.522,-.435,-.844,-.314,0,0,0],[.325,.074,-.106,.003,1.066,-.154,.013,-.045,.048,.017,.83,-.052,-.097,.332,-.392,.2,-.285,.719,.634,-.385,-.307,.248,-.636,.299,-.711,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.109,-.256,-.96,.255,-.723,-.642,0,0,0],[.363,.097,-.091,.004,1.076,-.146,.015,-.008,-.054,.018,.898,-.672,-.024,.272,-.475,-.066,.406,.302,.862,-.382,-.398,-.007,-.314,.283,-.906,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.084,.064,-.994,.664,-.615,-.426,0,0,0],[.4,.104,-.09,.006,1.072,-.12,.009,.014,-.121,.026,.859,-.737,.016,.171,-.459,-.254,.801,.213,.559,-.362,-.416,-.007,-.308,.278,-.91,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.228,.278,-.933,.716,-.601,-.355,0,0,0],[.43,.108,-.091,.007,1.064,-.093,.004,.03,-.173,.038,.916,-.658,.046,.18,-.458,-.249,.859,.351,.374,-.353,-.424,.002,-.321,.29,-.902,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.356,.202,-.913,.743,-.597,-.301,0,0,0],[.46,.109,-.092,.008,1.062,-.077,.001,.041,-.212,.049,.926,-.683,.051,.223,-.452,-.225,.832,.469,.295,-.353,-.419,.064,-.37,.252,-.894,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.412,.11,-.905,.729,-.624,-.282,0,0,0],[.49,.107,-.093,.008,1.069,-.078,.002,.044,-.219,.053,.957,-.659,.06,.244,-.451,-.203,.813,.527,.247,-.366,-.401,.098,-.383,.228,-.895,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.406,.069,-.911,.693,-.664,-.28,0,0,0],[.52,.104,-.094,.008,1.075,-.079,.002,.042,-.227,.054,.99,-.638,.059,.259,-.453,-.181,.795,.562,.228,-.379,-.386,.107,-.367,.215,-.905,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.403,.031,-.915,.673,-.693,-.258,0,0,0],[.55,.103,-.095,.007,1.081,-.081,.001,.039,-.231,.052,1.017,-.626,.059,.262,-.455,-.169,.788,.576,.218,-.387,-.378,.108,-.358,.218,-.908,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.404,.01,-.915,.662,-.709,-.244,0,0,0],[.58,.101,-.095,.006,1.087,-.082,.001,.035,-.23,.048,1.039,-.621,.063,.256,-.458,-.169,.793,.568,.22,-.389,-.378,.102,-.357,.238,-.903,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.411,.009,-.911,.662,-.711,-.236,0,0,0],[.61,.1,-.095,.005,1.091,-.083,.001,.032,-.231,.043,1.049,-.619,.064,.25,-.461,-.171,.796,.565,.217,-.391,-.377,.096,-.354,.257,-.899,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.42,.009,-.908,.663,-.713,-.229,0,0,0],[.64,.098,-.095,.005,1.096,-.084,0,.034,-.236,.038,1.051,-.618,.06,.247,-.462,-.174,.798,.564,.211,-.394,-.377,.087,-.347,.275,-.897,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.429,.009,-.903,.665,-.713,-.222,0,0,0],[.67,.097,-.094,.004,1.101,-.085,0,.036,-.24,.034,1.053,-.617,.054,.243,-.462,-.177,.8,.564,.205,-.396,-.376,.078,-.341,.291,-.894,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.438,.01,-.899,.666,-.714,-.216,0,0,0],[.7,.096,-.093,.006,1.104,-.084,-.001,.04,-.245,.037,1.065,-.614,.055,.242,-.464,-.176,.796,.566,.215,-.397,-.377,.067,-.332,.307,-.892,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.438,.007,-.899,.67,-.712,-.208,0,0,0],[.73,.095,-.092,.007,1.106,-.083,-.002,.042,-.249,.037,1.066,-.604,.056,.24,-.465,-.176,.793,.564,.232,-.398,-.379,.054,-.325,.325,-.888,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.441,.008,-.898,.674,-.709,-.207,0,0,0],[.76,.095,-.091,.007,1.106,-.082,-.002,.044,-.253,.035,1.055,-.585,.055,.236,-.465,-.179,.79,.558,.256,-.398,-.38,.039,-.317,.345,-.883,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.444,.012,-.896,.677,-.704,-.215,0,0,0],[.79,.095,-.09,.008,1.106,-.081,-.003,.047,-.257,.035,1.045,-.568,.055,.233,-.465,-.182,.785,.552,.28,-.398,-.382,.023,-.311,.364,-.878,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.448,.015,-.894,.681,-.698,-.223,0,0,0],[.82,.095,-.088,.008,1.107,-.077,-.002,.048,-.262,.032,1.015,-.539,.054,.233,-.466,-.182,.768,.558,.316,-.396,-.384,.008,-.299,.369,-.88,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.459,.007,-.888,.685,-.69,-.236,0,0,0],[.85,.095,-.087,.008,1.108,-.072,-.001,.049,-.269,.029,.969,-.502,.054,.236,-.466,-.177,.735,.574,.361,-.394,-.386,-.006,-.283,.36,-.889,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.476,-.011,-.88,.689,-.679,-.255,0,0,0]],0,void 0),mc_walkF:wp([[0,0,-.096,0,-.096,.012,.02,.421,.366,-.038,.016,.04,-.047,.234,-.248,.267,-.308,.937,.167,.001,-.039,.518,-.846,.423,.324,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.283,-.467,-.838,-.773,-.614,-.157,0,0,0],[.061,0,-.084,0,-.084,-.013,.015,.372,.397,-.051,.005,.047,-.057,.222,-.249,.286,-.292,.945,.146,.015,-.043,.525,-.851,.401,.339,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.29,-.493,-.82,-.757,-.639,-.136,0,0,0],[.121,0,-.061,0,-.047,-.024,.018,.312,.412,-.063,-.006,.062,-.063,.206,-.254,.313,-.284,.949,.134,.013,-.055,.534,-.879,.36,.313,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.321,-.508,-.799,-.719,-.677,-.158,0,0,0],[.182,0,-.039,0,-.002,-.02,.026,.254,.401,-.069,-.021,.067,-.059,.189,-.255,.341,-.276,.954,.118,-.011,-.078,.539,-.92,.298,.254,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.363,-.519,-.774,-.665,-.711,-.228,0,0,0],[.242,0,-.031,0,.036,-.015,.038,.225,.381,-.069,-.021,.057,-.053,.186,-.246,.349,-.295,.947,.129,-.044,-.112,.536,-.945,.268,.188,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.385,-.525,-.759,-.627,-.707,-.326,0,0,0],[.303,0,-.037,0,.083,-.008,.041,.195,.361,-.065,-.023,.05,-.052,.188,-.235,.358,-.323,.938,.127,-.073,-.141,.528,-.956,.261,.133,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.412,-.525,-.744,-.606,-.684,-.406,0,0,0],[.364,0,-.053,0,.133,-.001,.036,.171,.351,-.052,-.023,.05,-.055,.193,-.225,.363,-.352,.93,.103,-.094,-.156,.521,-.957,.272,.099,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.442,-.515,-.734,-.603,-.658,-.451,0,0,0],[.424,0,-.068,0,.159,-.001,.031,.168,.35,-.045,-.015,.053,-.056,.205,-.221,.356,-.365,.926,.094,-.097,-.156,.52,-.951,.29,.107,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.451,-.49,-.746,-.62,-.639,-.455,0,0,0],[.485,0,-.081,0,.167,-.009,.03,.179,.355,-.045,-.003,.057,-.052,.224,-.222,.337,-.369,.923,.109,-.09,-.149,.52,-.941,.309,.139,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.443,-.456,-.772,-.645,-.625,-.439,0,0,0],[.545,0,-.076,0,.161,-.022,.015,.206,.376,-.053,.005,.055,-.065,.234,-.233,.311,-.344,.925,.16,-.092,-.133,.511,-.93,.331,.158,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.405,-.431,-.806,-.671,-.604,-.429,0,0,0],[.606,0,-.063,0,.14,-.02,.008,.25,.39,-.06,.012,.057,-.077,.233,-.253,.29,-.324,.925,.198,-.09,-.11,.504,-.92,.352,.172,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.418,-.835,-.694,-.598,-.402,0,0,0],[.667,0,-.044,0,.106,-.003,.005,.3,.394,-.054,.015,.065,-.079,.231,-.274,.27,-.316,.917,.243,-.081,-.087,.501,-.908,.374,.19,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.315,-.4,-.861,-.715,-.599,-.36,0,0,0],[.727,0,-.033,0,.066,.016,.005,.337,.389,-.039,.014,.062,-.071,.234,-.282,.254,-.322,.906,.275,-.075,-.072,.501,-.901,.385,.199,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.285,-.389,-.876,-.726,-.602,-.333,0,0,0],[.788,0,-.037,0,.024,.023,.013,.371,.384,-.042,.019,.051,-.061,.238,-.283,.247,-.323,.905,.278,-.066,-.063,.506,-.894,.396,.211,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.266,-.393,-.88,-.738,-.601,-.306,0,0,0],[.848,0,-.05,0,-.017,.02,.025,.402,.378,-.057,.028,.035,-.053,.239,-.281,.245,-.318,.91,.265,-.052,-.055,.514,-.882,.41,.232,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.254,-.406,-.878,-.755,-.597,-.27,0,0,0],[.909,0,-.075,0,-.055,.017,.036,.424,.363,-.06,.029,.031,-.047,.238,-.268,.253,-.32,.921,.223,-.032,-.048,.519,-.867,.42,.267,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.265,-.431,-.862,-.767,-.6,-.226,0,0,0],[.97,0,-.094,0,-.084,.017,.028,.429,.355,-.042,.023,.038,-.044,.237,-.253,.262,-.319,.93,.183,-.01,-.043,.518,-.852,.427,.304,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.282,-.452,-.846,-.774,-.607,-.182,0,0,0],[1,0,-.096,0,-.096,.012,.02,.421,.366,-.038,.016,.04,-.047,.234,-.248,.267,-.308,.937,.167,.001,-.039,.518,-.846,.423,.324,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.283,-.467,-.838,-.773,-.614,-.157,0,0,0]]),mc_walkB:wp([[0,0,-.08,0,.207,.025,.064,.093,.327,-.079,-.009,.042,-.041,.179,-.257,.336,-.303,.944,.13,-.053,-.075,.538,-.946,.289,.147,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.511,-.781,-.626,-.73,-.274,0,0,0],[.053,0,-.072,0,.173,.008,.074,.118,.335,-.095,-.011,.047,-.055,.18,-.254,.344,-.293,.947,.13,-.041,-.082,.541,-.946,.274,.173,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.367,-.522,-.77,-.624,-.734,-.271,0,0,0],[.105,0,-.056,0,.085,-.005,.084,.177,.34,-.11,-.007,.044,-.046,.187,-.253,.345,-.291,.947,.133,-.017,-.09,.54,-.927,.297,.227,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.368,-.522,-.769,-.647,-.718,-.255,0,0,0],[.158,0,-.048,0,.06,-.013,.067,.193,.363,-.103,-.011,.045,-.053,.189,-.254,.345,-.285,.95,.129,-.008,-.084,.538,-.917,.308,.253,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.366,-.521,-.771,-.662,-.713,-.232,0,0,0],[.211,0,-.043,0,.035,-.018,.047,.224,.381,-.09,-.025,.065,-.055,.188,-.255,.343,-.28,.952,.125,-.011,-.079,.537,-.918,.308,.251,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.365,-.52,-.772,-.663,-.713,-.228,0,0,0],[.263,0,-.039,0,-.002,-.02,.026,.254,.401,-.069,-.021,.067,-.059,.189,-.255,.341,-.276,.954,.118,-.011,-.078,.539,-.92,.298,.254,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.364,-.519,-.774,-.665,-.711,-.228,0,0,0],[.316,0,-.042,0,-.046,-.005,.021,.293,.393,-.055,-.01,.071,-.055,.193,-.26,.342,-.263,.959,.109,-.011,-.08,.538,-.921,.296,.255,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.517,-.777,-.663,-.712,-.232,0,0,0],[.368,0,-.05,0,-.086,.02,.02,.33,.377,-.039,-.01,.071,-.063,.194,-.264,.343,-.251,.963,.099,-.013,-.084,.538,-.926,.283,.249,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.355,-.514,-.781,-.653,-.718,-.24,0,0,0],[.421,0,-.061,0,-.134,.041,.02,.37,.374,-.036,-.008,.068,-.062,.195,-.267,.345,-.242,.966,.096,-.004,-.084,.542,-.923,.278,.265,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.354,-.515,-.781,-.655,-.72,-.229,0,0,0],[.474,0,-.07,0,-.174,.053,.023,.392,.377,-.046,.003,.058,-.041,.199,-.272,.346,-.231,.968,.098,.01,-.082,.545,-.91,.291,.295,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.35,-.513,-.784,-.673,-.711,-.203,0,0,0],[.526,0,-.072,0,-.159,.054,.027,.371,.384,-.051,.007,.022,-.048,.201,-.275,.348,-.223,.97,.098,.025,-.078,.546,-.896,.306,.322,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.349,-.515,-.783,-.686,-.706,-.176,0,0,0],[.579,0,-.066,0,-.099,.06,.031,.327,.397,-.048,.006,.014,-.043,.197,-.274,.348,-.221,.97,.097,.017,-.078,.544,-.902,.299,.31,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.35,-.516,-.782,-.678,-.71,-.189,0,0,0],[.632,0,-.052,0,-.049,.077,.031,.297,.401,-.041,-.001,.022,-.043,.194,-.268,.342,-.228,.969,.095,-.006,-.087,.542,-.922,.276,.272,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.353,-.514,-.782,-.663,-.711,-.235,0,0,0],[.684,0,-.039,0,-.009,.091,.033,.278,.389,-.036,-.007,.036,-.034,.189,-.261,.34,-.241,.966,.098,-.027,-.094,.538,-.937,.263,.228,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.358,-.517,-.778,-.644,-.714,-.276,0,0,0],[.737,0,-.044,0,.034,.089,.036,.237,.366,-.033,-.006,.037,-.022,.186,-.255,.34,-.258,.961,.102,-.039,-.087,.535,-.94,.274,.202,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.362,-.521,-.773,-.643,-.712,-.281,0,0,0],[.789,0,-.05,0,.077,.087,.038,.198,.344,-.031,-.005,.04,-.013,.183,-.249,.341,-.275,.956,.107,-.051,-.081,.532,-.943,.285,.174,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.368,-.524,-.769,-.642,-.711,-.288,0,0,0],[.842,0,-.056,0,.12,.086,.041,.159,.322,-.03,-.004,.043,-.003,.18,-.243,.341,-.292,.95,.112,-.063,-.075,.529,-.944,.295,.147,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.373,-.527,-.764,-.64,-.71,-.294,0,0,0],[.895,0,-.07,0,.167,.067,.05,.123,.316,-.045,-.006,.032,-.009,.177,-.243,.343,-.299,.947,.118,-.066,-.074,.531,-.945,.298,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.375,-.529,-.761,-.637,-.713,-.293,0,0,0],[.947,0,-.079,0,.202,.045,.055,.096,.319,-.062,-.007,.035,-.025,.178,-.249,.341,-.301,.945,.125,-.062,-.075,.533,-.946,.294,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.369,-.523,-.768,-.629,-.722,-.288,0,0,0],[1,0,-.08,0,.207,.025,.064,.093,.327,-.079,-.009,.042,-.041,.179,-.257,.336,-.303,.944,.13,-.053,-.075,.538,-.946,.289,.147,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.511,-.781,-.626,-.73,-.274,0,0,0]]),mc_walkR:wp([[0,0,-.184,0,1.097,.053,.079,.098,.365,-.164,.062,.2,-.225,.265,-.25,.268,-.418,.903,.097,-.086,-.12,.519,-.981,.135,.138,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.087,-.681,-.727,-.597,-.696,-.398,0,0,0],[.059,0,-.162,0,1.112,.068,.104,.091,.394,-.192,.063,.208,-.236,.272,-.257,.274,-.405,.908,.109,-.089,-.135,.519,-.988,.091,.124,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.084,-.677,-.731,-.573,-.703,-.422,0,0,0],[.118,0,-.137,0,1.151,.085,.112,.049,.409,-.205,.071,.209,-.239,.274,-.254,.283,-.41,.908,.088,-.09,-.151,.523,-.992,.064,.105,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.069,-.685,-.725,-.556,-.704,-.442,0,0,0],[.176,0,-.116,0,1.173,.086,.113,.024,.43,-.21,.078,.209,-.251,.274,-.243,.293,-.43,.901,.052,-.088,-.166,.519,-.996,.043,.083,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.048,-.701,-.712,-.541,-.703,-.462,0,0,0],[.235,0,-.111,0,1.196,.082,.112,-.007,.441,-.203,.082,.213,-.253,.272,-.229,.3,-.461,.887,.021,-.09,-.175,.516,-.997,.04,.063,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.024,-.718,-.696,-.531,-.701,-.476,0,0,0],[.294,0,-.121,0,1.232,.083,.108,-.047,.448,-.185,.078,.219,-.257,.274,-.21,.313,-.497,.867,-.022,-.095,-.168,.517,-.996,.066,.059,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.008,-.743,-.669,-.537,-.701,-.469,0,0,0],[.353,0,-.136,0,1.285,.089,.096,-.099,.451,-.153,.065,.228,-.263,.279,-.198,.322,-.525,.849,-.055,-.1,-.156,.52,-.992,.107,.065,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.03,-.759,-.651,-.556,-.695,-.456,0,0,0],[.412,0,-.15,0,1.329,.086,.072,-.148,.453,-.113,.05,.238,-.259,.286,-.202,.321,-.537,.841,-.066,-.102,-.145,.522,-.984,.159,.083,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.031,-.751,-.66,-.589,-.676,-.443,0,0,0],[.471,0,-.152,0,1.298,.064,.063,-.119,.467,-.106,.054,.237,-.25,.292,-.228,.295,-.529,.848,-.031,-.099,-.13,.527,-.971,.213,.11,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.011,-.709,-.705,-.638,-.646,-.419,0,0,0],[.529,0,-.15,0,1.28,.052,.03,-.093,.474,-.084,.05,.235,-.244,.289,-.236,.283,-.5,.866,-.018,-.095,-.109,.531,-.957,.257,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.022,-.69,-.724,-.685,-.618,-.386,0,0,0],[.588,0,-.144,0,1.268,.062,.009,-.057,.461,-.072,.058,.232,-.255,.285,-.24,.275,-.468,.884,.006,-.089,-.082,.538,-.948,.282,.146,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.038,-.684,-.728,-.711,-.615,-.341,0,0,0],[.647,0,-.132,0,1.244,.078,-.01,-.021,.416,-.049,.067,.238,-.235,.28,-.244,.268,-.439,.897,.046,-.079,-.074,.539,-.947,.278,.164,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.057,-.681,-.73,-.71,-.63,-.315,0,0,0],[.706,0,-.127,0,1.211,.091,-.011,.012,.361,-.053,.068,.223,-.219,.277,-.255,.25,-.428,.897,.113,-.069,-.072,.537,-.94,.294,.173,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.096,-.661,-.744,-.703,-.644,-.3,0,0,0],[.765,0,-.131,0,1.167,.096,-.002,.046,.324,-.066,.068,.209,-.206,.272,-.259,.239,-.421,.894,.15,-.06,-.071,.539,-.937,.3,.18,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.121,-.651,-.749,-.696,-.659,-.286,0,0,0],[.824,0,-.148,0,1.11,.089,.021,.082,.312,-.094,.069,.196,-.201,.266,-.255,.241,-.427,.893,.142,-.053,-.075,.543,-.94,.287,.187,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.119,-.659,-.743,-.687,-.671,-.28,0,0,0],[.882,0,-.175,0,1.077,.072,.035,.096,.317,-.105,.068,.194,-.2,.262,-.248,.252,-.432,.895,.107,-.063,-.083,.538,-.954,.241,.18,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.102,-.675,-.731,-.668,-.677,-.308,0,0,0],[.941,0,-.191,0,1.064,.046,.036,.095,.342,-.104,.044,.204,-.2,.257,-.242,.263,-.434,.897,.079,-.083,-.104,.521,-.972,.183,.146,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.088,-.688,-.72,-.622,-.689,-.372,0,0,0],[1,0,-.184,0,1.097,.053,.079,.098,.365,-.164,.062,.2,-.225,.265,-.25,.268,-.418,.903,.097,-.086,-.12,.519,-.981,.135,.138,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.087,-.681,-.727,-.597,-.696,-.398,0,0,0]]),mc_walkL:wp([[0,0,-.203,0,1.435,.019,.013,-.088,.444,-.101,.035,.301,-.366,.231,-.193,.321,-.422,.907,.019,-.113,-.079,.499,-.981,.161,.105,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.065,-.74,-.67,-.618,-.692,-.374,0,0,0],[.051,0,-.191,0,1.402,.039,.036,-.057,.433,-.123,.041,.308,-.372,.23,-.201,.324,-.433,.901,.023,-.114,-.094,.495,-.985,.144,.092,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.06,-.733,-.678,-.591,-.702,-.397,0,0,0],[.103,0,-.174,0,1.357,.059,.059,-.03,.424,-.142,.042,.31,-.374,.234,-.209,.32,-.448,.893,.036,-.112,-.11,.494,-.987,.134,.085,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.047,-.721,-.691,-.57,-.707,-.418,0,0,0],[.154,0,-.155,0,1.316,.065,.067,-.01,.412,-.156,.048,.294,-.381,.238,-.216,.311,-.457,.888,.05,-.11,-.119,.494,-.989,.126,.083,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.031,-.71,-.703,-.555,-.712,-.43,0,0,0],[.205,0,-.144,0,1.286,.079,.07,-.004,.394,-.153,.052,.283,-.387,.238,-.221,.303,-.456,.888,.068,-.111,-.109,.497,-.989,.123,.082,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.02,-.7,-.714,-.557,-.719,-.415,0,0,0],[.256,0,-.147,0,1.251,.068,.064,.01,.393,-.142,.055,.289,-.366,.239,-.223,.3,-.458,.887,.065,-.109,-.104,.5,-.987,.134,.09,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.015,-.698,-.716,-.57,-.715,-.406,0,0,0],[.308,0,-.157,0,1.214,.059,.058,.03,.383,-.13,.054,.288,-.335,.24,-.222,.299,-.458,.887,.057,-.109,-.099,.501,-.985,.147,.095,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.012,-.7,-.714,-.583,-.708,-.399,0,0,0],[.359,0,-.176,0,1.173,.051,.05,.048,.369,-.115,.043,.28,-.288,.243,-.22,.297,-.462,.886,.046,-.11,-.096,.502,-.982,.164,.098,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.007,-.707,-.708,-.597,-.698,-.396,0,0,0],[.41,0,-.195,0,1.123,.039,.037,.071,.36,-.099,.032,.266,-.239,.247,-.219,.29,-.457,.889,.045,-.106,-.097,.507,-.979,.174,.109,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.007,-.707,-.707,-.611,-.687,-.392,0,0,0],[.462,0,-.197,0,1.072,.043,.036,.097,.341,-.102,.034,.22,-.213,.254,-.232,.271,-.44,.896,.067,-.092,-.105,.515,-.975,.177,.134,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.049,-.69,-.722,-.618,-.685,-.385,0,0,0],[.513,0,-.186,0,1.077,.065,.025,.096,.329,-.095,.042,.203,-.216,.258,-.249,.253,-.431,.897,.098,-.077,-.105,.524,-.973,.169,.159,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.11,-.676,-.729,-.62,-.695,-.364,0,0,0],[.564,0,-.166,0,1.135,.105,.002,.063,.313,-.081,.084,.216,-.272,.258,-.259,.236,-.406,.906,.119,-.067,-.11,.526,-.967,.189,.171,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.15,-.656,-.739,-.622,-.696,-.359,0,0,0],[.615,0,-.154,0,1.181,.124,-.022,.046,.316,-.072,.098,.217,-.322,.253,-.26,.234,-.399,.908,.127,-.077,-.107,.522,-.958,.239,.156,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.151,-.651,-.744,-.641,-.672,-.37,0,0,0],[.667,0,-.151,0,1.213,.112,-.04,.033,.337,-.067,.093,.233,-.351,.248,-.255,.235,-.382,.916,.124,-.085,-.092,.521,-.959,.24,.153,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.147,-.654,-.742,-.659,-.662,-.358,0,0,0],[.718,0,-.152,0,1.269,.096,-.052,.002,.358,-.076,.075,.224,-.376,.245,-.246,.24,-.38,.917,.119,-.09,-.079,.514,-.959,.24,.148,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.123,-.658,-.743,-.663,-.663,-.347,0,0,0],[.769,0,-.156,0,1.319,.081,-.061,-.03,.38,-.067,.064,.23,-.39,.244,-.231,.248,-.378,.92,.107,-.094,-.072,.514,-.962,.232,.14,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.093,-.676,-.731,-.666,-.663,-.342,0,0,0],[.821,0,-.167,0,1.354,.059,-.056,-.041,.403,-.076,.049,.238,-.385,.243,-.217,.259,-.388,.917,.093,-.099,-.063,.512,-.964,.229,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.062,-.697,-.714,-.671,-.661,-.335,0,0,0],[.872,0,-.186,0,1.39,.034,-.043,-.057,.43,-.084,.042,.25,-.386,.243,-.198,.271,-.397,.915,.067,-.102,-.053,.509,-.965,.223,.137,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.013,-.718,-.696,-.675,-.661,-.326,0,0,0],[.923,0,-.203,0,1.432,.006,-.024,-.086,.451,-.083,.049,.275,-.361,.24,-.189,.29,-.407,.912,.043,-.107,-.061,.505,-.971,.201,.131,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.03,-.731,-.681,-.664,-.665,-.343,0,0,0],[.974,0,-.206,0,1.441,.011,0,-.101,.449,-.091,.031,.293,-.362,.234,-.189,.314,-.418,.908,.024,-.111,-.072,.501,-.978,.173,.116,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.06,-.739,-.671,-.635,-.683,-.361,0,0,0],[1,0,-.203,0,1.435,.019,.013,-.088,.444,-.101,.035,.301,-.366,.231,-.193,.321,-.422,.907,.019,-.113,-.079,.499,-.981,.161,.105,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.065,-.74,-.67,-.618,-.692,-.374,0,0,0]]),mc_run:wp([[0,0,-.044,0,-.141,.447,-.047,.494,.386,.037,-.013,-.085,-.072,.026,-.158,.528,-.381,.877,-.293,-.075,.081,.54,-.981,.194,.014,.28,.8,.52,-.11,0,0,.11,0,0,.534,-.762,-.365,-.591,-.807,.005,0,0,0],[.048,0,-.03,0,-.11,.466,-.046,.555,.354,.034,-.025,-.058,-.097,.007,-.177,.522,-.345,.895,-.284,-.117,.115,.491,-.96,.271,-.064,.28,.8,.52,-.11,0,0,.11,0,0,.565,-.733,-.377,-.644,-.765,0,0,0,0],[.095,0,-.028,0,-.073,.448,-.028,.574,.348,-.014,-.026,-.061,-.122,-.003,-.188,.519,-.315,.908,-.277,-.131,.114,.479,-.941,.324,-.096,.28,.8,.52,-.11,0,0,.11,0,0,.597,-.705,-.382,-.682,-.73,-.047,0,0,0],[.143,0,-.042,0,-.046,.392,-.01,.545,.375,-.066,-.026,-.082,-.158,-.012,-.184,.52,-.293,.91,-.295,-.128,.06,.533,-.927,.363,-.091,.28,.8,.52,-.11,0,0,.11,0,0,.613,-.702,-.364,-.684,-.714,-.153,0,0,0],[.19,0,-.056,0,-.018,.336,.011,.517,.405,-.117,-.027,-.102,-.193,-.022,-.181,.521,-.269,.912,-.311,-.129,.002,.536,-.912,.402,-.075,.28,.8,.52,-.11,0,0,.11,0,0,.627,-.698,-.346,-.682,-.686,-.255,0,0,0],[.238,0,-.08,0,-.006,.292,.016,.438,.451,-.111,-.014,-.117,-.199,-.031,-.165,.525,-.246,.907,-.341,-.126,-.088,.53,-.909,.416,-.038,.28,.8,.52,-.11,0,0,.11,0,0,.615,-.722,-.316,-.631,-.677,-.379,0,0,0],[.286,0,-.104,0,.011,.28,.014,.309,.497,-.064,.003,-.125,-.167,-.027,-.143,.532,-.236,.894,-.38,-.109,-.174,.512,-.932,.362,.006,.28,.8,.52,-.11,0,0,.11,0,0,.585,-.756,-.293,-.547,-.684,-.483,0,0,0],[.333,0,-.119,0,.048,.293,.014,.137,.527,-.018,.017,-.135,-.121,-.005,-.119,.539,-.25,.868,-.429,-.091,-.248,.484,-.964,.265,.013,.28,.8,.52,-.11,0,0,.11,0,0,.546,-.79,-.28,-.43,-.686,-.587,0,0,0],[.381,0,-.119,0,.112,.316,.028,-.033,.545,-.017,.029,-.145,-.088,.022,-.094,.543,-.284,.828,-.484,-.098,-.319,.439,-.979,.198,-.051,.28,.8,.52,-.11,0,0,.11,0,0,.507,-.819,-.268,-.264,-.653,-.709,0,0,0],[.429,0,-.105,0,.188,.346,.056,-.16,.571,-.059,.057,-.139,-.078,.046,-.067,.546,-.325,.778,-.537,-.129,-.389,.358,-.967,.189,-.169,.28,.8,.52,-.11,0,0,.11,0,0,.472,-.847,-.246,-.048,-.568,-.822,0,0,0],[.476,0,-.091,0,.198,.339,.087,-.367,.573,-.045,.097,-.085,.052,.134,-.056,.526,-.383,.82,-.427,-.116,-.443,.264,-.982,.157,-.102,.28,.8,.52,-.11,0,0,.11,0,0,.45,-.84,-.302,-.076,-.359,-.93,0,0,0],[.524,0,-.079,0,.182,.355,.102,-.504,.54,-.03,.12,-.027,.116,.204,-.059,.498,-.409,.858,-.31,-.123,-.461,.16,-.99,.119,-.071,.28,.8,.52,-.11,0,0,.11,0,0,.481,-.783,-.393,-.134,-.16,-.978,0,0,0],[.571,0,-.067,0,.155,.376,.082,-.573,.488,-.002,.128,.004,.146,.247,-.067,.476,-.415,.881,-.227,-.128,-.458,.091,-.995,.089,-.043,.28,.8,.52,-.11,0,0,.11,0,0,.518,-.708,-.479,-.2,-.033,-.979,0,0,0],[.619,0,-.062,0,.125,.377,.061,-.58,.463,.022,.133,.008,.165,.265,-.079,.462,-.413,.892,-.183,-.117,-.455,.1,-.998,.058,.023,.28,.8,.52,-.11,0,0,.11,0,0,.52,-.67,-.529,-.284,-.019,-.959,0,0,0],[.667,0,-.065,0,.094,.348,.054,-.532,.483,.034,.13,-.006,.171,.262,-.088,.454,-.412,.896,-.163,-.081,-.451,.192,-.992,.032,.126,.28,.8,.52,-.11,0,0,.11,0,0,.493,-.688,-.533,-.386,-.121,-.914,0,0,0],[.714,0,-.076,0,.059,.304,.063,-.424,.531,.021,.12,-.037,.156,.243,-.088,.459,-.419,.893,-.166,-.029,-.429,.318,-.973,.043,.228,.28,.8,.52,-.11,0,0,.11,0,0,.467,-.732,-.496,-.486,-.296,-.822,0,0,0],[.762,0,-.089,0,.019,.271,.081,-.258,.581,-.033,.119,-.08,.119,.211,-.084,.475,-.435,.881,-.187,.002,-.354,.423,-.954,.117,.275,.28,.8,.52,-.11,0,0,.11,0,0,.465,-.766,-.443,-.559,-.479,-.677,0,0,0],[.81,0,-.099,0,-.032,.265,.091,-.061,.59,-.1,.131,-.132,.084,.174,-.084,.494,-.451,.866,-.216,.009,-.246,.494,-.953,.194,.232,.28,.8,.52,-.11,0,0,.11,0,0,.48,-.782,-.398,-.588,-.637,-.498,0,0,0],[.857,0,-.1,0,-.087,.293,.076,.121,.549,-.125,.13,-.169,.059,.137,-.094,.512,-.458,.855,-.243,.012,-.139,.534,-.969,.184,.165,.28,.8,.52,-.11,0,0,.11,0,0,.496,-.785,-.371,-.574,-.757,-.311,0,0,0],[.905,0,-.088,0,-.132,.345,.033,.268,.487,-.086,.088,-.17,.023,.099,-.114,.53,-.447,.854,-.268,.008,-.051,.549,-.982,.13,.134,.28,.8,.52,-.11,0,0,.11,0,0,.504,-.786,-.359,-.548,-.823,-.149,0,0,0],[.952,0,-.066,0,-.152,.402,-.016,.393,.43,-.014,.027,-.136,-.029,.059,-.135,.532,-.419,.861,-.287,-.02,.02,.551,-.987,.129,.094,.28,.8,.52,-.11,0,0,.11,0,0,.514,-.78,-.357,-.549,-.835,-.042,0,0,0],[1,0,-.044,0,-.141,.447,-.047,.494,.386,.037,-.013,-.085,-.072,.026,-.158,.528,-.381,.877,-.293,-.075,.081,.54,-.981,.194,.014,.28,.8,.52,-.11,0,0,.11,0,0,.534,-.762,-.365,-.591,-.807,.005,0,0,0]])},kp={k:.8,up:.7},Ap=.2,jp=1.15,Mp=2,Np=.04,X=new z,Pp=new z,Fp=new z,Ip=1/240,Lp={free:.2,charge:.1,attack:.07,block:.09,hit:.05,stagger:.12,down:.08,dodge:.07,kneel:.18,victory:.3,pickup:.1,winded:.12,finish:.1,bind:.09,feat:.12},Rp=W.thigh+W.shin,zp=.09,Bp=Rp*.992,Vp=new z(0,.005,.072),Hp=new z(0,W.ankleUp,W.ankleBack),Up=Hp.clone().sub(Vp),Wp=.012,Gp=.985,Kp=.25,qp=.4,Jp=.6,Yp=.3,Xp=new z,Zp=new z,Qp=new z,$p=new z,em=new z,tm=new z,nm=new z,rm=new z,im=new z,am=new z,om=new G,sm=new G,cm=new G,lm=new V,um=new $t,dm=[new z(0,.02,-.115),new z(0,0,0),new z(0,.012,.18)],fm=[...dm,Vp,new z(-.06,.02,.06),new z(.06,.02,.06),new z(0,.006,.086),new z(0,.008,.112),new z(0,.01,.14),new z(0,.015,-.055),new z(0,.0135,-.034),new z(0,.0125,-.0215),new z(0,.009,.02),new z(0,.007,.047)],pm=new qe,mm=.004,hm=new z,gm=new z;function _m(e,t,n){let r=e.lengthSq();if(r<=n*n)return 0;let i=e.dot(t),a=i*i-r+n*n;return Math.max(0,a<0?i:i-Math.sqrt(a))}var Z=new z,vm=new z,Q=new z,ym=new z,bm=new z,xm=new z,Sm=new z,Cm=new z,wm=new V,Tm=new G,Em=new z,Dm=new z,Om=new z,km=new z,Am={on:typeof location>`u`||new URLSearchParams(location.search).get(`dusus`)!==`0`},jm=new z,Mm=new z,Nm=new z,Pm=new z,Fm=new z;function Im(e,t,n){Sm.copy(t).normalize().negate(),Cm.copy(n).negate(),Cm.addScaledVector(Sm,-Cm.dot(Sm)),Cm.lengthSq()<1e-8&&(Cm.set(1,0,0),Cm.addScaledVector(Sm,-Cm.dot(Sm))),Cm.normalize(),xm.crossVectors(Sm,Cm),e.setFromRotationMatrix(wm.makeBasis(xm,Sm,Cm))}function Lm(e,t,n){Sm.copy(t).normalize(),xm.copy(n),xm.addScaledVector(Sm,-xm.dot(Sm)),xm.lengthSq()<1e-8&&(xm.set(1,0,0),xm.addScaledVector(Sm,-xm.dot(Sm))),xm.normalize(),Cm.crossVectors(xm,Sm),e.setFromRotationMatrix(wm.makeBasis(xm,Sm,Cm))}function Rm(e,t,n){Cm.copy(t).normalize().negate(),Sm.copy(n),Sm.addScaledVector(Cm,-Sm.dot(Cm)),Sm.lengthSq()<1e-8&&(Sm.set(0,1,0),Sm.addScaledVector(Cm,-Sm.dot(Cm))),Sm.normalize(),xm.crossVectors(Sm,Cm),e.setFromRotationMatrix(wm.makeBasis(xm,Sm,Cm))}function zm(e,t,n){xm.copy(t).normalize(),Sm.copy(n).negate(),Sm.addScaledVector(xm,-Sm.dot(xm)),Sm.lengthSq()<1e-8&&(Sm.set(0,1,0),Sm.addScaledVector(xm,-Sm.dot(xm))),Sm.normalize(),Cm.crossVectors(xm,Sm),e.setFromRotationMatrix(wm.makeBasis(xm,Sm,Cm))}function Bm(e,t,n,r,i,a,o){ym.copy(t).sub(e);let s=ym.length()||1e-6,c=Math.min(Math.max(s,Math.abs(n-r)+.02),(n+r)*.999);ym.multiplyScalar(1/s);let l=(n*n-r*r+c*c)/(2*c),u=Math.sqrt(Math.max(0,n*n-l*l));bm.copy(i).addScaledVector(ym,-i.dot(ym)),bm.lengthSq()<1e-8&&bm.set(0,0,-1).addScaledVector(ym,ym.z),bm.normalize(),a.copy(e).addScaledVector(ym,l).addScaledVector(bm,u),o.copy(e).addScaledVector(ym,c)}var Vm={chest:[.275,.25,-.1,.41],hips:[.27,.225,-.36,.12],head:[.165,W.neck+.14],shoulder:.17,thigh:.21},Hm=.035,Um=.03,Wm=[0,.04,.08,.12,.16,.2],Gm=e=>(e?.at??0)>.2?(e?.lo??0)+.06:.1,Km=.42,qm=.55,Jm=.3,Ym={on:typeof location>`u`||new URLSearchParams(location.search).get(`kalkansiz`)!==`0`,k:.6,most:.16,back:6,lean:.36},Xm=.1,Zm=.9,Qm=.12,$m=.12,eh={on:typeof location>`u`||new URLSearchParams(location.search).get(`mcblok`)!==`0`,out:.45};function th(e,t,n){let r=Math.max(-1,Math.min(1,e.dot(t))),i=Math.acos(r)*n;i<1e-5||(nh.crossVectors(e,t),nh.lengthSq()<1e-10&&(nh.crossVectors(e,rh.set(0,1,0)),nh.lengthSq()<1e-10&&nh.crossVectors(e,rh.set(1,0,0))),e.applyAxisAngle(nh.normalize(),i).normalize())}var nh=new z,rh=new z;function ih(e){return e===`l3`||e===`stab`||e===`riposte`?0:e===`l2`||e===`sweepR`||e===`rollcut`||e===`sg_kilic`||e===`sg_pala2`?1:-1}function ah(e,t,n,r){if(n<=1e-4)return;let i=Math.atan2(e.x,-e.z),a=Math.atan2(t.x,-t.z)-i;a-=Math.round(a/(2*Math.PI))*2*Math.PI,r>0&&a<0&&a<-.35?a+=2*Math.PI:r<0&&a>0&&a>.35&&(a-=2*Math.PI),Math.abs(a)>1.6*Math.PI&&(a-=Math.sign(a)*2*Math.PI);let o=Math.asin(Math.max(-1,Math.min(1,e.y))),s=Math.asin(Math.max(-1,Math.min(1,t.y))),c=i+a*n,l=o+(s-o)*n,u=Math.cos(l);e.set(Math.sin(c)*u,Math.sin(l),-Math.cos(c)*u).normalize()}function oh(e,t,n,r,i,a){return sh.copy(t).sub(e).normalize(),ch.set(0,1,0).applyQuaternion(n),lh.crossVectors(sh,ch),lh.lengthSq()<1e-8&&lh.set(0,0,1).applyQuaternion(n),lh.normalize(),ch.crossVectors(lh,sh),a?i.set(r.dot(sh),r.dot(ch),r.dot(lh)):i.set(0,0,0).addScaledVector(sh,r.x).addScaledVector(ch,r.y).addScaledVector(lh,r.z).normalize()}var sh=new z,ch=new z,lh=new z,$={on:typeof location>`u`||new URLSearchParams(location.search).get(`kilicic`)!==`0`,pad:.015,most:1.75,wrist:.4,wristCost:1.6,letGo:10,wristGo:3,armR:.4,hitIn:.04,missIn:.004,rivMost:.8,onGuard:.05,faceFrom:-.1,faceTo:.6,faceRate:10,holdX:1.1,holdMost:.9,backSpan:.3,backRate:4,sweepU0:.85,sweepAt1:.7,coneR:.3,coneRate:14,coneU:.6,pivotR:.24,pivotPad:.03,pivotMost:1.2,pivotRate:8},uh=[[0,`ell`,[0,-.025,-.005,.13,.165,.145]],[1,`cyl`,[-.05,.34,0,-.015,.23,.225]],[1,`cyl`,[.34,.5,0,-.01,.22,.13]],[2,`cyl`,[-.2,.12,0,-.02,.2,.19]]],dh=new z,fh=new z,ph=new z,mh=new z,hh=new z,gh=new G;new G;var _h=new V,vh={upper:.07,fore:.05,thigh:.085,shin:.065},yh=new z,bh=new z,xh=new z,Sh={dy:.025,n:24},Ch=Array.from({length:Sh.n},(e,t)=>Math.cos(t*2*Math.PI/Sh.n)),wh=Array.from({length:Sh.n},(e,t)=>Math.sin(t*2*Math.PI/Sh.n)),Th=new WeakMap;function Eh(e,t){let n=0;e.traverse(e=>{e.isMesh&&e.visible&&(n+=(e.geometry?.attributes.position?.count??0)+1)});let r=Th.get(e);if(r&&r.sig===n)return r;t.updateWorldMatrix(!0,!1);let i=new V().copy(t.matrixWorld).invert(),a=new z,o=[],s=1e9,c=-1e9;e.traverse(t=>{let n=t;if(!n.isMesh||!n.geometry?.attributes.position)return;for(let t=n;t&&t!==e.parent;t=t.parent)if(!t.visible)return;n.updateWorldMatrix(!0,!1);let r=new V().copy(i).multiply(n.matrixWorld),l=n.geometry.attributes.position;for(let e=0;e<l.count;e++)a.fromBufferAttribute(l,e).applyMatrix4(r),o.push(a.x,a.y,a.z),s=Math.min(s,a.y),c=Math.max(c,a.y)});let l=Math.max(0,Math.ceil((c-s)/Sh.dy)),u=Array(l).fill(null);for(let e=0;e<o.length;e+=3){let t=Math.min(l-1,Math.floor((o[e+1]-s)/Sh.dy)),n=u[t]??=new Float32Array(Sh.n).fill(-1e9);for(let t=0;t<Sh.n;t++)n[t]=Math.max(n[t],Ch[t]*o[e]+wh[t]*o[e+2])}return r={y0:s,c:u,sig:n},Th.set(e,r),r}function Dh(e){let t=[];e.helmet?.visible&&e.helmet.parent===e.head&&t.push([e.head,Eh(e.helmet,e.head)]);for(let n of e.pauldron??[])n.visible&&t.push([n,Eh(n,n)]);return t}function Oh(e,t,n,r){let i=e.c.length,a=r=>{let a=r>=0&&r<i?e.c[r]:null;if(!a)return-1;let o=-1e9;for(let e=0;e<Sh.n;e++)o=Math.max(o,Ch[e]*t.x+wh[e]*t.z-a[e]);return n-o},o=(t.y-e.y0)/Sh.dy,s=Math.floor(o);if(o<-n/Sh.dy||o>i+n/Sh.dy)return 0;let c=Math.max(0,Math.min(i-1,s)),l=a(c);if(l<=0)return 0;let u=c;for(;u+1<i&&a(u+1)>0;)u++;let d=c;for(;d-1>=0&&a(d-1)>0;)d--;let f=e.y0+(u+1)*Sh.dy+n-t.y,p=t.y-(e.y0+d*Sh.dy)+n;if(f<=0||p<=0)return 0;let m=l,h=e.c[c],g=-1e9,_=0;for(let e=0;e<Sh.n;e++){let n=Ch[e]*t.x+wh[e]*t.z-h[e];n>g&&(g=n,_=e)}return r.set(Ch[_],0,wh[_]),f<m&&(m=f,r.set(0,1,0)),p<m&&(m=p,r.set(0,-1,0)),m}var kh=0;function Ah(e,t,n,r,i,a,o=!0){let s=0;kh=0;for(let[r,a,o]of uh){let c=r===0?e.head:r===1?e.chest:e.hips;_h.copy(c.matrixWorld).invert(),mh.copy(t).applyMatrix4(_h);let l=0;if(a===`ell`){let e=o[3]+n,t=o[4]+n,r=o[5]+n,i=(mh.x-o[0])/e,a=(mh.y-o[1])/t,s=(mh.z-o[2])/r,c=Math.hypot(i,a,s);c<1&&(l=(1-c)*Math.min(e,t,r),c>.001?yh.set(i/e,a/t,s/r):yh.set(0,0,-1))}else{if(mh.y<o[0]-n||mh.y>o[1]+n)continue;let e=o[4]+n,t=o[5]+n,r=(mh.x-o[2])/e,i=(mh.z-o[3])/t,a=Math.hypot(r,i);a<1&&(l=(1-a)*Math.min(e,t),a>.001?yh.set(r/e,0,i/t):yh.set(0,0,-1))}l>s&&(s=l,i.copy(yh).transformDirection(c.matrixWorld))}for(let[e,r]of a){_h.copy(e.matrixWorld).invert(),mh.copy(t).applyMatrix4(_h);let a=Oh(r,mh,n,yh);a>s&&(s=a,kh=0,i.copy(yh).transformDirection(e.matrixWorld))}if(!o)return s;let c=(e,r,a,o)=>{e.getWorldPosition(bh),r.getWorldPosition(xh).sub(bh);let c=xh.lengthSq();if(c<1e-8)return;let l=Math.max(0,Math.min(1,yh.copy(t).sub(bh).dot(xh)/c));yh.copy(t).sub(bh.addScaledVector(xh,l));let u=a+n-yh.length();u>s&&yh.lengthSq()>1e-10&&(s=u,kh=o,i.copy(yh).normalize())};for(let t=0;t<2;t++)c(e.upper[t],e.fore[t],vh.upper,+(t===r)),t!==r&&c(e.fore[t],e.hand[t],vh.fore,0),c(e.thigh[t],e.shin[t],vh.thigh,0),c(e.shin[t],e.foot[t],vh.shin,0);return s}var jh={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkic`)!==`0`,pad:.006,n:24,moves:[.005,.01,.02,.03],turns:[.02,.04,.06,.08],most:.18,turnMost:.6,lever:.5,tau:.08,elbow:35*Math.PI/180},Mh={share:.45,gap:.014,most:.35,turn:.9,step:.045,held:.08,near:.35,lead:.12,out:.25,breath:.012,rate:3.1},Nh={lift:.3,fwd:.32,hiR:.2,hiDir:[-.93,.33,.12],shareHigh:.35,sideL:.16,sideR:.06,sideFwd:.12,sideFwdR:.36,bow:.15,lean:.35,leanR:.3,outL:.4,outR:.4,shareLo:.15,shareHi:.7,low:.8,lowR:.72,high:1.3,highR:.9,rise:.3,tau:.12,near:.8,step:.1,most:.5,shareLoR:.42,thOn:!0,thR:.33,thY:.08,thFwd:.3,thDir:[.3,-.9,-.05],stepHi:.04,spotLate:!0,give:!0,keep:.2,room:.03,spotOff:.025,spotOffBack:.08,kick:.08,kickDown:.04,kickHi:0,kickDownHi:.02,out:.45,spotOffHi:-.015,kickTh:.03},Ph=new G,Fh=new z,Ih=new z,Lh=new z,Rh=new z,zh=new z,Bh=new z,Vh=new z,Hh=new z;function Uh(e,t,n,r,i,a){let o=Bh.subVectors(t,e),s=Vh.subVectors(r,n),c=Hh.subVectors(e,n),l=o.lengthSq(),u=s.lengthSq(),d=s.dot(c),f=o.dot(c),p=o.dot(s),m=l*u-p*p,h=m>1e-10?Math.max(0,Math.min(1,(p*d-f*u)/m)):0,g=(p*h+d)/u;return g<0?(g=0,h=Math.max(0,Math.min(1,-f/l))):g>1&&(g=1,h=Math.max(0,Math.min(1,(p-f)/l))),i.copy(e).addScaledVector(o,h),a.copy(n).addScaledVector(s,g),i.distanceTo(a)}function Wh(e,t,n,r,i,a,o){if(o){_g(e,t,n,r,i,a);return}let s=e.sword,c=e.hold?.hi??1.3;s.updateWorldMatrix(!0,!1);let l=n.aim===`high`?Mh.share+(Nh.shareHigh-Mh.share)*n.pk:Mh.share;r>0&&(n.k=n.want>=n.k?n.want:Math.max(n.want,n.k-r/Mh.out));let u=n.pk>.5&&(n.aim||n.last)!==`left`&&n.seg&&n.gap>=0&&n.gap<Nh.keep;r>0&&!n.close&&!u&&n.fine.multiplyScalar(Math.exp(-r/(Mh.out*.5))),r>0&&(n.t+=r);let d=t.now===`gsblkI`?Mh.breath*(1-n.k):0;if($h(e,t,n,r,i,a,c),s.updateWorldMatrix(!0,!1),(n.aim===`left`||n.aim===`right`)&&n.k>0&&n.pk>0){let e=Fh.set(0,.14,0).applyMatrix4(s.matrixWorld).y,t=Ih.set(0,c,0).applyMatrix4(s.matrixWorld).y;t-e>.2&&(l+=(Math.max(n.aim===`right`?Nh.shareLoR:Nh.shareLo,Math.min(Nh.shareHi,(n.y0-e)/(t-e)))-l)*n.pk)}n.spot.set(0,.14+(c-.14)*l,0).applyMatrix4(s.matrixWorld),n.on=!0,n.sh=l;let f=n.k*(1-n.pk);if(zh.set(Math.sin(n.t*Mh.rate)*d*.5,Math.cos(n.t*Mh.rate)*d,0).add(Bh.set(0,f>0?Math.max(-Mh.most,Math.min(Mh.most,(n.y-n.spot.y)*f)):0,0)).add(n.fine),zh.lengthSq()>1e-8&&t.shiftGrip(zh),f>0){s.updateWorldMatrix(!0,!1);let e=Fh.set(0,0,0).applyMatrix4(s.matrixWorld),r=Ih.set(0,.14+(c-.14)*l,0).applyMatrix4(s.matrixWorld),i=Lh.subVectors(r,e),a=i.length(),o=n.spot.y+(n.y-n.spot.y)*f+n.fine.y;if(a>.1&&Math.abs(o-r.y)>.01){let n=Math.hypot(i.x,i.z),r=Math.atan2(i.y,n),s=Math.max(r-Mh.turn,Math.min(r+Mh.turn,Math.asin(Math.max(-.95,Math.min(.95,(o-e.y)/a)))));n>.001&&(Rh.set(i.x/n*Math.cos(s),Math.sin(s),i.z/n*Math.cos(s)),t.turnGrip(Ph.setFromUnitVectors(i.normalize(),Rh)))}}}var Gh=new z,Kh=new z,qh=new z,Jh=new z,Yh=new z,Xh=new z,Zh=new G,Qh=new G;function $h(e,t,n,r,i,a,o){let s=Nh,c=n.aim,l=c===`left`?-1:+(c===`right`),u=c===`high`||l!==0||c===`thrust`&&s.thOn;e.head.updateWorldMatrix(!0,!1);let d=e.head.getWorldPosition(qh);if(Gh.set(i-d.x,0,a-d.z),Gh.lengthSq()<1e-6)return;if(Gh.normalize(),Kh.set(-Gh.z,0,Gh.x),u){if(c===`high`)Jh.set(s.hiR,d.y+s.lift,s.fwd),Yh.set(s.hiDir[0],s.hiDir[1],s.hiDir[2]).normalize();else if(c===`thrust`)Jh.set(s.thR,d.y+s.thY,s.thFwd),Yh.set(s.thDir[0],s.thDir[1],s.thDir[2]).normalize();else{Yh.set(l*(l>0?s.outR:s.outL),1,l>0?s.leanR:s.lean).normalize();let e=.14+(o-.14)*Mh.share,t=n.k>0?n.y-e*Yh.y:(s.low+s.high)*.5;Jh.set(l*(l>0?s.sideR:s.sideL),Math.max(l>0?s.lowR:s.low,Math.min(l>0?s.highR:s.high,t)),l>0?s.sideFwdR:s.sideFwd)}if(n.pk<=0)n.pP.copy(Jh),n.pD.copy(Yh);else if(r>0){let e=1-Math.exp(-r/s.tau);n.pP.lerp(Jh,e),n.pD.lerp(Yh,e).normalize()}}if(eg.on){cg(e,t,n,r,u,d);return}if(r>0&&(n.pk=u?t.now===`gsblk`?n.pk:Math.min(1,n.pk+r/s.rise):Math.max(0,n.pk-r/s.rise)),n.pk<=0)return;let f=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};c&&(n.last=c),t.gsOut=(c||n.last)!==`left`&&n.pk>0?Nh.out:0;let p=(c||n.last)===`left`?1:Math.max(0,Math.min(1,t.w)),m=f(n.pk*1.6)*p,h=f(n.pk*1.6-.6)*p,g=e.hand[1].getWorldPosition(Xh);if(Jh.set(d.x,0,d.z).addScaledVector(Kh,n.pP.x).addScaledVector(Gh,n.pP.z+Nh.bow*Math.sin(Math.PI*Math.min(1,n.pk))),Jh.y=n.pP.y,c!==`left`&&t.now===`gsimp`){let e=Math.max(0,Math.min(1,t.recT/(q.give*(t.gsRocked?q.heavy:1))));Jh.addScaledVector(Gh,-(c===`high`?Nh.kickHi:Nh.kick)*e),Jh.y-=(c===`high`?Nh.kickDownHi:Nh.kickDown)*e}t.shiftGrip(Jh.sub(g).multiplyScalar(m)),e.sword.updateWorldMatrix(!0,!1);let _=Xh.set(0,1,0).transformDirection(e.sword.matrixWorld);Jh.set(0,0,0).addScaledVector(Kh,n.pD.x).addScaledVector(Gh,n.pD.z),Jh.y=n.pD.y,Jh.normalize(),Zh.setFromUnitVectors(_,Jh),t.turnGrip(Qh.identity().slerp(Zh,h))}var eg={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkyol`)!==`0`,in:.35,inR:.45,inHi:.35,lag:0,lagHi:-.4,lagTh:0,bow:.25,far:1.75,via:[-.95,.05,-.3],viaHi:[.4,1,-.3],lagHiOut:-.25,viaTh:[.6,.3,-.75],lagThOut:.4},tg=new G,ng=new G,rg=new z,ig=new z,ag=new z,og=new z;function sg(e,t,n,r){return tg.setFromUnitVectors(e,t),ng.identity().slerp(tg,n),r.copy(e).applyQuaternion(ng)}function cg(e,t,n,r,i,a){let o=Nh,s=n.aim,c=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},l=e.hand[1].getWorldPosition(Xh);e.sword.updateWorldMatrix(!0,!1);let u=ag.set(0,1,0).transformDirection(e.sword.matrixWorld);n.tr>=0||(n.tr=0,n.eo=0,rg.subVectors(l,a),(n.r0??=new z).set(rg.dot(Kh),l.y,rg.dot(Gh)),(n.d0??=new z).set(u.dot(Kh),u.y,u.dot(Gh)).normalize()),r>0&&(n.tr+=r);let d=s||n.last,f=d===`right`?eg.inR:d===`high`?eg.inHi:eg.in;r>0&&(n.pk=i?Math.min(1,n.pk+r/f):Math.max(0,n.pk-r/o.rise)),s&&(n.last=s),t.gsOut=o.out,i&&(n.eo=c(n.pk));let p=i?n.eo:Math.min(n.eo??0,c(Math.min(1,t.w))),m=n.r0,h=n.d0,g=s||n.last;if(Jh.set(a.x,0,a.z).addScaledVector(Kh,m.x+(n.pP.x-m.x)*p).addScaledVector(Gh,m.z+(n.pP.z-m.z)*p+(g===`thrust`?eg.bow*Math.sin(Math.PI*p):0)),Jh.y=m.y+(n.pP.y-m.y)*p,g!==`left`&&t.now===`gsimp`){let e=Math.max(0,Math.min(1,t.recT/(q.give*(t.gsRocked?q.heavy:1))));Jh.addScaledVector(Gh,-(g===`high`?o.kickHi:g===`thrust`?o.kickTh:o.kick)*e),Jh.y-=(g===`high`?o.kickDownHi:o.kickDown)*e}t.shiftGrip(Jh.sub(l));let _=ig.copy(n.pD).normalize(),v=rg,y=g===`high`?i?eg.lagHi:eg.lagHiOut:g===`thrust`?i?eg.lagTh:eg.lagThOut:eg.lag,b=y>0?c((p-y)/(1-y)):y<0?Math.min(1,p/(1+y)):p,x=g===`high`;if(x||h.angleTo(_)>eg.far){let e=x?eg.viaHi:g===`thrust`?eg.viaTh:eg.via,t=og.set(e[0],e[1],e[2]).normalize();b<.5?sg(h,t,b*2,v):sg(t,_,b*2-1,v)}else sg(h,_,b,v);e.sword.updateWorldMatrix(!0,!1);let S=ag.set(0,1,0).transformDirection(e.sword.matrixWorld);Jh.set(0,0,0).addScaledVector(Kh,v.x).addScaledVector(Gh,v.z),Jh.y=v.y,Jh.normalize(),t.turnGrip(Zh.setFromUnitVectors(S,Jh))}var lg={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkust`)!==`0`,lead:.2,at:[-.1,.1,.45],back:.3},ug=new z,dg=new z,fg=new z,pg=new z;function mg(e,t,n,r,i,a,o){let s=t.recT,c=t.meetAt,l=lg,u=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},d=s<=c?u((s-(c-l.lead))/l.lead):+(s-c<.02);a.k=d>=a.k||o<=0?o>0||d>=a.k?d:a.k:Math.max(d,a.k-o/l.back);let f=u(a.k);if(f<=0)return;let p=e.sword,m=e.hold?.hi??.87;p.updateWorldMatrix(!0,!1);let h=fg.set(0,.14,0).applyMatrix4(p.matrixWorld),g=pg.set(0,m,0).applyMatrix4(p.matrixWorld).sub(h),_=g.lengthSq();if(_<1e-4)return;let v=dg.copy(h).addScaledVector(g,Math.max(0,Math.min(1,ug.subVectors(n,h).dot(g)/_)));e.root.updateWorldMatrix(!0,!1);let y=r-e.root.position.x,b=i-e.root.position.z,x=Math.hypot(y,b)||1,S=[y/x,b/x];e.head.updateWorldMatrix(!0,!1);let C=e.head.getWorldPosition(fg),w=e.hand[1].getWorldPosition(pg);ug.set(C.x-S[1]*l.at[0]+S[0]*l.at[2],C.y+l.at[1],C.z+S[0]*l.at[0]+S[1]*l.at[2]).sub(w).multiplyScalar(f),t.liftStrike(ug,v,p)}var hg={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkdurt`)!==`0`,lead:.1,back:.25};function gg(e,t,n,r,i){let a=t.recT,o=t.meetAt,s=hg,c=a<=o+.02&&a>=0?(e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)})((a-(o-s.lead))/s.lead):0;r.k=c>=r.k||i<=0?i>0||c>=r.k?c:r.k:Math.max(c,r.k-i/s.back),!(r.k<=0)&&(e.sword.updateWorldMatrix(!0,!1),t.liftStrike(ug.set(0,0,0),n,e.sword,r.k))}function _g(e,t,n,r,i,a){let o=e.sword,s=e.hold?.hi??1.3;if(n.gap=-1,!n.seg)return;o.updateWorldMatrix(!0,!1),Fh.set(0,.14,0).applyMatrix4(o.matrixWorld),Ih.set(0,s,0).applyMatrix4(o.matrixWorld);let c=Uh(Fh,Ih,n.a,n.b,Lh,Rh);n.gap=c;let l=n.pk>.5,u=l?Nh.near:Mh.near,d=l?Nh.most:Mh.most,f=Nh.give&&l&&n.aim!==`left`&&r>0&&c>.001&&c<Nh.keep,p=f&&(Rh.x-Lh.x)*(i-Lh.x)+(Rh.z-Lh.z)*(a-Lh.z)<0,m=p||f&&!n.close&&c<Nh.room;if(!m&&(!n.close||r<=0||c>u))return;c>.001?zh.subVectors(Rh,Lh).divideScalar(c):(zh.crossVectors(Bh.subVectors(Ih,Fh),Vh.subVectors(n.b,n.a)),zh.lengthSq()<1e-10&&zh.set(i-Lh.x,0,a-Lh.z),zh.normalize(),zh.x*(i-Lh.x)+zh.z*(a-Lh.z)<0&&zh.negate());let h=n.held||m?Mh.held*(l?Math.min(1,r*60):1):l?(n.aim===`high`||n.aim===`right`?Nh.stepHi:Nh.step)*Math.min(1,r*60):Mh.step,g=Math.max(-h,Math.min(h,p?c+Nh.room:m?c-Nh.room:c-Mh.gap));if(Math.abs(g)<5e-4)return;zh.multiplyScalar(g);let _=Bh.copy(n.fine).add(zh),v=_.length();v>d&&!l||(v>d&&_.multiplyScalar(d/v),zh.subVectors(_,n.fine),n.fine.copy(_),t.shiftGrip(zh))}var vg=(e,t)=>xg.copy(e.upper[t].position).sub(e.fore[t].position).angleTo(bg.copy(e.hand[t].position).sub(e.fore[t].position)),yg=new z,bg=new z,xg=new z,Sg=new z,Cg=new z,wg=new z,Tg=new z,Eg=new G,Dg=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)(e||t||n)&&Dg.push(new z(e,t,n).normalize());function Og(e,t){let n=Math.min(0,e.hold?.lo??-.1),r=e.hold?.hi??.87;e.root.updateMatrixWorld(!0);let i=0;for(let a=0;a<=jh.n;a++){let o=n+(r-n)*a/jh.n;e.sword.localToWorld(bg.set(0,o,0)),i=Math.max(i,Ah(e,bg,jh.pad,1,xg,t,o>=.14))}return i}var kg={moves:[.002,.005,.01,.02,.03],turns:[.005,.01,.02,.04,.06,.08]},Ag=[[1,1],[0,1],[1,0],[.5,.5],[0,.5],[.5,0],[.25,.25]],jg=new G,Mg=new z,Ng=new z,Pg=new G;function Fg(e,t){e.root.updateMatrixWorld(!0),e.hand[1].getWorldPosition(t.t).sub(Mg)}function Ig(e,t,n,r){let i=Dh(e),a=Qo.k===1&&t.now===`gsh1`;e.root.updateMatrixWorld(!0),e.hand[1].getWorldPosition(Mg);let o=!1;if(r>0){let s=Math.exp(-r/jh.tau);if(a&&(n.t.lengthSq()>1e-8||Math.abs(n.q.w)<1-1e-7)){t.keepArms(!0),n.t.lengthSq()>1e-8&&t.shiftGrip(Sg.copy(n.t)),Math.abs(n.q.w)<1-1e-7&&t.turnGrip(n.q);let r=Og(e,i);if(t.keepArms(!1),r>1e-4)n.miss&&(n.t.multiplyScalar(s),n.q.slerp(jg.identity(),1-s));else for(let[r,a]of Ag){if(Ng.copy(n.t).multiplyScalar(1-(1-s)*r),Pg.copy(n.q).slerp(jg.identity(),(1-s)*a),Ng.lengthSq()>1e-8&&t.shiftGrip(Sg.copy(Ng)),Math.abs(Pg.w)<1-1e-7&&t.turnGrip(Pg),Og(e,i)<=1e-4){n.t.copy(Ng),n.q.copy(Pg),o=!0;break}t.keepArms(!1)}}else a?o=!0:(n.t.multiplyScalar(s),n.q.slerp(jg.identity(),1-s))}o||(n.t.lengthSq()>1e-8&&t.shiftGrip(Sg.copy(n.t)),Math.abs(n.q.w)<1-1e-7&&t.turnGrip(n.q));let s=Og(e,i);if(s<=1e-4){n.miss=!1,Fg(e,n);return}let c=n.way;t.keepArms(!0);let l=1/0,u=s,d=0,f=-1,p=0,m=(n,r,o,s)=>{t.keepArms(!1),n===1?t.shiftGrip(Sg.copy(Dg[r]).multiplyScalar(o)):t.turnGrip(Eg.setFromAxisAngle(h(r),o));let m=vg(e,1),g=m<jh.elbow||a&&m>Qo.lock?1/0:Og(e,i),_=s+(g<=1e-4?.004*(1-(n===1?Dg[r]:wg).dot(c)):0);g<=1e-4&&_<l?(l=_,d=n,f=r,p=o):l===1/0&&g<u&&(u=g,d=n,f=r,p=o)};e.root.updateMatrixWorld(!0),Tg.set(0,1,0).transformDirection(e.sword.matrixWorld),yg.set(0,1,0).cross(Tg),yg.lengthSq()<1e-6&&yg.set(1,0,0).cross(Tg),yg.normalize(),Cg.crossVectors(Tg,yg);let h=e=>wg.copy(yg).multiplyScalar(Math.cos(e*Math.PI/6)).addScaledVector(Cg,Math.sin(e*Math.PI/6)),g=0,_=a?kg.moves:jh.moves,v=a?kg.turns:jh.turns;for(let e of _){for(;g<v.length&&v[g]*jh.lever<=e;){let e=v[g++];if(e*jh.lever<l)for(let t=0;t<12;t++)m(2,t,e,e*jh.lever)}if(e>=l)break;for(let t=0;t<Dg.length;t++)m(1,t,e,e)}if(t.keepArms(!1),n.miss=l===1/0,f<0){Fg(e,n);return}d===1?(Sg.copy(Dg[f]).multiplyScalar(p),t.shiftGrip(Sg),n.t.add(Sg),c.copy(Dg[f])):(Eg.setFromAxisAngle(h(f),p),t.turnGrip(Eg),n.q.premultiply(Eg),c.copy(wg));let y=n.t.length(),b=jh.most;y>b&&n.t.multiplyScalar(b/y);let x=2*Math.acos(Math.min(1,Math.abs(n.q.w))),S=jh.turnMost;x>S&&n.q.slerp(jg.identity(),1-S/x),Fg(e,n),e.root.updateMatrixWorld(!0)}var Lg=new z,Rg=new z,zg=new G,Bg=new G,Vg=new G;function Hg(e,t,n){e.upper[t].getWorldPosition(Lg);for(let r of[e.upper[t],e.fore[t],e.hand[t]]){r.getWorldPosition(Rg).sub(Lg).applyQuaternion(n).add(Lg),r.getWorldQuaternion(Bg).premultiply(n);let e=r.parent;e.updateWorldMatrix(!0,!1),r.position.copy(e.worldToLocal(Rg)),r.quaternion.copy(e.getWorldQuaternion(Vg).invert().multiply(Bg)),r.updateMatrixWorld(!0)}}function Ug(e,t,n){let r=e.hand[t];r.parent.getWorldQuaternion(Bg),Vg.copy(n).premultiply(Bg.clone().invert()).multiply(Bg),r.quaternion.premultiply(Vg),r.updateMatrixWorld(!0)}var Wg={arm:!0,q:new G},Gg=new z,Kg=new z,qg=new z,Jg=new z,Yg=new z,Xg=new G,Zg=new z,Qg=new z,$g=new z,e_=new G,t_=new z,n_=new z,r_=new z,i_=new z,a_=new z,o_=new G,s_=Array.from({length:25},()=>new z),c_=Array.from({length:25},()=>new z),l_=new G,u_=new G,d_=new G,f_=new G,p_=e=>2*Math.acos(Math.min(1,Math.abs(e.w))),m_=[.03,.06,.1,.14,.19,.25,.31,.38,.46,.55,.65,.76,.88,1,1.15,1.3],h_=16,g_=24,__={inv:[new V,new V,new V],hinv:[],hs:[],rods:[]},v_=new z,y_=new z,b_=new z;function x_(e,t,n,r){let i=0;for(let[r,a,o]of uh)if(y_.copy(t).applyMatrix4(e.inv[r]),a===`ell`){let e=o[3]+n,t=o[4]+n,r=o[5]+n,a=Math.hypot((y_.x-o[0])/e,(y_.y-o[1])/t,(y_.z-o[2])/r);a<1&&(i=Math.max(i,(1-a)*Math.min(e,t,r)))}else if(y_.y>=o[0]-n&&y_.y<=o[1]+n){let e=o[4]+n,t=o[5]+n,r=Math.hypot((y_.x-o[2])/e,(y_.z-o[3])/t);r<1&&(i=Math.max(i,(1-r)*Math.min(e,t)))}for(let r=0;r<e.hs.length;r++)i=Math.max(i,Oh(e.hs[r],y_.copy(t).applyMatrix4(e.hinv[r]),n,b_));for(let[a,o,s,c]of e.rods){if(r&&c)continue;let e=o.lengthSq();if(e<1e-8)continue;let l=Math.max(0,Math.min(1,v_.copy(t).sub(a).dot(o)/e));i=Math.max(i,s+n-v_.copy(a).addScaledVector(o,l).distanceTo(t))}return i}function S_(e,t,n){let r=__;[e.head,e.chest,e.hips].forEach((e,t)=>r.inv[t].copy(e.matrixWorld).invert()),r.hs.length=0,n.forEach(([e,t],n)=>{(r.hinv[n]??=new V).copy(e.matrixWorld).invert(),r.hs.push(t)}),r.rods.length=0;let i=(e,t,n,i)=>{let a=e.getWorldPosition(new z);r.rods.push([a,t.getWorldPosition(new z).sub(a),n,i])};for(let n=0;n<2;n++)i(e.upper[n],e.fore[n],vh.upper,n===t),n!==t&&i(e.fore[n],e.hand[n],vh.fore,!1),i(e.thigh[n],e.shin[n],vh.thigh,!1),i(e.shin[n],e.foot[n],vh.shin,!1);return r}var C_=Array.from({length:25},()=>new z),w_=new z,T_=new z,E_=new z,D_=new z,O_=new z,k_=new G,A_=new z;function j_(e,t,n,r,i,a,o){let s=e.hold?.hi??.87,c=S_(e,t,n),l=$.pad;for(let t=0;t<=g_;t++)e.sword.localToWorld(C_[t].set(0,.14+(s-.14)*t/g_,0));let u=0;for(let e=0;e<=g_;e++)u=Math.max(u,x_(c,C_[e],l,!1));if(u<=1e-4)return 0;let d=1/0,f=u,p=!1;for(let n of[!0,!1]){let s=n?r:i;if(s<.02)continue;(n?e.upper[t]:e.hand[t]).getWorldPosition(A_),T_.copy(C_[g_]).sub(A_);let u=T_.length();if(!(u<.001)){T_.divideScalar(u),E_.set(0,1,0).cross(T_),E_.lengthSq()<1e-6&&E_.set(1,0,0).cross(T_),E_.normalize(),D_.crossVectors(T_,E_);for(let e of m_){if(e>s+1e-6)break;let t=e*u*(n?1:$.wristCost);if(t>=d)break;for(let r=0;r<h_;r++){let i=r*2*Math.PI/h_;O_.copy(E_).multiplyScalar(Math.cos(i)).addScaledVector(D_,Math.sin(i)),k_.setFromAxisAngle(O_,e);let s=0;for(let e=0;e<=g_&&s<=f;e++)s=Math.max(s,x_(c,w_.copy(C_[e]).sub(A_).applyQuaternion(k_).add(A_),l,n));let u=t+(s<=1e-4?.01*(1-O_.dot(a)):0);s<=1e-4&&u<d?(d=u,p=!0,o.arm=n,o.q.copy(k_)):!p&&s<f&&(f=s,o.arm=n,o.q.copy(k_))}}}}return p?1:f<u?2:0}function M_(e,t,n,r){let i=e.hold?.hi??.87;e.root.updateMatrixWorld(!0);let a=e.chest.getWorldQuaternion(l_),o=Dh(e),s=(e,t)=>{let n=p_(e);if(n<1e-5){e.identity();return}e.slerp(zg.identity(),1-Math.max(0,n-t*r)/n)};r>0&&(s(n.arm,$.letGo),s(n.wrist,$.wristGo)),f_.copy(a).invert(),u_.copy(a).multiply(n.arm).multiply(f_),d_.copy(a).multiply(n.wrist).multiply(f_),p_(u_)>1e-5&&Hg(e,t,u_),p_(d_)>1e-5&&Ug(e,t,d_);let c=p_(u_),l=p_(d_);for(let i=0;i<2;i++){Lg.copy(n.ax).applyQuaternion(a);let i=j_(e,t,o,$.most-c,$.wrist-l,Lg,Wg);if(!i)break;Wg.arm?(Hg(e,t,Wg.q),u_.premultiply(Wg.q),c=p_(u_)):(Ug(e,t,Wg.q),d_.premultiply(Wg.q),l=p_(d_));let s=Math.sqrt(Math.max(0,1-Wg.q.w*Wg.q.w));if(s>1e-6&&r>0&&n.ax.set(Wg.q.x/s,Wg.q.y/s,Wg.q.z/s).applyQuaternion(f_),i===1)break}for(let n=0;n<10;n++){let n=0,r=0,a=0;for(let s=0;s<=24;s++){fh.set(0,.14+(i-.14)*s/24,0),e.sword.localToWorld(fh);let c=Ah(e,fh,$.pad,t,ph,o);c>n&&(n=c,hh.copy(ph),r=s,a=kh)}if(n<=1e-4)break;fh.set(0,.14+(i-.14)*r/24,0),e.sword.localToWorld(fh);let s=a===0&&c<$.most-1e-4,u=l<$.wrist-1e-4,d=s&&(!u||e.upper[t].getWorldPosition(dh).distanceTo(fh)>=$.armR);if(!d&&!u)break;(d?e.upper[t]:e.hand[t]).getWorldPosition(dh),mh.copy(fh).sub(dh);let f=mh.length();if(f<.001||(hh.addScaledVector(mh,-hh.dot(mh)/(f*f)),hh.lengthSq()<1e-8))break;let p=Math.min(d?$.most-c:$.wrist-l,Math.atan2(n+.002,f));ph.crossVectors(mh,hh).normalize(),gh.setFromAxisAngle(ph,p),d?(Hg(e,t,gh),u_.premultiply(gh),c=p_(u_)):(Ug(e,t,gh),d_.premultiply(gh),l=p_(d_))}r<=0||(n.arm.copy(f_).multiply(u_).multiply(a),n.wrist.copy(f_).multiply(d_).multiply(a),n.armA=c,n.wristA=l)}var N_={on:typeof location>`u`||new URLSearchParams(location.search).get(`blok`)!==`0`},P_=9,F_=.35,I_=.3,L_={on:typeof location>`u`||new URLSearchParams(location.search).get(`kilicblok`)!==`0`,fade:.14},R_={in:.06,hold:.2,secs:.55,back:.34,up:.14,across:.2,blade:1.3,turn:.3,weight:.05},z_={more:.15,most:1.6},B_={in:.08,hold:.55,wide:.32,up:.12,back:.1,blade:1,turn:.38,head:.12,weight:.06},V_=.5;function H_(e,t,n,r=n){if(e<=1||e>=2)return e;let i=e-1,a=Math.max(.2,Math.min(.8,t));return i<a?1+a*(i/a)**+n:1+a+(1-a)*(1-(1-(i-a)/(1-a))**r)}var U_=1.4,W_=.4,G_={past:.17,landed:.7,miss:.15,hips:.5},K_=e=>1.5+.9*Math.max(0,Math.min(1,((e.weight??1)-.72)/.7))+(e.heavy?.3:0),q_=new z,J_=new z,Y_=new G,X_=new z,Z_=new z,Q_=new z,$_=new z;function ev(e,t,n,r,i,a){let o=t.x-e.x,s=t.y-e.y,c=t.z-e.z,l=r.x-n.x,u=r.y-n.y,d=r.z-n.z,f=e.x-n.x,p=e.y-n.y,m=e.z-n.z,h=o*o+s*s+c*c,g=o*l+s*u+c*d,_=l*l+u*u+d*d,v=o*f+s*p+c*m,y=l*f+u*p+d*m,b=h*_-g*g,x=b>1e-9?Math.max(0,Math.min(1,(g*y-_*v)/b)):0,S=_>1e-9?(g*x+y)/_:0;return S<0?(S=0,x=h>1e-9?Math.max(0,Math.min(1,-v/h)):0):S>1&&(S=1,x=h>1e-9?Math.max(0,Math.min(1,(g-v)/h)):0),i.set(e.x+o*x,e.y+s*x,e.z+c*x),a.set(n.x+l*S,n.y+u*S,n.z+d*S),i.distanceTo(a)}var tv=new z,nv=new i,rv=.01,iv=.03,av=.12,ov=14,sv=10,cv=new z,lv=new z,uv=new z,dv=new z,fv=new z,pv=new z,mv=new z,hv=new z,gv=new G,_v=new G,vv=new V,yv=.05,bv=new z,xv=new z,Sv=.18,Cv=[.5,-.5,1,-1,1.5,-1.5,2.1,-2.1,2.8,-2.8],wv=new z,Tv=new z,Ev=new z,Dv=new z,Ov=new z,kv=new z,Av=new z;function jv(e,t,n,r,i,a){if(wv.copy(e).applyMatrix4(t),wv.y<r[2]||wv.y>r[3])return 0;let o=r[0]+i,s=r[1]+i,c=wv.x/o,l=wv.z/s,u=Math.hypot(c,l);if(u>=1)return 0;u<.05?(c=0,l=-1):(c/=u,l/=u),wv.set(c*o*(1-u),0,l*s*(1-u));let d=wv.length();return a.add(wv.applyQuaternion(n)),d}function Mv(e,t,n,r){let i=W.ankleBack*Math.cos(n)-W.ankleUp*Math.sin(n),a=W.ankleBack*Math.sin(n)+W.ankleUp*Math.cos(n);return r.set(e.x+i*Math.sin(t),e.y+a,e.z+i*Math.cos(t))}var Nv=1.7,Pv={on:typeof location>`u`||new URLSearchParams(location.search).get(`mocap`)!==`0`},Fv={on:typeof location>`u`||new URLSearchParams(location.search).get(`mcblok`)!==`0`,in:.12,out:.25,from:.3,to:.85},Iv=.16,Lv={l1:`mc_slash`,l2:`mc_l2`,l3:`mc_l3`,stab:`mc_l3`,heavy:`mc_heavy`},Rv={on:!1},zv=.02,Bv={inS:.04,outS:.14},Vv={on:typeof location>`u`||new URLSearchParams(location.search).get(`anim`)!==`0`},Hv={k:typeof location>`u`?1:+(new URLSearchParams(location.search).get(`titre`)??1)||0,push:.12,across:.9,rise:.6,tilt:.19,roll:.13,lean:.05,w:38,tau:.17,secs:.42,more:.06,buzz:.05,buzzHz:21,buzzTau:.06},Uv={on:typeof location>`u`||new URLSearchParams(location.search).get(`blokyuru`)!==`0`,len:.65,dur:.7,lift:.55,land:.8},Wv=new z,Gv=new z,Kv=new z,qv=new z,Jv=new G,Yv=new G,Xv={on:typeof location>`u`||new URLSearchParams(location.search).get(`kalkis`)!==`0`},Zv={on:(()=>{if(typeof location>`u`)return!1;let e=new URLSearchParams(location.search),t=e.get(`kalkma`);return t?t===`1`:e.get(`mocap`)===`1`})()},Qv={on:typeof location<`u`&&new URLSearchParams(location.search).get(`olme2`)===`1`},$v={on:typeof location>`u`||new URLSearchParams(location.search).get(`olumyer`)!==`0`},ey={on:typeof location>`u`||new URLSearchParams(location.search).get(`bilek`)===`1`,up:31*Math.PI/180,down:50*Math.PI/180,roll:21*Math.PI/180,twist:26*Math.PI/180,sand:.03,ball:.12,knee:.13,sink:.012},ty=new G,ny=new G,ry=new G,iy=new G,ay=new $t,oy=new z,sy=new z,cy=new z,ly=new z,uy=new z,dy=new z,fy=new z,py=new z,my=[new z(0,.006,-.06),new z(0,.006,.13)],hy=new z(0,W.ankleUp,W.ankleBack),gy=[[new z(0,.064,-.047),.058],[new z(0,.064,.118),.058],[new z(0,.091,.126),.08]],_y=new z,vy=new z;function yy(e,t,n){let r=e.thigh[t],i=e.shin[t],a=e.foot[t],o=r.position,s=i.position,c=W.thigh,l=W.shin,u=dy.copy(n).sub(o),d=u.length();if(d<1e-5||d>c+l-.002)return!1;u.divideScalar(d),d=Math.max(Math.abs(c-l)+.001,d);let f=fy.copy(s).sub(o);if(f.addScaledVector(u,-f.dot(u)),f.lengthSq()<1e-8)return!1;f.normalize();let p=(c*c-l*l+d*d)/(2*d),m=Math.sqrt(Math.max(0,c*c-p*p)),h=oy.copy(o).addScaledVector(u,p).addScaledVector(f,m),g=sy.copy(o).addScaledVector(u,d);r.quaternion.premultiply(ty.setFromUnitVectors(uy.copy(s).sub(o).normalize(),ly.copy(h).sub(o).normalize()));let _=uy.set(0,-1,0).applyQuaternion(i.quaternion);return i.position.copy(h),i.quaternion.premultiply(ty.setFromUnitVectors(_,ly.copy(g).sub(h).normalize())),a.position.copy(g).sub(py.copy(hy).applyQuaternion(a.quaternion)),!0}var by=e=>{let t=9;for(let[n,r]of gy)t=Math.min(t,oy.copy(n).applyQuaternion(e.quaternion).add(e.position).y-r);return t},xy=new WeakMap;function Sy(e){let t=0;e.traverse(()=>{t++});let n=xy.get(e);if(n&&n.n===t)return n.p;let r=[];e.updateMatrixWorld(!0);let i=new V().copy(e.matrixWorld).invert(),a=new V,o=new z;e.traverse(e=>{let t=e.isMesh?e.geometry?.attributes?.position:null;if(!t)return;a.multiplyMatrices(i,e.matrixWorld);let n=Math.max(1,Math.floor(t.count/300));for(let e=0;e<t.count;e+=n)o.fromBufferAttribute(t,e).applyMatrix4(a),r.push(o.x,o.y,o.z)});let s=new Float32Array(r);return xy.set(e,{n:t,p:s}),s}var Cy=new z,wy=new G,Ty=new z,Ey=new z,Dy=new z;function Oy(e,t,n){let r=Sy(e);wy.copy(n).multiply(e.quaternion),Ty.copy(e.position).sub(t).applyQuaternion(n).add(t);let i=9;for(let e=0;e<r.length;e+=3)i=Math.min(i,Cy.set(r[e],r[e+1],r[e+2]).applyQuaternion(wy).add(Ty).y);return r.length?i:Ty.y}var ky=.16,Ay=.005,jy=.11,My=.75,Ny=.01,Py=.5,Fy=.2,Iy=new G,Ly=new G,Ry=new z,zy=new z,By=e=>Math.min(1,Math.max(0,e));function Vy(e,t,n,r,i){e.quaternion.premultiply(i),t.position.sub(r).applyQuaternion(i).add(r),t.quaternion.premultiply(i),n.position.sub(r).applyQuaternion(i).add(r),n.quaternion.premultiply(i)}function Hy(e){e.root.updateMatrixWorld(!0);let t=e.head.getWorldPosition(Dy).y-e.root.position.y,n=e.hips.getWorldPosition(Dy).y-e.root.position.y,r=By((.58-t)/ky),i=By((My-n)/ky);if(!(r<=0&&i<=0))for(let t=0;t<2;t++){let n=e.thigh[t],a=e.shin[t],o=e.foot[t],s=n.position,c=r*By((Py-s.y)/ky);if(c>0&&Oy(o,s,Iy.identity())>.006&&(Ry.copy(o.position).sub(s).cross(Uy),Ry.lengthSq()>1e-8)){Ry.normalize();let e=e=>zy.copy(a.position).sub(s).applyQuaternion(Ly.setFromAxisAngle(Ry,-e)).add(s).y,t=e=>Oy(o,s,Ly.setFromAxisAngle(Ry,-e)),r=.8;if(!(t(r)>Ay&&e(r)>=jy)){let n=0,i=r;for(let r=0;r<14;r++){let r=(n+i)/2;t(r)>Ay&&e(r)>=jy?n=r:i=r}r=n}let i=r*c;i>=1e-4&&Vy(n,a,o,s,Iy.setFromAxisAngle(Ry,-i))}let l=c*By((Fy-a.position.y)/.08);if(l>0&&Oy(o,s,Iy.identity())>.006){let e=a.position,t=Cy.copy(hy).applyQuaternion(o.quaternion).add(o.position),n=Ty.copy(e).sub(s).normalize(),r=Ey.copy(t).sub(e).normalize(),i=Math.acos(Math.max(-1,Math.min(1,n.dot(r))));if(i>=.05){let t=Ry.crossVectors(r,n).normalize(),s=n=>Oy(o,e,Ly.setFromAxisAngle(t,n)),c=i/24,u=0,d=s(0);for(let e=1;e<=24&&d>Ay;e++){let t=s(e*c);if(t>=d)break;if(t<=Ay){let t=u,n=e*c;for(let e=0;e<10;e++){let e=(t+n)/2;s(e)>Ay?t=e:n=e}u=t;break}u=e*c,d=t}let f=u*l;f>=1e-4&&(Iy.setFromAxisAngle(t,f),a.quaternion.premultiply(Iy),o.position.sub(e).applyQuaternion(Iy).add(e),o.quaternion.premultiply(Iy))}}if(i>0){let e=e=>Cy.set(0,-W.shin,0).applyQuaternion(a.quaternion).add(a.position).sub(s).applyQuaternion(e).y+s.y;if(e(Iy.identity())>s.y-Ny&&(Ry.copy(o.position).sub(s).cross(Uy),Ry.lengthSq()>1e-8)){Ry.normalize();let t=e=>zy.copy(a.position).sub(s).applyQuaternion(Ly.setFromAxisAngle(Ry,-e)).add(s).y,r=0,c=1.2;if(e(Ly.setFromAxisAngle(Ry,-c))>s.y-Ny&&t(c)>=jy)r=c;else for(let n=0;n<14;n++){let n=(r+c)/2;e(Ly.setFromAxisAngle(Ry,-n))>s.y-Ny&&t(n)>=jy?r=n:c=n}let l=c*i;l>=1e-4&&Vy(n,a,o,s,Iy.setFromAxisAngle(Ry,-l))}let t=s.y-Ny;if(e(Iy.identity())>t){let e=a.position,n=Ty.copy(e).sub(s).normalize(),r=Ey.set(0,-1,0).applyQuaternion(a.quaternion),c=Math.acos(Math.max(-1,Math.min(1,n.dot(r))));if(Ry.crossVectors(r,n),Ry.lengthSq()>1e-8){Ry.normalize();let n=t=>Cy.set(0,-W.shin,0).applyQuaternion(Ly.setFromAxisAngle(Ry,t).multiply(a.quaternion)).y+e.y,r=n(.02)<n(-.02)?1:-1,s=r>0?c:Math.max(0,2.4-c),l=0,u=Math.min(s,.8);if(n(r*u)>t)l=u;else for(let e=0;e<14;e++){let e=(l+u)/2;n(r*e)>t?l=e:u=e}let d=u*i;d>=1e-4&&(Iy.setFromAxisAngle(Ry,r*d),a.quaternion.premultiply(Iy),o.position.sub(e).applyQuaternion(Iy).add(e),o.quaternion.premultiply(Iy))}}}}}var Uy=new z(0,1,0);function Wy(e,t){let n=e.root;n.updateMatrixWorld(!0);let r=n.position.y;for(let n=0;n<2;n++){let i=e.shin[n],a=e.foot[n];for(let o=0;o<5;o++){let o=ty.copy(i.quaternion).invert().multiply(a.quaternion);ay.setFromQuaternion(o,`XYZ`);let s=Math.max(-ey.down,Math.min(ey.up,ay.x)),c=Math.max(-ey.twist,Math.min(ey.twist,ay.y)),l=Math.max(-ey.roll,Math.min(ey.roll,ay.z));if(Math.abs(s-ay.x)+Math.abs(c-ay.y)+Math.abs(l-ay.z)<1e-4)break;let u=oy.copy(my[0]).applyQuaternion(a.quaternion).add(a.position),d=sy.copy(my[1]).applyQuaternion(a.quaternion).add(a.position),f=u.y<d.y?u:d,p=a.position.y+r<ey.ball,m=cy.copy(p?a.position:f),h=Math.min(f.y,a.position.y)+r<ey.sand,g=i.position.y+r<ey.knee;if(h&&Math.abs(c-ay.y)>1e-4){i.quaternion.premultiply(ty.setFromAxisAngle(ly.set(0,-1,0).applyQuaternion(i.quaternion),(c-ay.y)*t));continue}let _=ny.copy(i.quaternion).multiply(ty.setFromEuler(ay.set(s,h?ay.y:c,l,`XYZ`)));t<1&&_.slerp(a.quaternion,1-t);let v=uy.copy(hy).applyQuaternion(a.quaternion).add(a.position);if(!(p||h)||g){a.quaternion.copy(_),a.position.copy(v).sub(oy.copy(hy).applyQuaternion(_));break}let y=ly.copy(m).sub(a.position).applyQuaternion(ty.copy(a.quaternion).invert()),b=ry.copy(a.quaternion),x=_y,S=!1;for(let t of[1,.75,.5,.25])if(iy.copy(b).slerp(_,t),x.copy(hy).applyQuaternion(iy).add(m).sub(dy.copy(y).applyQuaternion(iy)),x.distanceTo(e.thigh[n].position)<W.thigh+W.shin-.002){S=!0;break}if(!S)break;if(a.quaternion.copy(iy),!yy(e,n,x)){a.quaternion.copy(b);break}}let o=by(a)+r;if(o<-ey.sink){if(i.position.y+r>=ey.knee){let r=_y.copy(hy).applyQuaternion(a.quaternion).add(a.position);r.y+=(-o-ey.sink*.5)*t,yy(e,n,r)}else{let e=vy.copy(hy).applyQuaternion(a.quaternion).add(a.position),n=ry.copy(a.quaternion);ay.setFromQuaternion(ty.copy(i.quaternion).invert().multiply(n),`XYZ`);let s=ay.x,c=ay.y,l=ay.z,u=o,d=!1;search:for(let t=3;t<=60;t+=3)for(let n of[1,-1]){let o=s+n*t*Math.PI/180;if(o>ey.up||o<-ey.down)continue;a.quaternion.copy(i.quaternion).multiply(ty.setFromEuler(ay.set(o,c,l,`XYZ`))),a.position.copy(e).sub(oy.copy(hy).applyQuaternion(a.quaternion));let f=by(a)+r;if(f>u+1e-4&&(u=f,iy.copy(a.quaternion),d=!0),f>=-ey.sink*.5)break search}a.quaternion.copy(d?n.slerp(iy,t):n),a.position.copy(e).sub(oy.copy(hy).applyQuaternion(a.quaternion))}}}}var Gy=.6,Ky=.24,qy=.45,Jy=.2,Yy=[.24,.2],Xy=.95,Zy=.55,Qy=[.1,.12],$y=[2.1,.3],eb=.2,tb=.45,nb=1.25;function rb(e){let t=(e.cmu??-1)>=0?nb:1,n=Yy[0]*t,r=Yy[1]*t,i=e.st,a=e.u>1e-4?e.st/e.u:1.8,o=n+r,s=Math.max(Zy,Math.min(Xy,a-o-.12)),c=Math.max(0,a-o-s);return i<n?i/n*.12:i<o?.12+.1*((i-n)/r):i<o+c?.22+.28*((i-o)/Math.max(.001,c)):Math.min(1,.5+.5*((i-o-c)/s))}var ib=S.drop,ab=S.up;function ob(e){let t=e.st,n=e.u>1e-4?e.st/e.u:.8,r=Math.min(ab,Math.max(.3,n-ib)),i=Math.max(0,n-ib-r);return t<ib?t/ib*.3:t<ib+i?.3+.25*((t-ib)/Math.max(.001,i)):Math.min(1,.55+.45*((t-ib-i)/r))}var sb=.14,cb=.06,lb=.1,ub=[.75,-.6,.15],db=new z,fb={fall:3.6,sink:2.2,rise:1.5,g:8.8,v0:.25,stand:-.08,low:.08,fwd:.42,back:.3,side:.3},pb=new Set([`free`,`attack`,`charge`,`hit`,`stagger`,`block`,`bind`,`winded`,`feat`,`victory`]),mb=e=>({p:Array(e).fill(0),v:Array(e).fill(0)});function hb(e,t,n,r,i){let a=Math.max(1,Math.ceil(r*240)),o=r/a;for(let r=0;r<a;r++)for(let r=0;r<e.p.length;r++)e.v[r]+=(t*t*((i?i[r]:0)-e.p[r])-2*n*t*e.v[r])*o,e.p[r]+=e.v[r]*o}var gb={left:[.22,-.13,.18],right:[-.22,-.13,-.18],high:[.05,.24,0],thrust:[0,.28,0],"":[.1,-.26,0]},_b={left:[.9,-.5],right:[-.9,-.5],high:[0,-.4],thrust:[0,-1.3],"":[0,-1.1]},vb=(W.upper+W.fore)*.94,yb=new z,bb=new z,xb=new G,Sb=.62,Cb=(e,t)=>e.set(t[0],t[1],-t[2]),wb=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2,Tb=class{m;pose=Fe(l);cine=null;cineK=0;from=Fe(l);target=Fe(l);work=Fe(l);tmp=Fe(l);fadeT=1;fadeDur=.1;key=``;feet=[];drop=0;odrop=0;sway=0;osway=0;acc=0;rx=0;rz=0;ryaw=0;tabF=0;tabB=0;thighA=[0,0];rimA=[0,0];need=[0,0];inv=new V;reb=Fe(l);time=Math.random()*10;filmRest(e){this.time=e,this.dareT=-999,this.dareW=0}parryT=-1;dareT=-999;dareW=0;hits=0;hitClip=`hit`;rHand=new z;bDir=new z;lastLanded=1;off=new Set;mChest=new V;invChest=new V;swivel=[0,0];out=0;qChest=new G;ball=[new z,new z];ankle=[new z,new z];slip=[];maxDrop=0;onStep;plate;mc2;foe=null;constructor(e){this.m=e,this.mc2=Ua.on&&Qa()?new Ws(e):null;let t=Vm.shoulder;for(let n of e.pauldron)n.updateWorldMatrix(!0,!0),nv.setFromObject(n),n.getWorldPosition(wv),nv.isEmpty()||(t=Math.max(t,nv.max.z-wv.z,wv.z-nv.min.z,nv.max.y-wv.y,wv.y-nv.min.y));this.plate=Math.min(t,.27);for(let e=0;e<2;e++)this.feet.push({x:0,z:0,yaw:0,planted:!0,fx:0,fz:0,fyaw:0,t:0,dur:.25,pitch:0,liftPitch:0,h:.08,sx:0,sz:0,drift:0,by:0,ox:0,oz:0,oyaw:0,oby:0,opitch:0})}defT=9;defDir=``;deflect(e){this.defT=0,this.defDir=e}settle(){this.fadeT=this.fadeDur,this.raised=!0}raised=!1;floor=-9;prone=!1;gait=0;gaitA=Fe(l);gaitB=Fe(l);stand(e,t,n,r){Wt(Op.mc_idle,this.time/Dp%1,r);let i=F(Math.min(1,Math.max(0,(t-.25)/.9)));if(i<=0)return;let a=Math.cos(e.yaw),o=Math.sin(e.yaw),s=(e.vx*a-e.vz*o)/t,c=(-e.vx*o-e.vz*a)/t,l=Math.abs(c),u=Math.abs(s);Wt(c>=0?Op.mc_walkF:Op.mc_walkB,this.gait,this.gaitA),u>.01&&(Wt(s>=0?Op.mc_walkR:Op.mc_walkL,this.gait,this.gaitB),ie(this.gaitA,this.gaitA,this.gaitB,u/(l+u))),ie(r,r,this.gaitA,i),n>0&&(Wt(Op.mc_run,this.gait,this.gaitB),ie(r,r,this.gaitB,n))}sTurn=0;sPts=null;sKey=``;shieldUp(e,t){let n=this.m,r=n.shield,i=n.fore[0],a=``;if(r.traverse(e=>{e.isMesh&&(a+=e.geometry.uuid)}),a!==this.sKey&&(this.sKey=a,this.sPts=null),!this.sPts){let e=[],t=new V;r.updateWorldMatrix(!0,!0),t.copy(r.matrixWorld).invert(),r.traverse(n=>{let r=n.geometry?.attributes?.position;if(!n.isMesh||!r)return;let i=vv.multiplyMatrices(t,n.matrixWorld),a=Math.max(1,Math.floor(r.count/300));for(let t=0;t<r.count;t+=a)e.push(new z(r.getX(t),r.getY(t),r.getZ(t)).applyMatrix4(i))}),this.sPts=e}let o=this.sPts;if(!o.length)return;let s=cv.set(0,-1,0).applyQuaternion(i.quaternion).normalize(),c=lv.copy(i.position).addScaledVector(s,uv.copy(r.position).sub(i.position).dot(s));n.hips.updateMatrix(),n.chest.updateMatrix();let l=fv.copy(n.hips.position),u=pv.set(0,.25,0).applyMatrix4(n.chest.matrix).applyMatrix4(n.hips.matrix),d=mv.copy(u).sub(l),f=d.lengthSq()||1e-9,p=e=>{gv.setFromAxisAngle(s,e);let t=_v.copy(gv).multiply(r.quaternion),n=uv.copy(r.position).sub(c).applyQuaternion(gv).add(c),i=9,a=0;for(let e of o){let a=n.y+dv.copy(e).multiply(r.scale).applyQuaternion(t).y;a<i&&(i=a)}let u=Math.max(0,rv-i);for(let e of o){let i=dv.copy(e).multiply(r.scale).applyQuaternion(t).add(n);i.y+=u;let o=Math.max(0,Math.min(1,hv.copy(i).sub(l).dot(d)/f)),s=av-i.distanceTo(hv.copy(l).addScaledVector(d,o));s>a&&(a=s)}return[i,a]},m=0;if(e){let[e,t]=p(0);if(e<rv||t>iv){let n=-9,r=0,i=t<=iv,a=e;for(let e=1;e<=sv;e++)for(let t of[1,-1]){let o=t*e*(Math.PI/18),[s,c]=p(o);c<=iv&&(!i||a<rv&&s>a+.02)&&(m=o,a=s,i=!0);let l=-c-.02*Math.abs(o-this.sTurn);if(!i&&l>n&&(n=l,r=o),i&&a>=rv){e=99;break}}i||(m=r)}}this.sTurn+=(m-this.sTurn)*(t>0?Math.min(1,t*ov):0),gv.setFromAxisAngle(s,this.sTurn),r.position.sub(c).applyQuaternion(gv).add(c),r.quaternion.premultiply(gv);let h=p(0)[0];h<rv&&(r.position.y+=rv-h);for(let e=0;e<2;e++){let e=0;for(let t of o){let n=dv.copy(t).multiply(r.scale).applyQuaternion(r.quaternion).add(r.position),i=Math.max(0,Math.min(1,hv.copy(n).sub(l).dot(d)/f)),a=hv.copy(l).addScaledVector(d,i),o=av-n.distanceTo(a);o>e&&(e=o,uv.copy(n).sub(a))}if(e<=iv)break;uv.y=0;let t=uv.length();if(t<1e-4)break;r.position.addScaledVector(uv,(e-iv+.005)/t)}}cmuBare(e){return!this.bare||!Pv.on?(this.cmuGone=!1,!1):(this.mc2?.now.startsWith(`cmu`)&&(this.cmuGone=!0),e.state===`down`&&(e.cmu??-1)>=0||this.cmuGone)}cmuGone=!1;fistRec(e){return!this.bare||!Pv.on||!this.mc2?!1:e.state===`attack`&&!!Po[e.clip]||this.mc2.w>0&&Object.values(Po).includes(this.mc2.now)}get mocap(){return Pv.on&&!this.bare&&(this.m.hold?.book??this.m.hold?.grip??`shield`)===`shield`}get deathRec(){return $v.on?Pv.on&&(this.m.hold?.book??this.m.hold?.grip??`shield`)===`shield`:this.mocap}deadT=0;lieDead=!1;wasState=``;wardG=null;landed=!1;landX=0;landZ=0;deadAt(e){return $v.on?Math.max(e.st,this.deadT):e.st}get lyingDead(){return this.lieDead}pull=new z;get guardPull(){return this.pull}short=new z;lean=new z;sink=0;sinkOn=!1;raisedSwordGuard=null;pullHand=1;meetA=new z;meetB=new z;meetW=0;meetHand=-1;meetStrike=!1;stepDt=1/60;meet(e,t,n,r=-1,i=!1,a=Xm){this.meetA.copy(e),this.meetB.copy(t),this.meetW=n,this.meetHand=r,this.meetStrike=i,this.meetGive=a}meetGive=Xm;meetStand=Np;paused=!1;freshIn=!1;meetPart=null;acrossOn=!1;acrossDir=new z;acrossW=0;meetAcross(e){this.acrossOn=!!e,e&&this.acrossDir.copy(e)}strikeW=0;strikeDir=new z;strikeFace=0;strikeD=0;strikeB=0;kic={arm:new G,wrist:new G,armA:0,wristA:0,ax:new z};kicK=-1;goSt={t:new z,q:new G,way:new z};haK={k:0};taK={k:0};gsM={on:!1,spot:new z,a:new z,b:new z,y:0,want:0,k:0,seg:!1,close:!1,held:!1,fine:new z,gap:-1,t:0,aim:``,pk:0,pP:new z,pD:new z,y0:0};kicHold=!1;kicHand=-1;holdTh=0;foeChest=new z(0,-99,0);pivotTh=0;pivotWas=!1;coneOn=!1;coneHas=!1;coneSide=new z;conePrev=new z;pivotOnGuard(e,t,n,r){let i=r>=1;if(this.foeChest.y<-50){this.pivotTh=0;return}if(r<0){let r=this.pivotTh;if(n>0&&(r=Math.sign(r)*Math.max(0,Math.abs(r)-$.pivotRate*n),this.pivotTh=r),Math.abs(r)<1e-4)return;let i=Gg.copy(this.strikeT);e.root.worldToLocal(i),Xg.setFromAxisAngle(t,r),Z.sub(i).applyQuaternion(Xg).add(i),this.bDir.applyQuaternion(Xg).normalize();return}let a=Gg.copy(this.strikeT);e.root.worldToLocal(a);let o=Kg.copy(this.foeChest);e.root.worldToLocal(o);let s=e.hold?.hi??.87,c=$.pivotR+$.pivotPad,l=qg.copy(Z).sub(a),u=e=>{Xg.setFromAxisAngle(t,e),Jg.copy(l).applyQuaternion(Xg).add(a),Yg.copy(this.bDir).applyQuaternion(Xg);let n=0,r=Math.max(.14,-l.dot(this.bDir));for(let e=0;e<=10;e++){let t=r+(s-r)*e/10,i=Jg.x+Yg.x*t-o.x,a=Jg.z+Yg.z*t-o.z,l=Jg.y+Yg.y*t-o.y;Math.abs(l)>.4||(n=Math.max(n,c-Math.hypot(i,a)))}return n},d=0;if(n<=0&&this.pivotWas)d=this.pivotTh;else if(u(0)>0){let e=u(0);for(let t=1;t<=18&&e>0;t++)for(let n of[1,-1]){let r=n*t*$.pivotMost/18,i=u(r);(i<e-1e-4||i<=0&&e>0)&&(e=i,d=r)}}if(!i)d*=r;else if(n>0&&this.pivotWas){let e=$.pivotRate*n;d=this.pivotTh+Math.max(-e,Math.min(e,d-this.pivotTh)),this.pivotTh=d}n>0&&(this.pivotTh=d,this.pivotWas=!0),!(Math.abs(d)<1e-4)&&(Xg.setFromAxisAngle(t,d),Z.copy(l).applyQuaternion(Xg).add(a),this.bDir.applyQuaternion(Xg).normalize())}holdClear(e,t){let n=this.m,r=this.kicHand;if(r<0)return!1;n.root.updateMatrixWorld(!0),e.root.updateMatrixWorld(!0);let i=n.hold?.hi??.87,a=e.hold?.hi??.87,o=s_;for(let e=0;e<=24;e++)n.sword.localToWorld(o[e].set(0,.14+(i-.14)*e/24,0));let s=1e9,c=-1;for(let t=0;t<=16;t++){e.sword.localToWorld(dh.set(0,a*t/16,0));for(let e=0;e<=24;e++){let t=o[e].distanceTo(dh);t<s&&(s=t,c=e)}}if(s>$.onGuard||c<=0)return this.holdTh=0,this.kicHold&&(M_(n,r,this.kic,0),n.root.updateMatrixWorld(!0)),!1;n.upper[r].getWorldPosition(a_);let l=t_.copy(o[c]).sub(a_);if(l.lengthSq()<1e-6)return!0;l.normalize(),e.sword.localToWorld(r_.set(0,0,0)),e.sword.localToWorld(n_.set(0,a,0));let u=n_.sub(r_).normalize(),d=S_(n,r,Dh(n)),f=Dh(e),p=$.pad,m=r_.copy(o[24]).sub(o[0]).normalize(),h=Math.acos(Math.min(1,Math.abs(m.dot(u)))),g=Math.min(h,$.holdX),_=n=>{o_.setFromAxisAngle(l,n);let r=0,i=0;for(let e=0;e<=24;e++)c_[e].copy(o[e]).sub(a_).applyQuaternion(o_).add(a_),r=Math.max(r,x_(d,c_[e],p,!0));for(let t=c;t<=24;t++)i=Math.max(i,Ah(e,c_[t],0,-1,ph,f));let a=Math.acos(Math.min(1,Math.abs(i_.copy(c_[24]).sub(c_[0]).normalize().dot(u))));return 20*r+20*Math.max(0,i-t)+(a<g-.001?5*(g-a):0)+.02*Math.abs(n)+.05*Math.abs(n-this.holdTh)},v=0,y=_(0);for(let e=1;e<=30;e++)for(let t of[1,-1]){let n=t*e*$.holdMost/30,r=_(n);r<y-1e-6&&(y=r,v=n)}return this.holdTh=v,Math.abs(v)>=1e-4&&(gh.setFromAxisAngle(l,v),Hg(n,r,gh),n.root.updateMatrixWorld(!0),n.chest.getWorldQuaternion(l_),this.kic.arm.copy(l_).invert().multiply(gh).multiply(l_)),!0}offRival(e,t){let n=this.m,r=this.kicK>=0?this.kicK:this.kicHand;if(r<0)return;n.root.updateMatrixWorld(!0),e.root.updateMatrixWorld(!0);let i=Dh(e),a=n.hold?.hi??.87,o=e=>{for(let t=0;t<=24;t++)n.sword.localToWorld(e[t].set(0,.14+(a-.14)*t/24,0));return e},s=t=>{let n=0;for(let r of t)n=Math.max(n,Ah(e,r,0,-1,ph,i));return n},c=o(s_),l=s(c);if(l<=t+1e-4)return;let u=0,d=1e9,f=-1;for(let t=0;t<=12;t++){e.sword.localToWorld(dh.set(0,.14+((e.hold?.hi??.87)-.14)*t/12,0));for(let e=0;e<=24;e++){let t=c[e].distanceTo(dh);t<d&&(d=t,f=e)}}if(d<$.onGuard&&f>0){n.upper[r].getWorldPosition(Lg);let e=mh.copy(c[f]).sub(Lg).normalize(),i=0,a=l;for(let n of[.05,.1,.16,.23,.31,.4,.5,.62,.75,.9]){if(n>$.rivMost)break;for(let t of[1,-1]){gh.setFromAxisAngle(e,t*n);for(let e=0;e<=24;e++)c_[e].copy(c[e]).sub(Lg).applyQuaternion(gh).add(Lg);let r=s(c_);r<a-1e-4&&(a=r,i=t*n)}if(a<=t+1e-4)break}if(i&&Hg(n,r,gh.setFromAxisAngle(e,i)),a<=t+1e-4)return;u=Math.abs(i)}let p=u;for(let o=0;o<8;o++){let o=0,s=0;for(let t=0;t<=16;t++){fh.set(0,.14+(a-.14)*t/16,0),n.sword.localToWorld(fh);let r=Ah(e,fh,0,-1,ph,i);r>o&&(o=r,hh.copy(ph),s=t)}if(o<=t+1e-4||p>=$.rivMost-1e-4)break;fh.set(0,.14+(a-.14)*s/16,0),n.sword.localToWorld(fh),n.upper[r].getWorldPosition(dh),mh.copy(fh).sub(dh);let c=mh.length();if(c<.001||(hh.addScaledVector(mh,-hh.dot(mh)/(c*c)),hh.lengthSq()<1e-8))break;let l=Math.min($.rivMost-p,Math.atan2(o-t+.002,c));gh.setFromAxisAngle(ph.crossVectors(mh,hh).normalize(),l),Hg(n,r,gh),p+=l}}accSnap=null;accIn=[0,0];accOut=[0,0];strikeT=new z;strikeMode=0;get strikeComing(){return this.strikeMode===1}strikeFar=1;strikeNear=.5;strikeG=new z;strikeSq=1;strikeMeet=-1;sweepFrom=new z;strikeOn(e,t,n,r=1,i=.5,a=1,o=-1){this.strikeMode=e,this.strikeMeet=o,e&&(this.strikeT.copy(t),this.strikeG.copy(n),this.strikeFar=r,this.strikeNear=i,this.strikeSq=a)}pull0=new z;carryD=new z;sWant=new z;sPull=new z;sOn=!1;nudge=new z;nudgeHand=1;aimT=new z;aimR=0;aimStab=!1;aimOn=!1;aimW=0;aimAt(e,t=0,n=!1){e?(this.aimT.copy(e),this.aimR=t,this.aimStab=n,this.aimOn=!0):this.aimOn=!1}meetShield(e){e?(this.sWant.copy(e),this.sOn=!0):this.sOn=!1}kickAt(e,t,n=!1,r,i){let a=this.kFront!==void 0&&this.kOn;this.kFront=r,this.kSurface=i,!(r!==void 0&&r>bn.hold&&a)&&(e&&t?(this.kT.copy(e),this.kN.copy(t),this.kOn=!0,this.kBoard=n):this.kOn=!1)}kFront;kSurface;kT=new z;kN=new z;kOn=!1;kBoard=!1;kBall=new z;kQ=new G;kSlide=0;kThrust=0;kickPlan(e,t,n,r){let i=this.m,a=e.clip===`gkick`,o=this.kFront,s=o===void 0?F(By((t.kick[2]-Me)/(A-Me))):F(By(1+o/bn.extend))*(1-F(By((o-bn.hold)/bn.retract)));if(o===void 0?Xp.set(t.kick[0],t.kick[1],-t.kick[2]):Xp.set(.12,.58,-.32),om.setFromAxisAngle($p.set(1,0,0),Yp),this.kOn){let t=this.kT.x-e.x,i=this.kT.z-e.z;Zp.set(t*n-i*r,this.kT.y,t*r+i*n),Qp.set(this.kN.x*n-this.kN.z*r,this.kN.y,this.kN.x*r+this.kN.z*n).normalize()}else o===void 0?Zp.set(t.kick[0],t.kick[1],-t.kick[2]-.15):Zp.set(.12,1.02,-.9),Qp.set(0,0,1);em.set(0,1,0).addScaledVector(Qp,-Qp.y),em.lengthSq()<1e-4&&em.set(0,0,-1),em.normalize().negate(),$p.crossVectors(Qp,em).normalize(),em.crossVectors($p,Qp),lm.makeBasis($p,Qp,em),cm.setFromRotationMatrix(lm);let c=o!==void 0&&this.kBoard;o!==void 0&&cm.multiply(sm.setFromAxisAngle(hm.set(1,0,0),c?.13:.24)),tm.copy(Zp).addScaledVector(Qp,c?.022:Wp),nm.copy(Up).applyQuaternion(cm).add(tm),Z.set(W.hipX,-W.hipDrop,0).applyMatrix4(i.hips.matrix),rm.copy(nm).sub(Z),im.set(rm.x,0,rm.z);let l=0,u=0;if(im.lengthSq()>1e-6){im.normalize();let e=o===void 0?Bp*Gp:Bp,t=this.kOn?a?Zv.on?Qy[1]:Jp:qp:0;if(o!==void 0){let t=Math.sqrt(Math.max(0,e*e-rm.y*rm.y));l=Math.max(-.26,Math.min(.23,rm.dot(im)-t)),u=Math.min(qp,Math.max(0,rm.dot(im)-t-l))}else l=Math.min(a&&Zv.on?Qy[0]:Kp,_m(rm,im,e)),rm.addScaledVector(im,-l),u=Math.min(t,_m(rm,im,e))}let d=a&&Zv.on?F(Math.max(0,Math.min(1,e.u)))*(1-F(Math.max(0,Math.min(1,(e.u-$y[0])/$y[1])))):s;if(this.kThrust=l*d,this.kSlide=u*d,l!==0&&(i.hips.position.addScaledVector(im,l*d),i.hips.updateMatrix()),u>0&&(tm.addScaledVector(im,-u*d),i.root.position.x+=(im.x*n+im.z*r)*u*d,i.root.position.z+=(-im.x*r+im.z*n)*u*d),am.copy(Vp).applyQuaternion(om).add(Xp),am.lerp(tm,s),this.kQ.slerpQuaternions(om,cm,s),this.kBall.copy(Vp).applyQuaternion(this.kQ).negate().add(am),this.kOn&&this.kSurface&&o!==void 0&&s>.65){gm.copy(this.kN).negate();let e=0;for(let t of fm){hm.copy(t).applyQuaternion(this.kQ).add(this.kBall),nm.set(i.root.position.x+hm.x*n+hm.z*r,hm.y,i.root.position.z-hm.x*r+hm.z*n),pm.set(nm.addScaledVector(this.kN,.25),gm);let a=pm.intersectObject(this.kSurface,!0).find(({object:e,distance:t})=>e.visible&&t<.3);a&&(e=Math.max(e,.254-a.distance))}this.kBall.addScaledVector(Qp,e)}if(this.kOn&&(o===void 0?this.kBoard&&s>0:s>.7)){gm.copy(Zp),u>0&&gm.addScaledVector(im,-u*s);let e=9;for(let t of dm)e=Math.min(e,hm.copy(t).applyQuaternion(this.kQ).add(this.kBall).sub(gm).dot(Qp));e<mm&&this.kBall.addScaledVector(Qp,mm-e)}return!0}carried=!1;carry(e){if(!e){this.carried=!1;return}this.carried||=(this.pull0.copy(this.pull),!0),this.carryD.copy(e)}pullLen(){return this.pull.length()}fixL=new z;fixD=new z(0,1,0);fixW=0;fixOn=!1;bindFix(e,t){if(!e||!t){this.fixOn=!1;return}let n=Y_.copy(this.m.root.quaternion).invert();this.fixL.copy(e).sub(this.m.root.position).applyQuaternion(n),this.fixD.copy(t).applyQuaternion(n).normalize(),this.fixOn=!0}fixing(){return this.fixW}hitDir=``;struck(e,t=1,n=null){this.hitDir=e,this.hitK=t,this.shiver=t,this.key=``,this.reactIn=n}reactIn=null;react=null;joltT=9;joltK=0;beat(e,t=1){this.beatT=0,this.beatS=e===`right`?1:e===`left`?-1:0,this.beatHigh=e===`high`,this.beatK=Math.min(z_.most,1+z_.more*Math.max(0,t-1))}beatK=1;opened(e,t){this.openT=0,this.openSecs=Math.max(.2,t),this.openS=e===`left`?1:e===`right`||this.hits%2?-1:1}openT=9;openSecs=.5;openS=1;opening(e){let t=this.openT,n=this.openSecs*B_.hold,r=t<B_.in?F(t/B_.in):t<n?1:1-F((t-n)/(this.openSecs-n)),i=this.openS;e.rh[0]+=i*B_.wide*r,e.rh[1]+=B_.up*r,e.rh[2]-=B_.back*r,e.blade[1]+=B_.blade*r,e.chest[0]+=i*B_.turn*r,e.head[0]+=i*B_.head*r,e.hip[2]-=B_.weight*r}beatT=9;beatS=0;beatHigh=!1;beaten(e){let t=this.beatT,n=t<R_.in?F(t/R_.in):t<R_.hold?1:1-F((t-R_.hold)/(R_.secs-R_.hold)),r=this.beatS;n*=this.beatK,e.rh[2]-=R_.back*n,e.rh[1]+=(this.beatHigh?-R_.up:R_.up)*n,e.rh[0]-=r*R_.across*n,e.blade[1]+=R_.blade*n,e.chest[0]-=r*R_.turn*n,e.hip[2]-=R_.weight*n}jolt(e){this.joltT=0,this.joltK=e,this.ward.v[0]+=e*30,this.shiver=.5*e}shieldShake(e,t,n,r=``){if(!(Hv.k>0)||this.off.has(`shield`))return;let i=Math.hypot(t,n)||1;this.shk.t=0,this.shk.k=e*Hv.k,this.shk.x=t/i,this.shk.z=n/i,this.shk.side=r===`left`?1:r===`right`?-1:0,this.shk.up=r===`high`?-1:r===`thrust`?0:.5,this.shk.secs=Hv.secs+Hv.more*Math.max(0,Math.min(1,e-1))}shk={t:9,k:0,x:0,z:1,secs:0,side:0,up:.5};shakeShield(e){let t=this.shk,n=Hv,r=this.m;if(e>0&&t.t<9&&(t.t+=e),this.shook[0]=this.shook[1]=0,t.t>=t.secs||this.off.has(`shield`)||!r.shield.visible)return;let i=t.t,a=Math.exp(-i/n.tau)*Math.min(1,(t.secs-i)/.08),o=Math.atan(n.w*n.tau)/n.w,s=a*(1-Math.cos(n.w*i))/2/Math.exp(-Math.PI/n.w/n.tau),c=n.push*t.k*s,l=n.lean*t.k*s,u=n.tilt*t.k*a*Math.sin(n.w*i)/(Math.exp(-o/n.tau)*Math.sin(n.w*o)),d=n.roll*t.k*a*Math.sin(n.w*i-.9),f=n.buzz*t.k*Math.exp(-i/n.buzzTau)*Math.sin(2*Math.PI*n.buzzHz*i);Jv.copy(r.root.quaternion).invert();let p=Wv.set(t.x,0,t.z).applyQuaternion(Jv);p.y=0,p.normalize();let m=r.upper[0],h=r.fore[0],g=r.hand[0],_=r.shield;Gv.copy(_.position),Yv.copy(_.quaternion);let v=Gv.x,y=Gv.y,b=Gv.z,x=Yv.clone();if(Kv.copy(h.position),qv.copy(g.position),c>1e-4&&(Gv.crossVectors(Sm.set(0,1,0),p).multiplyScalar(t.side*n.across).add(p).addScaledVector(Sm,t.up*n.rise).normalize(),jm.copy(Kv).addScaledVector(Gv,c*.75),Mm.copy(qv).addScaledVector(Gv,c),Jv.setFromUnitVectors(Z.copy(Kv).sub(m.position).normalize(),vm.copy(jm).sub(m.position).normalize()),m.quaternion.premultiply(Jv),Yv.setFromUnitVectors(Z.copy(qv).sub(Kv).normalize(),vm.copy(Mm).sub(jm).normalize()),h.position.copy(jm),h.quaternion.premultiply(Yv),g.position.copy(Mm),g.quaternion.premultiply(Yv),_.position.sub(Kv).applyQuaternion(Yv).add(jm),_.quaternion.premultiply(Yv)),Jv.setFromAxisAngle(Z.crossVectors(Sm.set(0,1,0),p).normalize(),u),Yv.setFromAxisAngle(p,d*(t.side||1)),_.quaternion.premultiply(Yv.multiply(Jv)),Math.abs(f)>1e-4&&_.quaternion.multiply(Jv.setFromAxisAngle(Gv.set(.35,0,1).normalize(),f)),l>1e-4){Jv.setFromAxisAngle(Z.crossVectors(Sm.set(0,1,0),p).normalize(),l);let e=Kv.set(0,W.waist,0).applyQuaternion(r.hips.quaternion).add(r.hips.position),t=[r.upper[0],r.upper[1],r.fore[0],r.fore[1],r.hand[0],r.hand[1],_,...this.off.has(`pauldrons`)?[]:r.pauldron];for(let n of t)n.position.sub(e).applyQuaternion(Jv).add(e),n.quaternion.premultiply(Jv);Yv.copy(r.hips.quaternion).invert().multiply(Jv).multiply(r.hips.quaternion),r.chest.quaternion.premultiply(Yv),r.chest.updateMatrix()}this.shook[0]=Math.hypot(_.position.x-v,_.position.y-y,_.position.z-b),this.shook[1]=_.quaternion.angleTo(x)}shook=[0,0];hitK=1;trunk=mb(3);skull=mb(3);shove=mb(2);ward=mb(1);recoil=mb(3);lagC=mb(3);lagB=mb(3);lagO=mb(3);lagOn=!1;held=!1;armKeep=0;armPlan=!1;easeT=9;shiver=0;stilled=!1;flourT=9;flourS=0;flourK=0;limpOn=!1;limb=[new z,new z];limbV=[new z,new z];lastX=0;lastZ=0;repelled(e,t){let n=t===`left`?-1:t===`right`?1:this.hits%2?-1:1;this.recoil.v[0]+=n*e*15,this.recoil.v[1]+=e*13,this.recoil.v[2]+=e*12}flourish(e,t){this.flourT=0,this.flourS=e===`left`?-1:+(e===`right`),this.flourK=t}thrown(e,t){let n=gb[e]??gb[``],r=_b[e]??_b[``],i=e?1:this.hits%2?-1:1;for(let e=0;e<3;e++){let r=n[e]*t*(e===1?1:i);this.trunk.v[e]+=r*21,this.skull.v[e]+=r*12}let a=this.m.hold?.grip,o=!this.bare&&(a===`two`||a===`pole`),s=ye.on&&!o?Ft.shove:1;this.shove.v[0]+=r[0]*t*s,this.shove.v[1]+=r[1]*t*s}phys(e,t,n){let r=this.time,i=e.state,a=this.bare?`shield`:this.m.hold?.grip??`shield`,o=a===`shield`||a===`pair`,s=(a===`two`||a===`pole`)&&!this.bare;if(s||!this.lagOn||i===`block`||i===`bind`||i===`down`||i===`kneel`||i===`pickup`||i===`dodge`){for(let e=0;e<3;e++)this.lagC.p[e]=t.chest[e],this.lagB.p[e]=t.blade[e],this.lagO.p[e]=t.off[e],this.lagC.v[e]=this.lagB.v[e]=this.lagO.v[e]=0;this.lagOn=!0}else if(n>0){let r=i===`attack`&&e.hitU>0;if(this.held?this.easeT=0:this.easeT+=n,this.held)for(let e=0;e<3;e++)this.lagB.v[e]=this.lagC.v[e]=this.lagO.v[e]=0;else if(this.easeT<F_){let e=1-Math.exp(-n*P_);for(let n=0;n<3;n++)this.lagB.p[n]+=(t.blade[n]-this.lagB.p[n])*e,this.lagC.p[n]+=(t.chest[n]-this.lagC.p[n])*e,this.lagO.p[n]+=(t.off[n]-this.lagO.p[n])*e,this.lagB.v[n]=this.lagC.v[n]=this.lagO.v[n]=0}else hb(this.lagC,24,r?.9:.42,n,t.chest),hb(this.lagB,30,r?1:.36,n,t.blade),hb(this.lagO,30,r?1:.36,n,t.off)}for(let e=0;e<3;e++)t.chest[e]=this.lagC.p[e],t.blade[e]=this.lagB.p[e],t.off[e]=this.lagO.p[e];let c=i===`kneel`&&(this.deathRec&&e.clip!==`fall`||this.lieDead),l=i===`kneel`&&!c,u=l&&e.clip!==`fall`;if(n>0)this.shiver=0,hb(this.trunk,l||c?7.5:12.5,l||c?.24:.3,n),hb(this.skull,l||c?5.5:8.5,l||c?.2:.28,n),hb(this.shove,10,.5,n),hb(this.ward,22,.26,n),hb(this.recoil,13,.34,n);else if(this.stilled&&this.shiver>0){let e=Math.sin(performance.now()*.11)*Math.min(1.3,this.shiver);t.hip[0]+=.012*e,t.chest[0]+=.04*e,t.chest[2]+=.02*e,t.head[2]-=.04*e}let d=this.trunk.p[0],f=Math.max(-.3,this.trunk.p[1]),p=this.trunk.p[2],m=Math.hypot(d,f,p);if(m>1e-4&&i!==`down`){let e=s?.35*f:f;t.chest[0]+=d,t.chest[1]+=e,t.chest[2]+=p,t.hipRot[0]+=.3*d,t.hipRot[1]+=.3*e,t.hipRot[2]+=.35*p,t.hip[1]-=.12*m,t.hip[0]+=this.shove.p[0],t.hip[2]+=this.shove.p[1];for(let e=0;e<3;e++)t.head[e]+=this.skull.p[e]-.6*this.trunk.p[e];o&&!l&&(t.rh[0]+=.3*m,t.rh[1]+=.12*m,t.lh[0]-=.22*m,t.blade[0]+=.5*m)}let h=this.ward.p[0];Math.abs(h)>1e-4&&(i===`block`||i===`free`||i===`bind`)&&(e.shielded?(t.lh[2]-=.13*h,t.lh[1]-=.05*h,t.lh[0]+=.03*h,t.shield[1]+=.3*h,t.shield[0]+=.12*h):(t.rh[2]-=.09*h,t.rh[1]-=.03*h,t.blade[1]+=.2*h),t.chest[1]-=.12*h,t.head[1]+=.08*h,t.chest[0]+=.06*h,t.hip[2]-=.09*h,t.hip[1]-=.05*Math.max(0,h),t.hipRot[1]-=.08*h,this.joltK>.9&&h>0&&((t.homeL[1]<t.homeR[1]?t.homeL:t.homeR)[1]-=.14*h));let g=this.recoil.p[0],_=this.recoil.p[1],v=this.recoil.p[2];if(Math.abs(g)+Math.abs(_)+Math.abs(v)>1e-4&&i!==`down`&&!l&&(t.blade[0]+=.9*g,t.blade[1]+=.5*Math.abs(_),t.blade[2]-=.3*_,t.rh[0]+=.12*g,t.rh[1]+=.08*_,t.rh[2]-=.15*_,t.chest[0]+=.28*g,t.chest[1]-=.14*v,t.head[1]-=.08*v,t.head[0]-=.12*g,t.hip[2]-=.07*v,t.hip[1]-=.035*Math.abs(v),t.hipRot[2]+=.08*g,t.hip[0]+=.04*g,o&&(t.lh[0]-=.1*Math.abs(v),t.lh[1]-=.06*v)),this.flourT+=n,this.flourT<.46&&(i===`block`||i===`free`)){let n=this.flourT/.46,r=Math.sin(Math.PI*Math.min(1,n*1.25))*this.flourK,i=this.flourS||.6;t.hip[2]+=.08*r,t.hip[1]-=.05*r,t.hipRot[0]+=.14*i*r,t.chest[0]+=.3*i*r,t.head[0]-=.22*i*r,t.chest[1]+=.07*r,e.shielded&&o&&(t.lh[0]+=.1*i*r,t.lh[2]+=.07*r,t.shield[0]+=.5*i*r,t.rh[2]-=.12*r,t.rh[1]+=.1*r,t.blade[2]+=.5*r,t.blade[1]-=.2*r)}if(!l)this.limpOn=!1;else{let i=F(Math.min(1,e.st/.3)),a=Math.cos(e.yaw),o=Math.sin(e.yaw);xb.copy(this.qChest).invert();for(let r=0;r<2;r++){let s=r===0?-1:1,c=r===0?t.lh:t.rh,l=this.limb[r],u=this.limbV[r];if(bb.set(s*W.shoulderX,W.shoulderY,0).applyMatrix4(this.mChest),!this.limpOn)Cb(l,c).applyQuaternion(this.qChest).add(bb),u.set(this.shove.v[0]*2+s*.6,1.2,-this.shove.v[1]*2);else if(n>0){let t=Math.max(-.2,Math.min(.2,e.x-this.lastX)),r=Math.max(-.2,Math.min(.2,e.z-this.lastZ));l.x-=t*a-r*o,l.z-=t*o+r*a;let i=Math.max(1,Math.ceil(n*240)),c=n/i;for(let e=0;e<i;e++){u.y-=9.8*c,u.multiplyScalar(Math.exp(-2.2*c)),l.addScaledVector(u,c),yb.copy(l).sub(bb);let e=yb.length();if(e>vb||e<.22){let t=e>vb?vb:.22;yb.multiplyScalar(1/(e||1)),l.copy(bb).addScaledVector(yb,t);let n=u.dot(yb);e>vb==n>0&&u.addScaledVector(yb,-n)}yb.copy(l).applyMatrix4(this.invChest),yb.y<W.shoulderY&&yb.x*s<.21&&(yb.x=s*.21,l.copy(yb).applyMatrix4(this.mChest)),l.y<.07&&(l.y=.07,u.y<0&&(u.y*=-.15),u.x*=Math.exp(-12*c),u.z*=Math.exp(-12*c))}}yb.copy(l).sub(bb).applyQuaternion(xb),c[0]+=(yb.x-c[0])*i,c[1]+=(yb.y-c[1])*i,c[2]+=(-yb.z-c[2])*i,r===1&&(yb.normalize(),bb.set(0,-.8,0).applyQuaternion(xb),yb.add(bb).normalize(),t.blade[0]+=(yb.x-t.blade[0])*i*.85,t.blade[1]+=(yb.y-t.blade[1])*i*.85,t.blade[2]+=(-yb.z-t.blade[2])*i*.85)}if(this.limpOn=!0,u){let n=F(Math.min(1,Math.max(0,(e.st-1.15)/.5))),a=Math.sin(r*5.4);t.head[1]+=.26*i,t.chest[1]+=.1*i,t.chest[1]+=.06*n*a,t.hip[1]+=.012*n*a,t.head[1]+=.035*n*Math.sin(r*5.4-.6)}else e.st>.9&&(t.chest[1]+=.035*Math.sin(r*4.6))}this.lastX=e.x,this.lastZ=e.z}rocked(e){if(!Vv.on)return;let t=this.hits++%2?-1:1;this.ward.v[0]+=e*18,this.trunk.v[0]+=t*.08*e*21,this.trunk.v[1]-=.16*e*21,this.trunk.v[2]+=t*.06*e*21,this.skull.v[1]-=.14*e*12,this.skull.v[0]-=t*.1*e*12,this.shove.v[1]-=1.1*e}cock=new z;cocked=!1;heft(e,t){let n=this.book.guard,r=this.m.hold?.grip??`shield`,i=r===`shield`||r===`pair`,a=e.weight??1,o=+!!i,s=i?1:.35,c=Math.max(.3,Math.min(1.15,.7+.9*(a-1)))*(e.heavy?1.35:1),l=e.state===`charge`?e.u/.85:e.u;if(l<1){let e=F(Math.min(1,l/.85));t.hip[2]-=.08*c*e*(i?1:.6),t.hip[1]-=.07*c*e*s,t.hip[0]+=.03*c*e*s,t.chest[0]+=(t.chest[0]-n.chest[0])*.55*c*e*o,t.hipRot[0]+=(t.hipRot[0]-n.hipRot[0])*.4*c*e*o,t.chest[1]-=.06*c*e*o,this.cock.set(t.blade[0],t.blade[1],t.blade[2]),this.cocked=!0;return}if(l>=1&&this.given(e,t,i),l<2){let n=l-1,r=Math.sin(Math.PI*Math.min(1,n*1.1)),a=Math.max(0,1-n*2.5);if(t.hip[2]+=(.12*c*r-.08*c*Math.max(0,1-n*3))*(i?1:.5),t.hip[1]-=(.07*c*a+.05*c*r)*s,t.hip[0]+=.03*c*a*s,t.hipRot[1]+=.12*c*r*o,t.chest[1]+=.12*c*r*o,t.homeL[1]+=.16*c*F(Math.min(1,n*2.5)),this.cocked&&e.hitU===0&&n<.4){let e=Math.min(.75,.7*c)*(1-n/.4)**2;for(let n=0;n<3;n++)t.blade[n]+=(this.cock.getComponent(n)-t.blade[n])*e*o}return}let u=Math.min(1,l-2),d=1-F(u);if(Xe.on){let r=Math.sign(t.chest[0]-n.chest[0])||1,o=e.hitU===0,s=u<.45?Math.sin(Math.PI*u/.45):0,l=o?u<.2?u/.2:u<.5?1:1-F((u-.5)/.5):0,d=(G_.past*(o?1:G_.landed)*s+G_.miss*l)*Math.min(1.4,c/.7),f=i&&o?1-Math.min(1,Math.max(.15,Math.min(.85,(a-.8)*1.4))*(e.heavy?1.2:1)*l*1.6):1,p=i?1:W_;t.chest[0]+=r*d*p*f,t.hipRot[0]+=r*d*G_.hips*p*f}let f=u<.15?u/.15:u<.5?1:1-F((u-.5)/.5),p=u>.45?Math.sin(Math.PI*Math.min(1,(u-.45)/.55)):0;if(t.homeL[1]+=.16*c*d,t.hip[2]+=.1*c*d*d,t.hipRot[1]+=.1*c*d*d*o,t.hip[1]-=.05*c*p,t.chest[1]-=.05*c*p*o,e.hitU===0){let r=Math.max(.15,Math.min(.85,(a-.8)*1.4))*(e.heavy?1.2:1);if(i&&(t.blade[1]+=(-.92-t.blade[1])*Math.min(1,r*f),t.rh[1]-=.1*r*f,t.rh[2]+=.06*r*f),t.chest[0]+=(t.chest[0]-n.chest[0])*.25*c*f*o,t.hip[2]+=.06*c*f,t.hipRot[1]+=.08*c*f*o,t.hipRot[2]+=.05*c*f*o,i)for(let e=0;e<3;e++)t.rh[e]+=(t.rh[e]-n.rh[e])*.12*c*f;if(Xv.on){let e=t.homeL[1]<t.homeR[1]?t.homeL:t.homeR;e[1]+=.34*Math.min(1,c)*f}}}aimBlade(e){X.copy(this.aimT),this.m.root.worldToLocal(X),X.sub(e);let t=X.length();if(t<1e-4)return;X.divideScalar(t),Fp.copy(this.bDir).addScaledVector(X,-this.bDir.dot(X)),Fp.lengthSq()<1e-6&&Fp.set(0,1,0).addScaledVector(X,-X.y),Fp.normalize();let n=this.aimStab?0:Math.asin(Math.min(1,this.aimR/t));Pp.copy(X).multiplyScalar(Math.cos(n)).addScaledVector(Fp,Math.sin(n)),this.bDir.lerp(Pp,F(this.aimW)).normalize()}giveT=9;giveM=0;give(e){Xe.on&&Vv.on&&(this.giveT=0,this.giveM=e)}given(e,t,n){let r=this.giveT;if(!Xe.on||r>.12)return;let i=this.giveM*(r<.03?r/.03:1-F((r-.03)/.09));n?(t.rh[2]-=i,t.rh[1]+=.3*i,t.blade[1]+=2.4*i,t.chest[1]-=.8*i):(t.hip[2]-=.6*i,t.hipRot[1]-=.5*i)}hipY=NaN;hipV=0;weigh(e,t,n){if(this.override){this.hipY=NaN;return}if(pb.has(e.state)&&!this.cine&&(e.state!==`attack`||e.clip!==`gkick`)&&e.clip!==`buckle`){let e=(e,t)=>t*Math.tanh(e/t);t.hip[1]<fb.stand&&(t.hip[1]=fb.stand-e(fb.stand-t.hip[1],fb.low));let n=this.m.hold?.grip,r=!this.bare&&(n===`two`||n===`pole`),i=r?0:t.hipRot[1]+t.chest[1],a=r?0:t.hipRot[2]+t.chest[2];if(Math.abs(i)>1e-4){let n=e(i,i>0?fb.fwd:fb.back)/i;t.hipRot[1]*=n,t.chest[1]*=n}if(Math.abs(a)>1e-4){let n=e(a,fb.side)/a;t.hipRot[2]*=n,t.chest[2]*=n}}if(Number.isNaN(this.hipY))this.hipY=t.hip[1];else if(n>0){let r=e.state===`down`||e.state===`kneel`||e.clip===`buckle`,i=e.clip===`buckle`?Math.min(fb.fall,(this.hipV>0?this.hipV:fb.v0)+fb.g*n):r?fb.fall:fb.sink,a=this.hipY;this.hipY=Math.max(this.hipY-i*n,Math.min(this.hipY+fb.rise*n,t.hip[1])),this.hipV=e.clip===`buckle`&&this.hipY<a-1e-6?(a-this.hipY)/n:0}t.hip[1]=this.hipY}bounceT=9;bounceK=0;bounce(e){this.bounceT=0,this.bounceK=e,Vv.on&&(this.recoil.v[1]+=e*7,this.recoil.v[2]+=e*6)}missT=9;missK=0;miss(e){this.missT=0,this.missK=e}parry(){this.parryT=0}dare(e=0){this.dareT=-e}get book(){return this.bare?Se.shield:Se[this.m.hold?.book??this.m.hold?.grip??`shield`]}bare=!1;detach(e){this.off.add(e)}attachAll(){this.off.clear()}reset(e){this.key=``,this.mc2&&(this.mc2.w=0),this.bare=!e.armed,this.swivel[0]=this.swivel[1]=0,this.out=0,this.fadeT=1,this.drop=0,this.sway=0,this.hipY=NaN,this.hipV=0,this.fixW=0,this.fixOn=!1,this.lagOn=this.limpOn=!1,this.shiver=0,this.flourT=9,Rv.on=!1,this.prone=!1;for(let e of[this.trunk,this.skull,this.shove,this.ward,this.recoil])e.p.fill(0),e.v.fill(0);this.pick(e,this.target),E(this.pose,this.target),E(this.from,this.target),this.key=e.state+`:`+e.clip;for(let t=0;t<2;t++){let n=this.feet[t],r=t===0?this.pose.homeL:this.pose.homeR,i=Math.cos(e.yaw),a=Math.sin(e.yaw),o=r[0],s=-(r[1]+zp);n.x=e.x+o*i+s*a,n.z=e.z-o*a+s*i,n.yaw=e.yaw-r[2],n.planted=!0,n.pitch=0,n.sx=n.x,n.sz=n.z,n.drift=0,n.by=0}this.acc=0,this.rx=e.x,this.rz=e.z,this.ryaw=e.yaw,this.tabF=this.tabB=0,this.rimA[0]=this.rimA[1]=0,E(this.work,this.pose),this.tick(e,this.work,e.x,e.z,e.yaw,0,!0),this.keep(),this.slip.length=0,this.maxDrop=0}clear(e,t,n,r=!1){let i=jv(e,this.invChest,this.qChest,Vm.chest,t,n)+jv(e,this.inv,this.m.hips.quaternion,Vm.hips,t,n);wv.set(0,Vm.head[1],0).applyMatrix4(this.mChest);let a=wv.distanceTo(e),o=Vm.head[0]+t+(r?.04:0);if(a<o&&(n.addScaledVector(wv.subVectors(e,wv).normalize(),o-a),i+=o-a),r)for(let r=0;r<4;r++){let a=(r<2?this.m.thigh:this.m.shin)[r%2].position,o=(r<2?this.m.shin:this.m.foot)[r%2].position;Em.subVectors(o,a);let s=Math.max(0,Math.min(1,wv.subVectors(e,a).dot(Em)/Em.lengthSq()));wv.copy(a).addScaledVector(Em,s);let c=wv.distanceTo(e),l=Vm.thigh+t;c<l&&c>1e-4&&(n.addScaledVector(wv.subVectors(e,wv).normalize(),l-c),i+=l-c)}if(r)for(let r of[-1,1]){wv.set(r*(W.shoulderX+.04),W.shoulderY+.04,0).applyMatrix4(this.mChest);let a=wv.distanceTo(e),o=(this.off.has(`pauldrons`)?Vm.shoulder:this.plate)+t;a<o&&(n.addScaledVector(wv.subVectors(e,wv).normalize(),o-a),i+=o-a)}return i}inBody(e,t,n){let r=0;for(let n of[.5,.75,1])r+=this.clear(Em.lerpVectors(e,t,n),Um,kv);for(let e of[.25,.5,.75])r+=this.clear(Em.lerpVectors(t,n,e),Um,kv);return r}raisedSwordArm(e,t,n,r,i){n.set(1,0,-.3).applyQuaternion(this.qChest),db.set(.45,0,-1).normalize().applyQuaternion(this.qChest);let a=F(this.acrossW),o=o=>{Q.copy(t).addScaledVector(db,o).applyMatrix4(this.invChest),Q.x+=a*Math.min(0,.14-Q.x),Q.x+=.06*(1-a),Q.applyMatrix4(this.mChest).sub(e).clampLength(0,.45).add(e),Bm(e,Q,W.upper,W.fore,n,r,i)};if(o(0),this.inBody(e,r,i)+this.clear(i,cb,kv)<1e-4)return;let s=0,c=.34;for(let t=0;t<7;t++){let t=(s+c)/2;o(t),this.inBody(e,r,i)+this.clear(i,cb,kv)<1e-4?c=t:s=t}o(c)}least(e,t,n){Bm(e,t,W.upper,W.fore,n,Ev,Dv);let r=this.inBody(e,Ev,Dv);if(Ov.copy(t).sub(e).normalize(),r>0){for(let i of Cv)if(Bm(e,t,W.upper,W.fore,Tv.copy(n).applyAxisAngle(Ov,i),Ev,Dv),r=Math.min(r,this.inBody(e,Ev,Dv)),r===0)break}return r}wristOf(e,t){xv.copy(t).sub(e).normalize(),xv.addScaledVector(this.bDir,-xv.dot(this.bDir)),xv.lengthSq()<1e-6&&(xv.set(1,0,0).applyQuaternion(this.qChest),xv.addScaledVector(this.bDir,-xv.dot(this.bDir))),xv.normalize()}arm(e,t,n,r,i,a,o){Bm(t,n,W.upper,W.fore,r,a,o);let s=0,c=this.inBody(t,a,o);if(Ov.copy(n).sub(t).normalize(),c>0)for(let e of Cv){Bm(t,n,W.upper,W.fore,Tv.copy(r).applyAxisAngle(Ov,e),Ev,Dv);let i=this.inBody(t,Ev,Dv);if(i<c-1e-4&&(s=e,c=i,i===0))break}this.swivel[e]+=(s-this.swivel[e])*(i>0?1-Math.exp(-i*14):1),Math.abs(this.swivel[e])>.001&&Bm(t,n,W.upper,W.fore,Tv.copy(r).applyAxisAngle(Ov,this.swivel[e]),a,o)}override=null;pick(e,t){if(this.override){E(t,this.override);return}let n=this.book;switch(e.state){case`free`:{let r=Math.hypot(e.vx,e.vz),i=e.locked?0:Math.min(1,Math.max(0,(r-3.3)/.8)),a=e.armed?n.guard:n.clips.fists.keys[0][1];if(this.mocap||this.cmuGone){this.stand(e,r,i,t);break}i>0?ie(t,a,n.run,i):E(t,a);break}case`charge`:Wt(e.armed?this.mocap?Op.mc_heavy:n.clips.heavy:n.clips.hook,e.u,t);break;case`attack`:{let r=e.clip===`quake`?n.clips.sg_cekic?`sg_cekic`:`heavy`:e.clip,i=(this.mocap?Op[Lv[r]]:void 0)??(Zv.on&&r===`gkick`?n.clips.gkickM:void 0)??n.clips[r]??(e.clip.startsWith(`rp_`)?n.clips.riposte:void 0)??n.clips.l1,a=N_.on&&e===this.accSnap&&e.u===this.accOut[0]&&e.hitU===this.accOut[1],o=a?this.accIn[0]:e.u,s=a?this.accIn[1]:e.hitU;if(be.on&&Vv.on&&e.armed&&!/^(bash|shove|kick|gkick|shoulder|punch|hook)/.test(e.clip)){let t=K_(e),n=Xe.on&&(s>0||this.m.hold?.grip===`two`||this.m.hold?.grip===`pole`)?t+U_:t;e.u=H_(o,e.touch??.5,t,n),e.hitU=s>0?H_(s,e.touch??.5,t,n):s,this.accSnap=e,this.accIn[0]=o,this.accIn[1]=s,this.accOut[0]=e.u,this.accOut[1]=e.hitU}if(v.on&&(e.hitKind===1||e.hitKind===3)&&e.hitU>0&&e.u>e.hitU&&e.armed)Wt(i,e.u,t);else if(e.hitU>0&&e.u>e.hitU){let n=e.hitKind===2?.26:e.hitKind===3?zv:.1;e.u<2?Wt(i,e.hitU-n*Math.sin((e.u-e.hitU)/(2-e.hitU)*Math.PI*.5),t):(Wt(i,e.hitU-n,this.reb),ie(t,this.reb,i.keys[i.keys.length-1][1],F(Math.min(1,e.u-2))))}else Wt(i,e.u,t);e.u=o,e.hitU=s;break}case`block`:{if(this.mocap&&e.shielded){Wt(Op.mc_block,this.raised?1:Math.min(1,e.st/Iv),t);break}let r=e.armed&&!e.shielded&&e.guard?n.clips[`wg_`+e.guard]:void 0;E(t,r?r.keys[0][1]:!e.armed&&!e.shielded?n.clips.cover.keys[0][1]:!e.shielded&&this.m.hold?.grip===void 0||!e.shielded&&this.m.hold?.grip===`shield`?n.clips.wblock.keys[0][1]:n.block),r&&this.raisedSwordGuard&&(t.rh[1]+=this.raisedSwordGuard.lift,this.raisedSwordGuard.clearArm&&(t.chest[0]-=.45));break}case`pickup`:Wt(n.clips.pickup,e.u,t);break;case`winded`:Wt(n.clips.pant,e.u,t);break;case`bind`:{let r=F(Math.min(1,e.st/.12)),i=Math.sin(e.st*31)*.02,a=We.on&&(this.m.hold?.grip??`shield`)===`shield`&&!e.shielded&&e.armed?n.clips.fbind:void 0;E(t,a?a.keys[0][1]:(this.m.hold?.grip??`shield`)===`shield`&&e.shielded?n.clips.bind.keys[0][1]:n.block),t.hip[2]+=.07*r+i,t.hip[1]-=.05*r,t.hipRot[1]+=.2*r+i,t.chest[1]+=.1*r;break}case`finish`:if(this.mocap){Wt(Op.mc_roar,e.u,t),e.u>.85&&ie(t,t,n.clips.victory.keys[1][1],F(Math.min(1,(e.u-.85)/.15)));break}if(Rv.on){Wt(n.clips.victory,Math.min(1,e.u*1.6),t);break}Wt(n.clips[`finish_`+(this.m.hold?.grip??`shield`)],e.u,t);break;case`hit`:if(this.react){E(t,e.armed?n.guard:n.clips.fists.keys[0][1]),q.on&&Ua.on&&this.mc2?.great||Nt(t,this.react,Gt(e.u,this.react.heavy));break}if(this.mocap){let n=this.hitClip===`hitR`||this.hitClip===`hit_left`||this.hitClip===`hit_high`;Wt(e.hard?n?Op.mc_hardB:Op.mc_hardA:n?Op.mc_hitB:Op.mc_hitA,e.u,t);break}Wt(n.clips[e.hard?this.hitClip.replace(/^hitR?/,`hitHard`):this.hitClip]??n.clips.hit,e.u,t);break;case`stagger`:if(e.clip===`buckle`&&n.clips.buckle){Wt(n.clips.buckle,ob(e),t);break}e.u>.8?ie(t,n.stagger,n.guard,F((e.u-.8)/.2)):E(t,n.stagger),e.kickReel&&this.react&&Nt(t,this.react,Gt(e.st/.5,this.react.heavy));break;case`down`:{if(e.clip===`face`&&(e.cmu??-1)>=0){E(t,n.guard);break}let r=e.clip===`knee`;if(Zv.on&&(r?n.clips.downKneeM:n.clips.downM)){Wt(r?n.clips.downKneeM:n.clips.downM,rb(e),t);break}Wt(r?n.clips.downKnee:n.clips.down,e.u,t);break}case`dodge`:Wt(e.clip===`rise`?Zv.on&&n.clips.riseM||n.clips.rise:n.clips.dodge,e.u,t);break;case`kneel`:{if(this.lieDead){E(t,n.clips.fall.keys[n.clips.fall.keys.length-1][1]);break}let r=this.deadAt(e);if(this.deathRec&&e.clip!==`fall`){this.prone?Wt(Op.mc_death2,Math.min(1,r/Ep),t):Wt(Op.mc_death,Math.min(1,r/Tp),t);break}Vv.on&&e.clip!==`fall`?Wt(n.clips.kneel2,Math.min(1,r/1.15),t):Wt(e.clip===`fall`?n.clips.fall:n.clips.kneel,Math.min(1,r/.7),t);break}case`victory`:Wt(n.clips.victory,Math.min(1,e.st/.5),t);break;case`feat`:if(e.clip===`dare`){Wt(n.clips.dare,Math.min(1,e.u*1.1),t);break}if(this.mocap){Wt(Op.mc_roar,e.u,t);break}Wt(n.clips.victory,Math.min(1,e.u*1.6),t)}if(this.defT<Km&&e.armed&&(e.state===`block`||e.state===`free`)){let e=n.clips[`wd_`+this.defDir];e&&Wt(e,this.defT/Km,t)}}update(e,t){this.bare=!e.armed,t>0&&(this.fixW=Math.max(0,Math.min(1,this.fixW+(this.fixOn?t:-t)/sb)));let n=this.m;this.time+=t,t>0&&(this.stepDt=t),e.state===`kneel`&&$v.on?this.wasState===`kneel`?this.deadT+=t:(this.deadT=0,this.landed=!1,this.lieDead=this.wasState===`down`||this.wasState!==``&&n.hips.position.y<Gy):this.lieDead=!1,this.wasState=e.state;let r=e.state+`:`+e.clip;if(r!==this.key&&(Vv.on&&(e.state===`hit`||(e.state===`stagger`||e.state===`kneel`||e.state===`down`)&&this.hitDir)&&this.thrown(this.hitDir,(e.state===`hit`?e.hard?1.25:1.1:e.state===`kneel`?.9:.4)*Math.min(ye.on?Ft.most:1.3,this.hitK)),(e.state===`hit`||e.state===`stagger`||e.state===`kneel`||e.state===`down`&&this.hitDir)&&mf(n,e.state===`hit`?e.hard?1.3:1:1.5),this.react=e.state===`hit`||e.state===`stagger`&&e.kickReel?this.reactIn:null,this.reactIn=null,e.state===`hit`&&(this.hitClip=this.hitDir===`left`||this.hitDir===`right`||this.hitDir===`high`||this.hitDir===`thrust`?`hit_`+this.hitDir:this.hits++%2?`hitR`:`hit`),e.state===`kneel`&&(this.prone=Qv.on&&(this.hitDir===`high`||this.hitDir===`right`),this.deathRec&&e.clip!==`fall`&&(Rv.on=!0)),this.hitDir=``,E(this.from,this.pose),this.fadeT=0,this.fadeDur=Lp[e.state],this.easeT<.05&&(this.fadeDur=Math.max(this.fadeDur,I_)),Xv.on&&e.state===`dodge`&&e.clip===`rise`&&(this.fadeDur=.16),Zv.on&&e.state===`down`&&(this.fadeDur=.2),this.lieDead&&(this.fadeDur=qy),this.freshIn&&=(this.fadeDur=0,!1),this.key=r,this.raised=!1),L_.on&&e.state===`block`&&e.armed&&!e.shielded){let t=e.guard??``;this.wardG!==null&&t!==this.wardG&&(E(this.from,this.pose),this.fadeT=0,this.fadeDur=Math.max(this.fadeDur,L_.fade)),this.wardG=t}else this.wardG=null;if(this.defT+=t,t>0&&e.state===`free`){let n=this.feet[0],r=this.feet[1],i=Math.hypot(e.vx,e.vz)>.3,a=n.planted?r.planted?i?this.gait<.5?.5:1:-1:.5+.45*r.t:.45*n.t;if(a>=0){let e=a-this.gait;e-=Math.floor(e),e<.6&&(this.gait=(this.gait+Math.min(e,t*(n.planted&&r.planted?1.2:6)))%1)}}this.pick(e,this.target),this.carried||(this.fadeT+=t);let i=this.meetHand>=0?this.meetHand:e.guard?n.hold?.grip===`pair`&&n.offhand&&(e.guard===`left`||e.guard===`thrust`)?0:1:this.pullHand;if(i!==this.pullHand&&(this.pullHand=i,this.pull.set(0,0,0)),this.meetW>0&&e.armed&&!this.raisedSwordGuard?.fixedTarget){let e=i===0?n.offhand:n.sword;if(X_.set(0,this.meetStrike?Math.max(.15,(n.hold?.at??0)+.15):Gm(n.hold),0).applyMatrix4(e.matrixWorld),Z_.set(0,n.hold?.hi??.87,0).applyMatrix4(e.matrixWorld),!this.meetStrike&&this.meetPart){let t=Gm(n.hold),r=n.hold?.hi??.87;X_.set(0,t+(r-t)*this.meetPart[0],0).applyMatrix4(e.matrixWorld),Z_.set(0,t+(r-t)*this.meetPart[1],0).applyMatrix4(e.matrixWorld)}let r=ev(X_,Z_,this.meetA,this.meetB,Q_,$_),a=at.on&&!this.bare&&(n.hold?.grip===`two`||n.hold?.grip===`pole`)?Math.max(0,r-this.meetStand)/(r||1):1;$_.sub(Q_).multiplyScalar(this.meetW*a);let o=t>0?t:ye.on&&this.meetStrike?this.stepDt:0;(!this.meetStrike||ye.on)&&o>0&&$_.length()>7*o&&$_.setLength(7*o),L_.on&&this.paused&&!this.meetStrike&&t<=0&&$_.set(0,0,0),this.pull.add($_);let s=this.meetStrike?this.meetGive:qm;this.pull.length()>s&&this.pull.setLength(s),this.pull.sub(this.short),this.meetStrike||this.lean.addScaledVector(this.short,.6*this.meetW),this.lean.y=0,this.lean.length()>(Ym.on&&this.sinkOn?Ym.lean:Jm)&&this.lean.setLength(Ym.on&&this.sinkOn?Ym.lean:Jm),Ym.on&&this.sinkOn&&this.mc2&&!this.meetStrike&&t>0&&(this.sink=Math.min(Ym.most,Math.max(0,this.sink-this.short.y*Ym.k*this.meetW)))}else if(this.carried)this.pull.copy(this.pull0).add(this.carryD),this.pull.length()>qm&&this.pull.setLength(qm);else{let e=t>0?Math.exp(-t*12):1;this.pull.multiplyScalar(e),this.lean.multiplyScalar(e)}!(this.sinkOn&&this.meetW>0&&e.armed)&&t>0&&(this.sink*=Math.exp(-t*Ym.back)),this.sOn&&e.shielded?t>0&&($_.copy(this.sWant).sub(this.sPull),$_.length()>7*1.6*t&&$_.setLength(7*1.6*t),this.sPull.add($_)):t>0&&this.sPull.multiplyScalar(Math.exp(-t*10)),this.short.set(0,0,0),ie(this.pose,this.from,this.target,this.fadeDur>0?F(Math.min(1,this.fadeT/this.fadeDur)):1);let a=this.work;if(E(a,this.pose),this.lean.lengthSq()>1e-6&&(Q_.copy(this.lean).applyQuaternion(Y_.copy(n.root.quaternion).invert()),a.hip[0]+=Q_.x,a.hip[2]-=Q_.z),this.sink>1e-4&&(a.hip[1]-=this.sink),this.nudge.lengthSq()>1e-10&&(Q_.copy(this.nudge).applyQuaternion(Y_.copy(n.root.quaternion).invert()),a.hip[0]+=Q_.x*V_,a.hip[1]+=Q_.y*V_,a.hip[2]-=Q_.z*V_),e.limp&&(e.state===`free`||e.state===`block`)){let t=Math.min(1,Math.hypot(e.vx,e.vz)/1.5);a.hipRot[2]+=.07,a.chest[2]-=.05,a.hip[1]-=.02+.05*t*Math.abs(Math.sin(this.time*7))}if(this.parryT>=0&&(this.parryT+=t,E(this.tmp,a),ie(a,this.tmp,this.book.parry,Math.sin(Math.min(1,this.parryT/.3)*Math.PI)),this.parryT>.3&&(this.parryT=-1)),this.dareT>-900){this.dareT+=t;let n=e.state===`free`&&Math.hypot(e.vx,e.vz)<.6&&this.dareT<Nv;this.dareW+=((n&&this.dareT>0?1:0)-this.dareW)*Math.min(1,t*10),this.dareT>0&&!n&&this.dareW<.01?(this.dareT=-999,this.dareW=0):this.dareW>.001&&(Wt(this.book.clips.dare,Math.max(0,this.dareT)/Nv,this.reb),E(this.tmp,a),ie(a,this.tmp,this.reb,this.dareW))}be.on&&Vv.on&&e.armed&&(e.state===`attack`||e.state===`charge`)&&!/^(bash|shove|kick|gkick|shoulder|punch|hook)/.test(e.clip)?this.heft(e,a):this.cocked=!1,this.beatT<R_.secs&&e.armed&&this.beaten(a),this.openT<this.openSecs&&e.armed&&this.opening(a);let o=this.time,s=Math.cos(e.yaw),c=Math.sin(e.yaw),l=Math.hypot(e.vx,e.vz),u=e.vx*s-e.vz*c,d=-e.vx*c-e.vz*s,f=Math.sin(o*1.9);if((e.state===`free`||e.state===`block`||e.state===`charge`)&&(a.chest[1]+=f*.014,a.rh[1]+=f*.006,a.lh[1]+=f*.005,a.hip[1]+=f*.004,a.blade[0]+=Math.sin(o*1.3)*.03,a.off[0]-=Math.sin(o*1.3+1)*.03),e.state===`free`&&l<.4&&!this.mocap){let e=Math.sin(o*.85),t=Math.sin(o*1.9-.6);a.hip[0]+=e*.016,a.hipRot[2]+=e*.022,a.chest[2]-=e*.018,a.hip[1]-=Math.abs(e)*.006,a.chest[1]+=f*.01,a.rh[1]+=t*.007,a.lh[1]+=t*.008,a.head[0]+=Math.sin(o*.47)*.06,a.shield[0]+=Math.sin(o*.7)*.04}if(this.joltT+=t,this.beatT+=t,this.openT+=t,this.bounceT+=t,this.missT+=t,this.giveT+=t,this.aimW=this.aimOn?Math.min(1,this.aimW+t/Bv.inS):Math.max(0,this.aimW-t/Bv.outS),t>0&&!this.strikeMode&&(this.strikeW=Math.max(0,this.strikeW-t/(eh.on?eh.out:$m))),!Vv.on&&this.joltT<.5){let t=this.joltK*Math.min(1,this.joltT/.035)*Math.exp(-this.joltT*10);a.hip[2]-=.08*t,a.hip[1]-=.03*t,a.hipRot[1]-=.1*t,a.chest[1]-=.16*t,a.head[1]-=.1*t,e.shielded&&(a.lh[2]-=.12*t,a.lh[1]-=.04*t)}if(this.bounceT<.45&&(e.state===`attack`||e.state===`free`)){let e=this.bounceK*Math.min(1,this.bounceT/.035)*Math.exp(-this.bounceT*9);a.rh[2]-=.2*e,a.rh[1]+=.1*e,a.blade[1]+=.7*e,a.blade[2]-=.3*e,a.chest[0]+=.14*e,a.chest[1]-=.08*e}if(this.missT<.6&&(e.state===`attack`||e.state===`free`)){let e=this.missK*Math.min(1,this.missT/.08)*Math.exp(-this.missT*6);a.hip[2]+=.12*e,a.hip[1]-=.06*e,a.hipRot[1]+=.2*e,a.chest[1]+=.24*e,a.head[1]+=.12*e,a.rh[1]-=.08*e}if(e.state===`stagger`&&e.clip!==`buckle`&&(a.hipRot[2]+=Math.sin(o*5.2)*.1,a.chest[0]+=Math.sin(o*3.4)*.16,a.head[2]+=Math.sin(o*4.1)*.15,a.rh[1]+=Math.sin(o*4.4)*.04,a.hip[0]+=Math.sin(o*2.6)*.03),e.state===`victory`){let e=Math.sin(o*7);a.rh[1]+=e*.035,a.lh[1]+=e*.02,a.hip[1]+=Math.max(0,e)*.02,a.chest[1]-=Math.max(0,e)*.03}if(e.state===`dodge`){let t=Zv.on&&e.clip===`rise`?0:Xv.on&&e.clip===`rise`?F(Math.min(1,Math.max(0,(e.u-.45)/.3))):1;a.hipRot[1]+=(.1+e.dodgeF*.32-a.hipRot[1])*t,a.hipRot[2]+=e.dodgeR*.4*t,a.chest[2]+=e.dodgeR*.15*t}let p=Math.max(-1,Math.min(1,d/4.5)),m=Math.max(-1,Math.min(1,u/4.5));if(a.hipRot[1]+=p*.1,a.hipRot[2]+=m*.1,a.chest[1]+=p*.05,this.floor=e.state===`kneel`&&($v.on||this.mocap&&e.clip!==`fall`)?Ky:-9,Zv.on&&(e.state===`down`||e.state===`attack`&&e.clip===`gkick`||e.state===`dodge`&&e.clip===`rise`)&&(this.floor=Math.max(this.floor,eb)),this.cine&&this.cineK>0)for(let e in this.cine){let t=this.cine[e],n=a[e];for(let e=0;e<3;e++)n[e]+=(t[e]-n[e])*this.cineK}Vv.on&&this.phys(e,a,t),Xv.on&&this.weigh(e,a,t),$v.on&&e.state===`kneel`&&(!this.landed&&W.hipY+a.hip[1]<=.29&&(this.landed=!0,this.landX=a.hip[0],this.landZ=a.hip[2]),this.landed&&(a.hip[0]=this.landX+(a.hip[0]-this.landX)*Jy,a.hip[2]=this.landZ+(a.hip[2]-this.landZ)*Jy)),n.root.position.set(e.x,0,e.z),n.root.rotation.y=e.yaw;let h=e.clip===`kick`?this.kFront:void 0,g=h===void 0?0:F(By((h+bn.extend+bn.chamber)/bn.chamber))*(1-F(By((h-bn.hold-bn.retract)/bn.lower)));if(h!==void 0&&(a.hip[0]-=.065*g,a.hip[2]*=1-g,a.hipRot[1]+=(-.15-a.hipRot[1])*g),t>0){this.acc+=t;let n=Math.min(48,Math.floor(this.acc/Ip));for(let r=1;r<=n;r++){let n=Math.max(0,Math.min(1,1-(this.acc-r*Ip)/t));this.keep(),this.tick(e,a,this.rx+(e.x-this.rx)*n,this.rz+(e.z-this.rz)*n,this.ryaw+wb(e.yaw-this.ryaw)*n,Ip,!1)}this.acc-=n*Ip,this.acc>Ip&&(this.acc=0)}this.rx=e.x,this.rz=e.z,this.ryaw=e.yaw;let _=Math.min(1,this.acc/Ip),v=this.odrop+(this.drop-this.odrop)*_,y=this.osway+(this.sway-this.osway)*_;n.hips.position.set(a.hip[0]+y,Math.max(this.floor,W.hipY+a.hip[1]-v),-a.hip[2]),n.hips.rotation.set(-a.hipRot[1],-a.hipRot[0],-a.hipRot[2]),n.hips.updateMatrix();let b=h===void 0?F(Math.min(1,a.kick[1]/.25)):g,x=h===void 0?a.kick[1]>.004:b>0,S=B.on&&x&&this.kickPlan(e,a,s,c);S||(this.kSlide=0,this.kThrust=0),this.inv.copy(n.hips.matrix).invert();let C=this.ball,w=this.ankle,T=[0,0],D=[0,0],O=h===void 0?e.x:n.root.position.x,k=h===void 0?e.z:n.root.position.z,A=0;for(let t=0;t<2;t++){let r=this.feet[t],i=r.ox+(r.x-r.ox)*_,o=r.oz+(r.z-r.oz)*_,l=i-O,u=o-k;if(C[t].set(l*s-u*c,r.oby+(r.by-r.oby)*_,l*c+u*s),T[t]=r.oyaw+wb(r.yaw-r.oyaw)*_-e.yaw,D[t]=r.opitch+(r.pitch-r.opitch)*_,t===1&&x&&(A=b,S?(sm.setFromEuler(um.set(-D[1],T[1],0)),C[1].lerp(this.kBall,A),sm.slerp(this.kQ,A),T[1]=0,D[1]=0):(C[1].x+=(a.kick[0]-C[1].x)*A,C[1].y+=(a.kick[1]-C[1].y)*A,C[1].z+=(-a.kick[2]-C[1].z)*A,T[1]*=1-A,D[1]+=(-.75-D[1])*A)),this.floor>-9){let e=1;Am.on&&(km.set((t===0?-1:1)*W.hipX,-W.hipDrop,0).applyMatrix4(n.hips.matrix),e=F(Math.min(1,Math.max(0,(Math.hypot(C[t].x-km.x,C[t].z-km.z)-.55)/.25))));let r=a.hipRot[1],i=e*F(Math.min(1,Math.max(0,(Math.abs(r)-.75)/.5)));i>0&&(D[t]+=((r>0?2.6:-1.25)-D[t])*i,C[t].y+=((r>0?.08:.17)-C[t].y)*i,T[t]*=1-i)}t===1&&S&&A>0?w[1].copy(Hp).applyQuaternion(sm).add(C[1]):Mv(C[t],T[t],D[t],w[t])}let j=0;for(let e=0;e<2;e++){if(!this.feet[e].planted||e===1&&A>0)continue;Z.set((e===0?-1:1)*W.hipX,-W.hipDrop,0).applyMatrix4(n.hips.matrix);let t=Z.y-w[e].y,r=Math.hypot(Z.x-w[e].x,Z.z-w[e].z),i=Bp*.998;j=Math.max(j,r<i?t-Math.sqrt(i*i-r*r):.3)}j>0&&(n.hips.position.y=Math.max(this.floor,n.hips.position.y-Math.min(.3,j)),n.hips.updateMatrix(),this.maxDrop=Math.max(this.maxDrop,v+Math.min(.3,j))),this.inv.copy(n.hips.matrix).invert();let M=this.floor>-9&&Am.on?F(Math.min(1,Math.max(0,(Math.abs(a.hipRot[1])-.5)/.4))):0;M>0&&Dm.set(0,0,-1).applyQuaternion(n.hips.quaternion);let N=0,ee=0;for(let e=0;e<2;e++){let t=this.feet[e],r=e===0?-1:1;if(Z.set(r*W.hipX,-W.hipDrop,0).applyMatrix4(n.hips.matrix),Nm.set(-Math.sin(T[e])*.6+r*.14,.05,-Math.cos(T[e])*.6-.4),M>0&&Nm.lerp(Om.copy(Dm).addScaledVector(km.set(r*.14,0,0).applyQuaternion(n.hips.quaternion),1),M),e===1&&S&&A>0&&Nm.set(.08,.5*A+.05,-1),Bm(Z,w[e],W.thigh,W.shin,Nm,jm,Mm),Q.copy(Mm).sub(w[e]),C[e].add(Q),n.thigh[e].position.copy(Z),Im(n.thigh[e].quaternion,vm.copy(jm).sub(Z),Nm),n.shin[e].position.copy(jm),Im(n.shin[e].quaternion,vm.copy(Mm).sub(jm),Nm),n.foot[e].position.copy(C[e]),e===1&&S&&A>0?n.foot[1].quaternion.copy(sm):n.foot[e].rotation.set(-D[e],T[e],0),t.planted&&!(e===1&&A>0)){let n=O+C[e].x*s+C[e].z*c,r=k-C[e].x*c+C[e].z*s;t.drift=Math.max(t.drift,Math.hypot(n-t.sx,r-t.sz))}Q.copy(jm).applyMatrix4(this.inv);let i=Q.y+W.hipDrop,a=Q.z;Q.x-=r*W.hipX,Q.y-=W.flapUp-W.hipDrop,Q.z>0&&(Q.z*=.2),Im(n.flap[e].quaternion,Q,vm.set(0,0,-1));let o=Math.atan2(-a,-i);this.thighA[e]=o,e===0?(N=o,ee=-o):(N=Math.max(N,o),ee=Math.max(ee,-o))}let P=t>0?1-Math.exp(-t*16):1;if(this.tabF+=(Math.max(0,Math.min(1.5,N))*.82-this.tabF)*P,this.tabB+=(Math.max(0,Math.min(1.3,ee))*.9-this.tabB)*P,n.tabF.rotation.x=this.tabF,n.tabB.rotation.x=-this.tabB,n.rim)for(let e=0;e<2;e++)this.rimA[e]+=(Math.max(0,Math.min(Mp,this.thighA[e])-Ap)*jp-this.rimA[e])*P,n.rim[e].rotation.x=this.rimA[e];n.chest.rotation.set(-a.chest[1],-a.chest[0],-a.chest[2]),n.chest.updateMatrix(),n.head.rotation.set(-a.head[1]+(a.hipRot[1]+a.chest[1])*.55,-a.head[0]+(a.hipRot[0]+a.chest[0])*.85,-a.head[2]+(a.hipRot[2]+a.chest[2])*.5),this.mChest.multiplyMatrices(n.hips.matrix,n.chest.matrix),this.qChest.setFromRotationMatrix(this.mChest),Fm.set(0,0,-1).applyQuaternion(this.qChest);let te=n.hold,ne=te?.grip??`shield`,re=(ne===`two`||ne===`pole`)&&!this.bare,I=te?.at??0;this.invChest.copy(this.mChest).invert();let L=I;for(let r=0;r<2;r++){let i=1-r,o=i===0?-1:1,s=i===0?a.lh:a.rh,c=i===1&&!!this.raisedSwordGuard?.clearArm,l=c?(.04+.015*(1-F(this.acrossW)))*F(Math.min(1,this.fadeT/L_.fade)):0;Pm.set(o*W.shoulderX+l,W.shoulderY,-.5*l).applyMatrix4(this.mChest),i===0&&re?Z.copy(this.rHand).addScaledVector(this.bDir,L):Cb(Z,s).applyQuaternion(this.qChest).add(Pm);let u=i===this.pullHand&&(i===1||!re)&&this.pull.lengthSq()>1e-8;if(u&&(Z.add(J_.copy(this.pull).applyQuaternion(Y_.copy(n.root.quaternion).invert())),q_.copy(Z)),i===this.nudgeHand&&(i===1||!re)&&this.nudge.lengthSq()>1e-10&&(Z.add(J_.copy(this.nudge).multiplyScalar(.5).applyQuaternion(Y_.copy(n.root.quaternion).invert())),u&&q_.copy(Z)),i===0&&!re&&this.sPull.lengthSq()>1e-8&&Z.add(J_.copy(this.sPull).applyQuaternion(Y_.copy(n.root.quaternion).invert())),i===1){Cb(this.bDir,a.blade).applyQuaternion(this.qChest).normalize();{let e=!re&&!this.bare&&this.pullHand===1&&this.acrossOn&&this.meetW>0&&!this.meetStrike?Math.min(1,this.meetW):0;if(t>0&&(this.acrossW+=Math.max(-t/Qm,Math.min(t/Qm,e-this.acrossW))),this.acrossW>.001&&!re&&!this.bare&&(X.copy(this.acrossDir).applyQuaternion(Y_.copy(n.root.quaternion).invert()),this.bDir.lerp(X,Zm*F(this.acrossW)).normalize(),this.raisedSwordGuard&&this.meetPart&&this.meetW>0)){let e=Gm(te),t=e+((te?.hi??.87)-e)*(this.meetPart[0]+this.meetPart[1])*.5;n.root.worldToLocal(X.lerpVectors(this.meetA,this.meetB,.5)),X.addScaledVector(this.bDir,-t),X.y=Math.max(X.y,this.raisedSwordGuard.minHand),Z.lerp(X,F(this.acrossW))}}if(re&&at.on&&this.meetW>0&&!this.meetStrike&&(X.copy(this.meetB).sub(this.meetA).applyQuaternion(Y_.copy(n.root.quaternion).invert()),X.lengthSq()>1e-8)){X.normalize(),Fp.copy(this.bDir).addScaledVector(X,-this.bDir.dot(X));let e=Fp.length();e<.5&&(Pp.set(0,1,0).cross(X),Pp.lengthSq()<1e-6&&Pp.set(1,0,0),Pp.normalize(),Pp.dot(this.bDir)<0&&Pp.negate(),Pp.multiplyScalar(1-kp.up),Pp.y+=kp.up,Pp.addScaledVector(X,-Pp.dot(X)).normalize(),e>1e-6?Fp.divideScalar(e):Fp.copy(Pp),Fp.lerp(Pp,1-e/.5)),Fp.lengthSq()>1e-8&&this.bDir.lerp(Fp.normalize(),kp.k*Math.min(1,this.meetW)).normalize()}if(re&&this.fixW>0){let e=F(Math.min(1,this.fixW));Z.lerp(this.fixL,e),this.bDir.lerp(this.fixD,e).normalize()}if(this.aimW>0&&!this.bare&&this.aimBlade(Z),(this.strikeMode||this.strikeW>.001)&&!re&&!this.bare){X.copy(this.strikeT),n.root.worldToLocal(X),X.sub(Z);let r=X.length(),i=Math.max(0,Math.min(1,(this.strikeFar-r)/(this.strikeFar-this.strikeNear))),a=this.strikeMode===2?1:this.strikeMode===1?Math.max(this.strikeW,i*i*(3-2*i)):0;t>0&&this.strikeMode&&(this.strikeW=a);let o=this.strikeMode?a:this.strikeW;t>0&&this.strikeMode===2&&(this.strikeD=r,this.strikeB=1);let s=!1;if($.on&&this.strikeMode===1&&this.strikeMeet>1.02&&r>.01&&!e.heavy){let r=Math.min($.sweepU0,this.strikeMeet-.15);if(e.u>=r&&this.sweepFrom.lengthSq()>.5&&(Fp.copy(this.strikeG).applyQuaternion(Y_.copy(n.root.quaternion).invert()),X.addScaledVector(Fp,-X.dot(Fp)*this.strikeSq),X.lengthSq()>1e-4)){X.normalize();let i=$.sweepAt1,a=Math.max(0,Math.min(1,(e.u-r)/Math.max(.001,1-r))),o=Math.max(0,Math.min(1,(e.u-1)/Math.max(.001,this.strikeMeet-1))),c=e.u<=1?i*a*a*(3-2*a):i+(1-i)*o,l=ih(e.clip);oh(Pm,Z,this.qChest,this.sweepFrom,this.bDir,!1),l?ah(this.bDir,X,c,l):th(this.bDir,X,c),this.pivotOnGuard(n,Fp,t,c),t>0&&(oh(Pm,Z,this.qChest,X,this.strikeDir,!0),this.strikeFace=1),s=!0}}if(!s){if(!this.strikeMode&&eh.on){let e=$.on?Math.max(0,Math.min(1,1-(r-this.strikeD)/$.backSpan)):1;$.on&&(e=Math.max(Math.min(e,this.strikeB),this.strikeB-(t>0?t:0)*$.backRate),t>0&&(this.strikeB=e));let i=o*e*e*(3-2*e);$.on&&this.pivotTh!==0&&this.pivotOnGuard(n,Fp.copy(this.strikeG).applyQuaternion(Y_.copy(n.root.quaternion).invert()),t,-1),i>.001&&this.strikeDir.lengthSq()>.5&&th(this.bDir,oh(Pm,Z,this.qChest,this.strikeDir,Fp,!1),i)}else if(r>.01&&o>.001&&(Fp.copy(this.strikeG).applyQuaternion(Y_.copy(n.root.quaternion).invert()),X.addScaledVector(Fp,-X.dot(Fp)*this.strikeSq),X.lengthSq()>1e-4)){X.normalize();let r=o,i=this.strikeMode===2?1:-1;if($.on&&this.strikeMode===1&&!e.heavy){let e=Math.max(0,Math.min(1,(this.bDir.dot(X)-$.faceFrom)/($.faceTo-$.faceFrom))),n=e*e*(3-2*e);t>0&&(this.strikeFace=Math.max(this.strikeFace,Math.min(n,this.strikeFace+t*$.faceRate))),r=o*(t>0?this.strikeFace:Math.max(this.strikeFace,n))}eh.on?th(this.bDir,X,r):this.bDir.lerp(X,r).normalize(),$.on&&this.pivotOnGuard(n,Fp,t,i),t>0&&oh(Pm,Z,this.qChest,$.on&&this.strikeMode===2?this.bDir:X,this.strikeDir,!0)}}}if(t>0&&this.strikeMode!==1&&(this.strikeFace=0),t>0&&this.strikeMode!==2&&(this.pivotWas=!1),$.on&&!re&&!this.bare&&(e.state===`free`||e.state===`attack`&&!e.heavy&&e.u<$.coneU)){n.chest.getWorldPosition(Zg),n.root.worldToLocal(Zg),Zg.sub(Z);let e=Zg.length();if(e>.05){Zg.divideScalar(e);let r=Math.asin(Math.min(.95,$.coneR/e)),i=this.bDir.dot(Zg);Qg.copy(this.bDir).addScaledVector(Zg,-i);let a=Qg.length(),o=i>Math.cos(r);if(!this.coneOn&&o&&this.coneHas&&(this.coneSide.copy(this.conePrev).addScaledVector(Zg,-this.conePrev.dot(Zg)),this.coneSide.lengthSq()<1e-6&&this.coneSide.copy(a>1e-4?Qg:$g.set(0,1,0).addScaledVector(Zg,-Zg.y)),this.coneSide.normalize(),this.coneOn=!0),this.coneOn){this.coneSide.addScaledVector(Zg,-this.coneSide.dot(Zg)),this.coneSide.lengthSq()<1e-6&&this.coneSide.set(0,1,0).addScaledVector(Zg,-Zg.y),this.coneSide.normalize(),a>1e-4?Qg.divideScalar(a):Qg.copy(this.coneSide);let e=Math.atan2($g.crossVectors(this.coneSide,Qg).dot(Zg),this.coneSide.dot(Qg));if(this.foeChest.y>-50&&(qg.copy(this.foeChest),n.root.worldToLocal(qg),qg.sub(Z),qg.addScaledVector(Zg,-qg.dot(Zg)),qg.lengthSq()>1e-6)){let t=e-Math.sign(e)*2*Math.PI,n=e=>$g.copy(this.coneSide).applyQuaternion(e_.setFromAxisAngle(Zg,e/2)).dot(qg);Math.abs(e)>.3&&n(t)>n(e)&&(e=t)}let s=t>0?Math.max(-$.coneRate*t,Math.min($.coneRate*t,e)):0;s&&this.coneSide.applyQuaternion(e_.setFromAxisAngle(Zg,s)).normalize();let c=Math.abs(e-s);if(!o&&c<.05)t>0&&(this.coneOn=!1);else{let e=Math.max(Math.acos(Math.max(-1,Math.min(1,i))),r);this.bDir.copy(Zg).multiplyScalar(Math.cos(e)).addScaledVector(this.coneSide,Math.sin(e)).normalize()}}}t>0&&(this.conePrev.copy(this.bDir),this.coneHas=!0)}else t>0&&(this.coneOn=!1,this.coneHas=!1);if(t>0&&$.on&&!re&&!this.bare&&!(this.strikeMode===1&&this.strikeMeet>1.02&&!e.heavy&&e.u>=Math.min($.sweepU0,this.strikeMeet-.15))&&oh(Pm,Z,this.qChest,this.bDir,this.sweepFrom,!0),re){vm.set(-W.shoulderX,W.shoulderY,0).applyMatrix4(this.mChest);let e=(W.upper+W.fore)*.97,n=te.lo,r=te.hi;for(let t=0;t<3;t++){Q.copy(Z).sub(Pm);let t=Q.length();if(t>e&&Z.addScaledVector(Q,-(t-e)/t),L=I,I>Sv)for(;L>Sv&&Q.copy(Z).addScaledVector(this.bDir,L).distanceTo(vm)>e;)L-=.02;Q.copy(Z).addScaledVector(this.bDir,L).sub(vm);let i=Q.length();i>e&&Z.addScaledVector(Q,-(i-e)/i);let a=0;for(let e=n;e<=r;e+=.06){let t=this.clear(Q.copy(Z).addScaledVector(this.bDir,e),Hm,kv.set(0,0,0),!0);t>a&&(a=t,Av.copy(kv))}if(a===0)break;Z.add(Av)}let i=()=>{Q.copy(Z).sub(Pm);let t=Q.length();if(t>e&&Z.addScaledVector(Q,-(t-e)/t),L=I,I>Sv)for(;L>Sv&&Q.copy(Z).addScaledVector(this.bDir,L).distanceTo(vm)>e;)L-=.02;Q.copy(Z).addScaledVector(this.bDir,L).sub(vm);let n=Q.length();n>e&&Z.addScaledVector(Q,-(n-e)/n)};tv.copy(Z);let o=0,s=1/0,c=0;for(let e of Wm){Z.copy(tv).addScaledVector(Fm,e),i(),Cb(Nm,a.rElb).applyQuaternion(this.qChest);let t=this.least(Pm,Z,Nm);if(Cb(Nm,a.lElb).applyQuaternion(this.qChest),t+=this.least(vm,Q.copy(Z).addScaledVector(this.bDir,L),Nm),e===0&&(c=t),t<s-1e-4&&(e===0||t<c*.5)&&(s=t,o=e),t<.004)break}this.out+=(o-this.out)*(t>0?1-Math.exp(-t*20):1),Z.copy(tv).addScaledVector(Fm,this.out),i();let l=0;for(let e=n;e<=r;e+=.06){let t=this.clear(Q.copy(Z).addScaledVector(this.bDir,e),Hm,kv.set(0,0,0),!0);t>l&&(l=t,Av.copy(kv))}l>0&&Z.add(Av)}}if(!re&&(ne!==`pair`||Ge.on)&&!e.shielded&&ze.on&&this.clear(Z,ne===`pair`?lb:cb,kv.set(0,0,0))>0&&Z.add(kv),this.fixW>0&&!re){let t=F(Math.min(1,this.fixW));i===1?(Z.lerp(this.fixL,t),this.bDir.lerp(this.fixD,t).normalize()):!e.shielded&&ne!==`pair`&&Z.lerp(Q.copy(this.rHand).addScaledVector(this.bDir,-.1),t)}Cb(Nm,i===0?a.lElb:a.rElb).applyQuaternion(this.qChest),this.fixW>0&&!re&&ze.on&&Nm.lerp(db.set(o*ub[0],ub[1],ub[2]).applyQuaternion(this.qChest),F(Math.min(1,this.fixW))).normalize();let d=0;if(re&&ne===`pole`&&i===1){let e=(W.upper+W.fore)*.995;(t=>{Bm(Pm,Z,W.upper,W.fore,Nm,jm,Mm);for(let n=0;n<3;n++){this.wristOf(jm,Mm);let r=Math.abs(Q.copy(Mm).sub(jm).normalize().dot(this.bDir)),i=Math.max(0,Math.min(1,(r-.3)/.4));for(d=t*i*i*(3-2*i);d>0&&bv.copy(Z).addScaledVector(xv,-d).distanceTo(Pm)>e;d=Math.max(0,d-.01));bv.copy(Z).addScaledVector(xv,-d),n<2&&Bm(Pm,bv,W.upper,W.fore,Nm,jm,Mm)}})(yv),this.arm(i,Pm,bv,Nm,t,jm,Mm);let n=this.inBody(Pm,jm,Mm);Ev.copy(jm),Dv.copy(Mm);for(let e=0;e<2;e++)this.wristOf(jm,Mm),bv.copy(Z).addScaledVector(xv,-d),Ov.copy(bv).sub(Pm).normalize(),Bm(Pm,bv,W.upper,W.fore,Tv.copy(Nm).applyAxisAngle(Ov,this.swivel[i]),jm,Mm);this.inBody(Pm,jm,Mm)>n+1e-4&&(jm.copy(Ev),Mm.copy(Dv),bv.set(1e9,0,0))}else re?this.arm(i,Pm,Z,Nm,t,jm,Mm):c?(this.raisedSwordArm(Pm,Z,Nm,jm,Mm),!this.raisedSwordGuard?.fixedTarget&&this.acrossW>.001&&this.meetPart&&this.meetW>0&&(n.root.worldToLocal(X.lerpVectors(this.meetA,this.meetB,.5)),X.sub(Mm),X.y>0&&X.lengthSq()>1e-6&&this.bDir.lerp(X.normalize(),F(this.acrossW)).normalize())):Bm(Pm,Z,W.upper,W.fore,Nm,jm,Mm);if(n.upper[i].position.copy(Pm),Im(n.upper[i].quaternion,vm.copy(jm).sub(Pm),Fm),n.fore[i].position.copy(jm),Q.copy(Mm).sub(jm).normalize(),Im(n.fore[i].quaternion,Q,Fm),n.hand[i].position.copy(Mm),re&&ne===`pole`&&i===1&&(Mm.distanceTo(bv)<.004?n.hand[i].position.copy(Z):(this.wristOf(jm,Mm),n.hand[i].position.addScaledVector(xv,d))),u&&this.short.copy(q_).sub(n.hand[i].position).applyQuaternion(n.root.quaternion),i===1?(Lm(n.hand[1].quaternion,this.bDir,Q),this.rHand.copy(n.hand[1].position)):(this.off.has(`shield`)||(Cb(vm,a.shield).applyQuaternion(this.qChest).normalize(),Rm(n.shield.quaternion,vm,Q),n.shield.position.copy(jm).addScaledVector(Q,W.fore*.62).addScaledVector(vm,.07)),ne===`shield`?n.hand[0].quaternion.copy(n.fore[0].quaternion):(ne===`pair`?Cb(vm,a.off).applyQuaternion(this.qChest):vm.copy(this.bDir),zm(n.hand[0].quaternion,vm,Q))),n.hair&&(n.hair.visible=this.off.has(`helmet`)||!!n.bareHead),n.shirt&&i===0){let e=n.shirt.open||this.off.has(`chest`);for(let t of n.shirt.loose)t.visible=e;for(let t of n.shirt.fit)t.visible=!e}this.off.has(`pauldrons`)||(n.pauldron[i].position.set(o*(W.shoulderX+.012)+l,W.shoulderY+.03,-.5*l).applyMatrix4(this.mChest),n.pauldron[i].quaternion.copy(this.qChest).slerp(Tm.copy(n.upper[i].quaternion),.3))}let ae=0;if(this.mc2&&Fv.on){if(this.armPlan&&e.state===`attack`&&e.armed&&!this.bare){let n=Math.max(0,Math.min(1,(e.u-Fv.from)/(Fv.to-Fv.from))),r=n*n*(3-2*n);ae=t>0?Math.min(r,this.armKeep+t/Fv.in):r}else ae=t>0?Math.max(0,this.armKeep-t/Fv.out):this.armKeep;t>0&&(this.armKeep=ae)}if(this.mc2&&(this.mc2.own=ae),this.mc2&&(this.mc2.great=Uo.on&&!this.bare&&this.m.hold?.book===`great`),n.sword.quaternion.w!==1&&n.sword.quaternion.identity(),this.mc2&&(this.cmuBare(e)||this.mocap||this.fistRec(e)||this.mc2.great)&&!Ua.paused&&(this.mc2.apply({state:e.state,clip:e.clip,u:e.u,hitU:e.hitU,st:e.state===`kneel`?this.deadAt(e):e.st,touch:e.touch,hitDir:this.hitDir,prone:this.prone,lie:this.lieDead,shielded:e.shielded,armed:e.armed,x:n.root.position.x,z:n.root.position.z,yaw:e.yaw,hard:e.hard,aw:e.aw??0,aa:e.aa??0,ar:e.ar??0,cmu:e.cmu??-1,react:this.react},t,this.foe,this.off.has(`shield`),this.off.has(`pauldrons`)),lg.on&&this.foe?.gs&&this.foe.gsAim===`high`&&this.foe.shield&&!this.mc2.great&&this.mc2.w>0&&this.mc2.meetAt>0?mg(n,this.mc2,this.foe.shield,this.foe.x,this.foe.z,this.haK,t):this.haK.k=0,hg.on&&this.foe?.gs&&this.foe.gsAim===`thrust`&&this.foe.shield&&!this.mc2.great&&this.mc2.w>0&&this.mc2.meetAt>0?gg(n,this.mc2,this.foe.shield,this.taK,t):this.taK.k=0,q.on&&this.mc2.great&&this.mc2.w>0&&(this.mc2.now===`gsblk`||this.mc2.now===`gsblkI`||this.mc2.now===`gsimp`)?(Wh(n,this.mc2,this.gsM,t,this.foe?.x??0,this.foe?.z??0,!1),Wh(n,this.mc2,this.gsM,t,this.foe?.x??0,this.foe?.z??0,!0)):(this.gsM.on=!1,this.gsM.k=0,this.gsM.pk=0,this.gsM.fine.set(0,0,0),this.gsM.tr=-1),jh.on&&this.mc2.great&&this.mc2.w>0&&this.mc2.now.startsWith(`gs`)&&!ns(this.mc2.now)?Ig(n,this.mc2,this.goSt,t):(this.goSt.t.set(0,0,0),this.goSt.q.identity()),Nh.spotLate&&this.gsM.on&&this.gsM.pk>.5&&this.gsM.sh!=null&&((this.gsM.aim||this.gsM.last)===`right`||eg.on&&(this.gsM.aim||this.gsM.last)===`high`)&&this.mc2.great&&this.mc2.w>0&&this.mc2.now.startsWith(`gs`))){n.sword.updateWorldMatrix(!0,!1);let e=n.hold?.hi??1.3,t=this.gsM.spot.set(0,.14+(e-.14)*this.gsM.sh,0).applyMatrix4(n.sword.matrixWorld),r=(this.foe?.x??t.x)-t.x,i=(this.foe?.z??t.z)-t.z,a=Math.hypot(r,i),o=(this.gsM.aim||this.gsM.last)===`high`?Nh.spotOffHi:this.gsM.close?Nh.spotOff:Nh.spotOffBack;a>.001&&(t.x+=r/a*o,t.z+=i/a*o)}if(ey.on&&this.mc2?.now.startsWith(`cmu`)&&this.mc2.w>0&&Wy(n,this.mc2.w),Am.on&&(e.state===`down`||e.state===`kneel`)&&Hy(n),this.shakeShield(t),e.shielded&&!this.off.has(`shield`)&&(e.state===`down`||this.mc2?.now.startsWith(`cmu`)||Math.abs(this.sTurn)>.001)?this.shieldUp(e.state===`down`||!!this.mc2?.now.startsWith(`cmu`),t):this.sTurn=0,this.kicK=-1,this.kicHand=-1,$.on&&e.armed&&!this.bare&&n.hold?.grip!==`two`&&n.hold?.grip!==`pole`&&e.state!==`down`&&!this.override){let e=n.sword.parent,r=-1;for(;e&&r<0;)r=n.hand.indexOf(e),e=e.parent;this.kicHand=r,this.kicHold&&(this.kic.arm.identity(),this.kic.wrist.identity(),r=-1),r>=0&&M_(n,r,this.kic,t),this.kicK=r}let R=n.glint,oe=R.material;oe.opacity=e.warn,R.scale.setScalar(.01+e.warn*(e.heavy?.75:.45)*(.85+.15*Math.sin(o*40))),oe.color.setHex(e.heavy?16747068:16777215),t>0&&hf(n,t,this.off.has(`chest`))}keep(){for(let e of this.feet)e.ox=e.x,e.oz=e.z,e.oyaw=e.yaw,e.oby=e.by,e.opitch=e.pitch;this.odrop=this.drop,this.osway=this.sway}tick(e,t,n,r,i,a,o){let s=this.m,c=Math.cos(i),l=Math.sin(i),u=Math.hypot(e.vx,e.vz),d=e.vx*c-e.vz*l,f=.3-.1*Math.min(1,u/4.5),p=u>.01?e.vx/u:0,m=u>.01?e.vz/u:0,h=u>.01?Math.abs(d)/u:0,g=Uv.on&&e.state===`block`,_=Math.min(.42,u*f*.62)*(1-.28*h)*(g?Uv.len:1),v=[t.homeL,t.homeR],y=[0,0],b=[0,0],x=[0,0],S=[0,0],C=[0,0],w=[0,0],T=e.air>0,E=-1;for(let e=0;e<2;e++){let t=v[e],a=t[0],o=-(t[1]+zp);y[e]=n+a*c+o*l,b[e]=r-a*l+o*c,x[e]=i-t[2];let s=this.feet[e];if(!s.planted){E=e;continue}let d=s.x-y[e],f=s.z-b[e],h=Math.hypot(d,f),g=Math.abs(wb(s.yaw-x[e])),T=-(d*p+f*m);S[e]=(u>.35?Math.max(T/Math.max(_,.1),h/.5):h/.13)+g/.7,C[e]=T,w[e]=h}let D=(e,t,n)=>{let r=this.feet[e];this.slip.push(r.drift),r.planted=!1,r.fx=r.x,r.fz=r.z,r.fyaw=r.yaw,r.t=0,r.liftPitch=r.pitch,r.dur=t,r.h=n,E=e},O=(u>.35?f:.24)*(g?Uv.dur:1),k=Math.min(.2,.055+.03*u)*(g?Uv.lift:1),A=this.need[0]>this.need[1]?0:1,j=Zv.on&&(e.state===`down`||e.state===`attack`&&e.clip===`gkick`||e.state===`dodge`&&e.clip===`rise`&&e.u<tb);if(this.kFront!==void 0)this.feet[0].planted&&u>.6&&this.kFront>-.18&&this.kFront<-.11&&D(0,.1,.075);else if(j)for(let e=0;e<2;e++){let t=this.feet[e];t.planted||(t.planted=!0,t.t=1,t.by=0),t.x+=(y[e]-t.x)*1,t.z+=(b[e]-t.z)*1,t.yaw+=wb(x[e]-t.yaw)*1,t.sx=t.x,t.sz=t.z,t.drift=0}else if(T)for(let t=0;t<2;t++)this.feet[t].planted&&D(t,Math.max(.05,e.air),e.state===`dodge`?.2:.12);else if(E<0&&this.need[A]>.004&&w[A]>.1)D(A,Math.min(O,.2),k);else if(E>=0&&this.feet[1-E].planted&&this.need[1-E]>.05)D(1-E,Math.min(O,.18),k);else if(E<0){let e=S[0]>S[1]+.02||Math.abs(S[0]-S[1])<=.02&&this.lastLanded===1?0:1;(S[e]>=1||u>.35&&C[0]>.07&&C[1]>.07)&&D(e,O,k)}else{let e=1-E;this.feet[e].planted&&(u>3.2&&S[e]>=1.3||w[e]>.52)&&D(e,O,k)}for(let t=0;t<2;t++){let n=this.feet[t];if(n.planted)continue;n.t=Math.min(1,n.t+a/n.dur);let r=g&&n.t>=Uv.land,i=n.dur*(1-n.t),o=F(g?Math.min(1,n.t/Uv.land):n.t),s=r?n.x:y[t]+e.vx*i+p*_*.95,c=r?n.z:b[t]+e.vz*i+m*_*.95;r||(n.x=n.fx+(s-n.fx)*o,n.z=n.fz+(c-n.fz)*o),n.yaw=n.fyaw+wb(x[t]-n.fyaw)*o,n.t>=1&&(n.planted=!0,n.x=s,n.z=c,n.sx=s,n.sz=c,n.drift=0,n.pitch=0,n.by=0,this.lastLanded=t,this.onStep?.(s,c,u))}let M=this.feet[0].planted?this.feet[1].planted?0:-.028:.028;this.sway+=(M-this.sway)*Math.min(1,a*9),s.hips.position.set(t.hip[0]+this.sway,Math.max(this.floor,W.hipY+t.hip[1]-this.drop),-t.hip[2]),s.hips.rotation.set(-t.hipRot[1],-t.hipRot[0],-t.hipRot[2]),s.hips.updateMatrix();let N=-1;for(let e=0;e<2;e++){let t=this.feet[e],u=e===0?-1:1;if(e===1&&this.kFront!==void 0)continue;let d=t.x-n,f=t.z-r,p=t.yaw-i;if(Z.set(u*W.hipX,-W.hipDrop,0).applyMatrix4(s.hips.matrix),t.planted){Q.set(d*c-f*l,0,d*l+f*c);let n=0;for(;n<1.15&&Mv(Q,p,n,vm).distanceTo(Z)>Bp*.975;)n+=.06;o?t.pitch=n:(t.pitch+=(n-t.pitch)*Math.min(1,a*20),n>t.pitch+.25&&(t.pitch=n-.25)),Mv(Q,p,t.pitch,vm);let r=Z.y-vm.y,i=Math.hypot(Z.x-vm.x,Z.z-vm.z),s=i<Bp?r-Math.sqrt(Bp*Bp-i*i):.3;N=Math.max(N,Math.min(.3,s)),this.need[e]=s+this.drop}else{this.need[e]=0;let n=t.t;t.by=Math.sin(Math.PI*n)*t.h,t.pitch=t.liftPitch*(1-n)*(1-n)+.55*Math.sin(Math.PI*n)*(1-n)-.22*Math.sin(Math.PI*Math.min(1,Math.max(0,(n-.5)/.5)))}}N>0?this.drop=Math.min(.32,this.drop+(o?N:Math.min(N,a*5))):this.drop>0&&(this.drop-=Math.min(this.drop,N>-1?-N:1,a*.9)),this.maxDrop=Math.max(this.maxDrop,this.drop)}slipAll(){return[...this.slip,...this.feet.filter(e=>e.planted).map(e=>e.drift)]}nodes(e){return we(this.m,e)}};function Eb(e){let t=new Ra({canvas:e,antialias:!0,powerPreference:`high-performance`});return t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=2,t.toneMapping=7,t.toneMappingExposure=.95,t.outputColorSpace=Yt,t}function Db(e){try{let t=e.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`);return String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER)??``)}catch{return``}}function Ob(e){let t=e.toLowerCase();return/\barc\b|nvidia|geforce|quadro|radeon (rx|pro|r\d|hd)|\brx \d/.test(t)?!1:/swiftshader|llvmpipe|softpipe|software|microsoft basic/.test(t)||/intel|iris|\buhd\b|\bhd graphics/.test(t)||/radeon\(tm\) graphics|radeon graphics|vega \d+ graphics/.test(t)||/mali|adreno|powervr|immortalis|xclipse|videocore/.test(t)?!0:/apple/.test(t)?typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches:!1}function kb(){return{x:0,z:0,yaw:0,vx:0,vz:0,state:`free`,st:0,clip:``,u:0,locked:!0,dodgeR:0,dodgeF:0,warn:0,heavy:!1,hitU:0,hitKind:0,air:0,hard:!1,armed:!0,shielded:!0,limp:!1,guard:``}}var Ab=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2;function jb(e,t,n,r){let i=n?1:t,a=n?0:t*mn-mn;r.x=e.px+(e.x-e.px)*i,r.z=e.pz+(e.z-e.pz)*i,r.yaw=e.pyaw+Ab(e.yaw-e.pyaw)*i,r.vx=e.vx+e.kx,r.vz=e.vz+e.kz,r.state=e.state,r.st=Math.max(0,e.st+a),r.clip=e.state===`attack`&&e.atk?e.atk.clip:e.state===`dodge`&&e.rose?`rise`:e.state===`kneel`&&e.fell?`fall`:e.state===`feat`?e.featClip:``,r.armed=e.armed,r.shielded=e.has(`shield`),r.limp=e.wounds.leg,r.guard=e.guard,r.weight=e.wpn.time,r.touch=e.atk?.touch??.5,r.aw=e.atkWind,r.aa=e.atk?.active??0,r.ar=e.atkRec,r.u=e.phase(Math.max(-e.st,a)),r.locked=e.locked||!e.isPlayer;let o=Math.cos(r.yaw),s=Math.sin(r.yaw);if(r.dodgeR=e.dodgeX*o-e.dodgeZ*s,r.dodgeF=-e.dodgeX*s-e.dodgeZ*o,r.heavy=!!e.atk?.heavy||e.state===`charge`,r.hitU=e.state===`attack`?e.hitU:0,r.hitKind=e.hitKind,r.follow=e.state===`attack`?e.follow:0,r.air=0,r.hard=e.state===`hit`&&e.dur>.42,r.kickReel=e.kickReel,r.cmu=e.state===`down`?e.cmu:-1,e.state===`dodge`&&!(e.rose&&Zv.on)&&r.u>.12&&r.u<.62)r.air=(Sb-r.u)*e.dur;else if(e.state===`attack`&&e.atk?.spin){let t=e.atkWind*.5,n=e.atkWind+e.atk.active*.85;r.st>t&&r.st<n&&(r.air=n-r.st)}return r.warn=0,e.state===`attack`&&e.atk&&r.u<1?e.isPlayer?e.atk.heavy&&(r.warn=.8):r.warn=e.atk.heavy?.35+.65*r.u:Math.max(0,1-Math.abs(r.st-.14)/.14):e.state===`charge`&&(r.warn=Math.max(0,(e.chargeT-.25)/.15)*.8),r}var Mb=[{id:`missio`,fight:1,bout:`s1`,line:`rule.missio`,crowd:!0},{id:`mud`,fight:2,bout:`s3`,line:`rule.mud`},{id:`sword`,fight:3,bout:`s4`,line:`rule.sword`}],Nb=(e,t)=>t>0||!e?void 0:Mb.find(t=>t.bout===e),Pb=e=>Mb.find(t=>t.id===e),Fb={need:.6,most:1,hold:1.2},Ib={to:1.85,secs:75},Lb={x:2.6,z:.9,cut:.45,most:1.3,sink:.2,tilt:[-.25,.16]};function Rb(e){switch(e){case`missio`:return{id:e,used:0,spare(e){return this.used>=Fb.most||!(e.ovations>0||e.favour>=gt.full*Fb.need)?!1:(this.used++,e.spareHold=Fb.hold,!0)}};case`mud`:return{id:e,used:0,begin(e){e.mudScale=1},tick(e){e.mudScale=1+(Ib.to-1)*Math.min(1,Math.max(0,e.time-e.startedAt)/Ib.secs),this.used=+(e.mudScale>1.001)}};case`sword`:{let t=!1;return{id:e,used:0,begin(n){let r=n.p;r.armed=!1,r.disarmed=!0,r.dropX=Lb.x,r.dropZ=Lb.z,t=!1,n.events.push({type:`rule`,a:r,skill:e})},tick(e){!t&&e.p.armed&&(t=!0,e.p.disarmed=!1,this.used++)},steer(e,t,n){let r=e.p;if(r.armed||!t.armed||e.e2)return;let i=r.x-r.dropX,a=r.z-r.dropZ,o=Math.hypot(i,a);if(o<.3)return;let s=Math.min(Lb.most,o*Lb.cut)/o,c=r.dropX+i*s-t.x,l=r.dropZ+a*s-t.z,u=Math.hypot(c,l);u<.4||Math.hypot(r.x-t.x,r.z-t.z)<1.7||(t.wishX=c/u*n*1.05,t.wishZ=l/u*n*1.05)}}}}}var zb={hook:null};export{Iu as A,vp as C,Mu as D,Fu as E,Ua as F,Za as I,Ha as L,ou as M,yu as N,Lu as O,q as P,Gn as R,Vf as S,Du as T,Gm as _,Nb as a,up as b,Eb as c,Rv as d,Tb as f,Vv as g,Fv as h,Pb as i,vu as j,Ru as k,jb as l,$ as m,zb as n,kb as o,Mh as p,Rb as r,Db as s,Lb as t,Ob as u,ev as v,Cu as w,dp as x,fp as y};