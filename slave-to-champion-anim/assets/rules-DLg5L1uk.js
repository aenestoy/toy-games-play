import{$n as e,Aa as t,An as n,Ar as r,Ba as i,Bi as a,Bn as o,Br as s,Bt as c,Ca as l,Cn as u,Cr as d,Da as f,Dn as p,Dr as m,Ea as h,Er as g,Fa as _,Fi as v,Fn as y,Fr as b,G as x,Gn as S,Gr as C,Hi as w,Hr as T,Ia as E,Ii as D,In as O,Ir as k,Ji as ee,Jn as te,Jr as A,Kn as j,Kr as M,La as ne,Li as re,Ln as ie,Lr as ae,Lt as oe,M as se,Ma as ce,Mn as N,Mr as le,Na as ue,Nn as de,Nr as fe,O as pe,Oa as me,On as P,Or as F,Pa as he,Pn as ge,Qn as _e,Qr as ve,R as ye,Ra as be,Ri as xe,Rn as Se,Rr as Ce,Sa as we,Sr as Te,Ta as I,Tr as Ee,Tt as De,Un as Oe,Ur as ke,Va as Ae,Vi as je,Vn as Me,Vr as Ne,Wn as Pe,Wr as L,Wt as Fe,Xi as Ie,Xn as Le,Xr as Re,Y as R,Yi as ze,Yr as z,Z as Be,Zi as Ve,Zr as B,_ as He,_n as Ue,_r as We,aa as Ge,ai as Ke,an as V,b as qe,ba as Je,bn as Ye,br as Xe,bt as Ze,c as Qe,ca as $e,cr as et,d as tt,dn as nt,ei as rt,et as it,fn as at,fr as ot,ga as st,gn as ct,gr as lt,ha as ut,hn as dt,hr as ft,ia as pt,ii as mt,ir as ht,ja as gt,jn as _t,jr as vt,k as yt,ka as bt,kn as xt,kr as H,la as St,ln as Ct,lr as wt,ma as Tt,mn as Et,mr as Dt,n as Ot,na as kt,nr as At,oa as jt,or as Mt,p as Nt,pa as Pt,pr as Ft,qn as It,qr as Lt,r as Rt,ra as zt,rr as Bt,s as Vt,sa as Ht,sr as Ut,ta as Wt,u as Gt,ua as Kt,un as qt,ur as Jt,va as Yt,vn as Xt,vr as Zt,wa as Qt,wr as $t,x as en,xa as tn,xn as nn,xr as rn,yn as an,yr as on,yt as sn,za as cn,zn as ln,zr as un,zt as dn}from"./tepki-BAp-j0cc.js";function fn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},W={common:{diffuse:{value:new P(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F}},envmap:{envMap:{value:null},envMapRotation:{value:new F},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new P(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new P(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0},uvTransform:{value:new F}},sprite:{diffuse:{value:new P(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}}},mn={basic:{uniforms:be([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:be([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new P(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:be([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new P(0)},specular:{value:new P(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:be([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new P(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:be([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new P(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:be([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:be([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:be([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:be([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:be([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:be([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new F},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:be([W.common,W.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:be([W.lights,W.fog,{color:{value:new P(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};mn.physical={uniforms:be([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F},sheen:{value:0},sheenColor:{value:new P(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F},attenuationDistance:{value:0},attenuationColor:{value:new P(0)},specularColor:{value:new P(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var hn={r:0,b:0,g:0},gn=new H,_n=new F;_n.set(-1,0,0,0,1,0,0,0,1);function vn(e,t,n,i,a,o){let s=new P(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,o),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let a=m(n);a&&(a.isCubeTexture||a.mapping===306)?(u===void 0&&(u=new r(new an(1,1,1),new Ve({name:`BackgroundCubeMaterial`,uniforms:gt(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gn.makeRotationFromEuler(n.backgroundRotation)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(_n),u.material.toneMapped=xt.getTransfer(a.colorSpace)!==ze,(d!==a||f!==a.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new r(new M(2,2),new Ve({name:`BackgroundMaterial`,uniforms:gt(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=xt.getTransfer(a.colorSpace)!==ze,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(hn,E(e)),n.buffers.color.setClear(hn.r,hn.g,hn.b,r,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function yn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function bn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function xn(e,t,n,r){let a;function o(){if(a!==void 0)return a;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);a=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function c(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let u=n.precision===void 0?`highp`:n.precision,d=l(u);d!==u&&(i(`WebGLRenderer:`,u,`not supported, using`,d,`instead.`),u=d);let f=n.logarithmicDepthBuffer===!0,p=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&p===!1&&i(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function Sn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new C,s=new F,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cn=4,wn=6,Tn=20,En=256,Dn=new ke,On=new P,kn=null,An=0,jn=0,Mn=!1,Nn=new I,Pn=new I,Fn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Nn}=i;kn=this._renderer.getRenderTarget(),An=this._renderer.getActiveCubeFace(),jn=this._renderer.getActiveMipmapLevel(),Mn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(kn,An,jn),this._renderer.xr.enabled=Mn,e.scissorTest=!1,Rn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kn=this._renderer.getRenderTarget(),An=this._renderer.getActiveCubeFace(),jn=this._renderer.getActiveMipmapLevel(),Mn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:We,minFilter:We,generateMipmaps:!1,type:e,format:mt,colorSpace:Xe,depthBuffer:!1},i=Ln(t,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ln(t,n,r);let{_lodMax:e}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=In(e)),this._blurMaterial=Bn(e,t,n),this._ggxMaterial=zn(e,t,n)}return i}_compileMaterial(e){let t=new r(new nn,e);this._renderer.compile(t,Dn)}_sceneToCubeUV(e,t,n,i,a){let o=new L(90,1,t,n),s=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,d=l.toneMapping;l.getClearColor(On),l.toneMapping=0,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new r(new an,new vt({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let f=this._backgroundBox,p=f.material,m=!1,h=e.background;h?h.isColor&&(p.color.copy(h),e.background=null,m=!0):(p.color.copy(On),m=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(o.up.set(0,s[t],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x+c[t],a.y,a.z)):n===1?(o.up.set(0,0,s[t]),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y+c[t],a.z)):(o.up.set(0,s[t],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y,a.z+c[t]));let r=this._cubeSize;Rn(i,n*r,t>2?r:0,r,r),l.setRenderTarget(i),m&&l.render(f,o),l.render(e,o)}l.toneMapping=d,l.autoClear=u,e.background=h}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Rn(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Dn)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Cn?n-d+Cn:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Rn(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Dn),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Rn(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Dn)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];Rn(t,3*l*(r>this._lodMax-Cn?r-this._lodMax+Cn:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Dn)}};function In(e){let t=[],n=[],i=e,a=e-Cn+1+wn;for(let e=0;e<a;e++){let e=2**i;t.push(e);let a=1/(e-2),o=-a,s=1+a,c=[o,o,s,o,s,s,o,o,s,s,o,s],l=new Float32Array(108),u=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];l.set(r,18*e);for(let t=0;t<6;t++){let n=c[t*2]*2-1,r=c[t*2+1]*2-1;e===0?Pn.set(1,r,n):e===1?Pn.set(-n,1,-r):e===2?Pn.set(-n,r,1):e===3?Pn.set(-1,r,-n):e===4?Pn.set(-n,-1,r):Pn.set(n,r,-1),Pn.toArray(u,(e*6+t)*3)}}let d=new nn;d.setAttribute(`position`,new Ye(l,3)),d.setAttribute(`outputDirection`,new Ye(u,3)),n.push(new r(d,null)),i>Cn&&i--}return{lodMeshes:n,sizeLods:t}}function Ln(e,t,n){let r=new bt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Rn(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function zn(e,t,n){return new Ve({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:En,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Un(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bn(e,t,n){return new Ve({name:`SphericalGaussianBlur`,defines:{SAMPLES:Tn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Un(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vn(){return new Ve({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Un(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Hn(){return new Ve({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Un(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Un(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Wn=class extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new de(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new an(5,5,5),a=new Ve({name:`CubemapFromEquirect`,uniforms:gt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new r(i,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=We),new _t(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Gn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Wn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Fn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Fn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Kn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ae(`WebGLRenderer: `+e+` extension not supported.`),t}}}function qn(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Tt:Pt)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Jn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Yn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:he(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Xn(e,t,n){let r=new WeakMap,i=new h;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new O(h,p,m,u);g.type=te,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Qt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Zn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Qn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function $n(t,n,i,a,o,s){let c=new bt(n,i,{type:t,depthBuffer:o,stencilBuffer:s,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=new nn;d.setAttribute(`position`,new It([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new It([0,2,0,0,2,0],2));let f=new re({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new r(d,f),m=new ke(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){c.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(t){b=t,x=b.length>0&&b[0].isRenderPass===!0;let n=c.width,r=c.height;b.length>0&&l===null&&(l=new bt(n,r,{type:e,depthBuffer:!1,stencilBuffer:!1}),u=new bt(n,r,{type:e,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<b.length;e++){let t=b[e];t.setSize&&t.setSize(n,r)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(c),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=c,r=l;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===l?u:l))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},xt.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Qn[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var er=new $e,tr=new o(1,1),nr=new O,rr=new y,ir=new de,ar=[],or=[],sr=new Float32Array(16),cr=new Float32Array(9),lr=new Float32Array(4);function ur(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ar[i];if(a===void 0&&(a=new Float32Array(i),ar[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pr(e,t){let n=or[t];n===void 0&&(n=new Int32Array(t),or[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dr(n,t))return;e.uniform2fv(this.addr,t),fr(n,t)}}function gr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dr(n,t))return;e.uniform3fv(this.addr,t),fr(n,t)}}function _r(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dr(n,t))return;e.uniform4fv(this.addr,t),fr(n,t)}}function vr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fr(n,t)}else{if(dr(n,r))return;lr.set(r),e.uniformMatrix2fv(this.addr,!1,lr),fr(n,r)}}function yr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fr(n,t)}else{if(dr(n,r))return;cr.set(r),e.uniformMatrix3fv(this.addr,!1,cr),fr(n,r)}}function br(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fr(n,t)}else{if(dr(n,r))return;sr.set(r),e.uniformMatrix4fv(this.addr,!1,sr),fr(n,r)}}function xr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dr(n,t))return;e.uniform2iv(this.addr,t),fr(n,t)}}function Cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dr(n,t))return;e.uniform3iv(this.addr,t),fr(n,t)}}function wr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dr(n,t))return;e.uniform4iv(this.addr,t),fr(n,t)}}function Tr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dr(n,t))return;e.uniform2uiv(this.addr,t),fr(n,t)}}function Dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dr(n,t))return;e.uniform3uiv(this.addr,t),fr(n,t)}}function Or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dr(n,t))return;e.uniform4uiv(this.addr,t),fr(n,t)}}function kr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(tr.compareFunction=n.isReversedDepthBuffer()?518:515,a=tr):a=er,n.setTexture2D(t||a,i)}function Ar(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rr,i)}function jr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ir,i)}function Mr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||nr,i)}function Nr(e){switch(e){case 5126:return mr;case 35664:return hr;case 35665:return gr;case 35666:return _r;case 35674:return vr;case 35675:return yr;case 35676:return br;case 5124:case 35670:return xr;case 35667:case 35671:return Sr;case 35668:case 35672:return Cr;case 35669:case 35673:return wr;case 5125:return Tr;case 36294:return Er;case 36295:return Dr;case 36296:return Or;case 35678:case 36198:case 36298:case 36306:case 35682:return kr;case 35679:case 36299:case 36307:return Ar;case 35680:case 36300:case 36308:case 36293:return jr;case 36289:case 36303:case 36311:case 36292:return Mr}}function Pr(e,t){e.uniform1fv(this.addr,t)}function Fr(e,t){let n=ur(t,this.size,2);e.uniform2fv(this.addr,n)}function Ir(e,t){let n=ur(t,this.size,3);e.uniform3fv(this.addr,n)}function Lr(e,t){let n=ur(t,this.size,4);e.uniform4fv(this.addr,n)}function Rr(e,t){let n=ur(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function zr(e,t){let n=ur(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Br(e,t){let n=ur(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Vr(e,t){e.uniform1iv(this.addr,t)}function Hr(e,t){e.uniform2iv(this.addr,t)}function Ur(e,t){e.uniform3iv(this.addr,t)}function Wr(e,t){e.uniform4iv(this.addr,t)}function Gr(e,t){e.uniform1uiv(this.addr,t)}function Kr(e,t){e.uniform2uiv(this.addr,t)}function qr(e,t){e.uniform3uiv(this.addr,t)}function Jr(e,t){e.uniform4uiv(this.addr,t)}function Yr(e,t,n){let r=this.cache,i=t.length,a=pr(n,i);dr(r,a)||(e.uniform1iv(this.addr,a),fr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?tr:er;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Xr(e,t,n){let r=this.cache,i=t.length,a=pr(n,i);dr(r,a)||(e.uniform1iv(this.addr,a),fr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rr,a[e])}function Zr(e,t,n){let r=this.cache,i=t.length,a=pr(n,i);dr(r,a)||(e.uniform1iv(this.addr,a),fr(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ir,a[e])}function Qr(e,t,n){let r=this.cache,i=t.length,a=pr(n,i);dr(r,a)||(e.uniform1iv(this.addr,a),fr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||nr,a[e])}function $r(e){switch(e){case 5126:return Pr;case 35664:return Fr;case 35665:return Ir;case 35666:return Lr;case 35674:return Rr;case 35675:return zr;case 35676:return Br;case 5124:case 35670:return Vr;case 35667:case 35671:return Hr;case 35668:case 35672:return Ur;case 35669:case 35673:return Wr;case 5125:return Gr;case 36294:return Kr;case 36295:return qr;case 36296:return Jr;case 35678:case 36198:case 36298:case 36306:case 35682:return Yr;case 35679:case 36299:case 36307:return Xr;case 35680:case 36300:case 36308:case 36293:return Zr;case 36289:case 36303:case 36311:case 36292:return Qr}}var ei=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nr(t.type)}},ti=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$r(t.type)}},ni=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ri=/(\w+)(\])?(\[|\.)?/g;function ii(e,t){e.seq.push(t),e.map[t.id]=t}function ai(e,t,n){let r=e.name,i=r.length;for(ri.lastIndex=0;;){let a=ri.exec(r),o=ri.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ii(n,l===void 0?new ei(s,e,t):new ti(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ni(s),ii(n,e)),n=e}}}var oi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ai(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function si(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ci=37297,li=0;function ui(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var di=new F;function fi(e){xt._getMatrix(di,xt.workingColorSpace,e);let t=`mat3( ${di.elements.map(e=>e.toFixed(4))} )`;switch(xt.getTransfer(e)){case rn:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return i(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function pi(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ui(e.getShaderSource(t),r)}return i}function mi(e,t){let n=fi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var hi={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function gi(e,t){let n=hi[t];return n===void 0?(i(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var _i=new I;function vi(){return xt.getLuminanceCoefficients(_i),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_i.x.toFixed(4)}, ${_i.y.toFixed(4)}, ${_i.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function yi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Si).join(`
`)}function bi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function xi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Si(e){return e!==``}function Ci(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ti=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ei(e){return e.replace(Ti,Oi)}var Di=new Map;function Oi(e,t){let n=U[t];if(n===void 0){let e=Di.get(t);if(e!==void 0)n=U[e],i(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Ei(n)}var ki=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ai(e){return e.replace(ki,ji)}function ji(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Mi(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ni={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Pi(e){return Ni[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Fi={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Ii(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Fi[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Li={302:`ENVMAP_MODE_REFRACTION`};function Ri(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Li[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var zi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Bi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:zi[e.combine]||`ENVMAP_BLENDING_NONE`}function Vi(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Hi(e,t,n,r){let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=Pi(n),u=Ii(n),d=Ri(n),f=Bi(n),p=Vi(n),m=yi(n),h=bi(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Si).join(`
`),_.length>0&&(_+=`
`),v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Si).join(`
`),v.length>0&&(v+=`
`)):(_=[Mi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Si).join(`
`),v=[Mi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:gi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,mi(`linearToOutputTexel`,n.outputColorSpace),vi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Si).join(`
`)),s=Ei(s),s=Ci(s,n),s=wi(s,n),c=Ei(c),c=Ci(c,n),c=wi(c,n),s=Ai(s),c=Ai(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=si(a,a.VERTEX_SHADER,b),C=si(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,o=a.getShaderInfoLog(C)||``,s=n.trim(),c=r.trim(),l=o.trim(),u=!0,d=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(u=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=pi(a,S,`vertex`),n=pi(a,C,`fragment`);he(`WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+s+`
`+e+`
`+n)}}else s===``?(c===``||l===``)&&(d=!1):i(`WebGLProgram: Program Info Log:`,s);d&&(t.diagnostics={runnable:u,programLog:s,vertexShader:{log:c,prefix:_},fragmentShader:{log:l,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new oi(a,g),E=xi(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,ci)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=li++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var Ui=0,Wi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gi(e),t.set(e,n)),n}},Gi=class{constructor(e){this.id=Ui++,this.code=e,this.usedTimes=0}};function Ki(e){return e===1030||e===37490||e===36285}function qi(e,t,n,r,a,o){let s=new ot,c=new Wi,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p=r.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,d,g,_){let v=d.fog,y=g.geometry,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,x=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,S=t.get(a.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=m[a.type];a.precision!==null&&(p=r.getMaxPrecision(a.precision),p!==a.precision&&i(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0;y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3);let O,k,ee,te;if(w){let e=mn[w];O=e.vertexShader,k=e.fragmentShader}else{O=a.vertexShader,k=a.fragmentShader;let e=c.getVertexShaderStage(a),t=c.getFragmentShaderStage(a);c.update(a,e,t),ee=e.id,te=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=g.isInstancedMesh===!0,ne=g.isBatchedMesh===!0,re=!!a.map,ie=!!a.matcap,ae=!!S,oe=!!a.aoMap,se=!!a.lightMap,ce=!!a.bumpMap&&a.wireframe===!1,N=!!a.normalMap,le=!!a.displacementMap,ue=!!a.emissiveMap,de=!!a.metalnessMap,fe=!!a.roughnessMap,pe=a.anisotropy>0,me=a.clearcoat>0,P=a.dispersion>0,F=a.retroreflectivity>0,he=a.iridescence>0,ge=a.sheen>0,_e=a.transmission>0,ve=pe&&!!a.anisotropyMap,ye=me&&!!a.clearcoatMap,be=me&&!!a.clearcoatNormalMap,xe=me&&!!a.clearcoatRoughnessMap,Se=he&&!!a.iridescenceMap,Ce=he&&!!a.iridescenceThicknessMap,we=ge&&!!a.sheenColorMap,Te=ge&&!!a.sheenRoughnessMap,I=!!a.specularMap,Ee=!!a.specularColorMap,De=!!a.specularIntensityMap,Oe=_e&&!!a.transmissionMap,ke=_e&&!!a.thicknessMap,Ae=!!a.gradientMap,je=!!a.alphaMap,Me=a.alphaTest>0,Ne=!!a.alphaHash,Pe=!!a.extensions,L=0;a.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(L=e.toneMapping);let Fe={shaderID:w,shaderType:a.type,shaderName:a.name,vertexShader:O,fragmentShader:k,defines:a.defines,customVertexShaderID:ee,customFragmentShaderID:te,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&g._colorsTexture!==null,instancing:M,instancingColor:M&&g.instanceColor!==null,instancingMorph:M&&g.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&S.mapping,envMapCubeUVHeight:C,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:N,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:N&&a.normalMapType===1,normalMapTangentSpace:N&&a.normalMapType===0,packedNormalMap:N&&a.normalMapType===0&&Ki(a.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:ve,clearcoat:me,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,dispersion:P,retroreflection:F,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:I,specularColorMap:Ee,specularIntensityMap:De,transmission:_e,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:a.combine,mapUv:re&&h(a.map.channel),aoMapUv:oe&&h(a.aoMap.channel),lightMapUv:se&&h(a.lightMap.channel),bumpMapUv:ce&&h(a.bumpMap.channel),normalMapUv:N&&h(a.normalMap.channel),displacementMapUv:le&&h(a.displacementMap.channel),emissiveMapUv:ue&&h(a.emissiveMap.channel),metalnessMapUv:de&&h(a.metalnessMap.channel),roughnessMapUv:fe&&h(a.roughnessMap.channel),anisotropyMapUv:ve&&h(a.anisotropyMap.channel),clearcoatMapUv:ye&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:be&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:we&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Te&&h(a.sheenRoughnessMap.channel),specularMapUv:I&&h(a.specularMap.channel),specularColorMapUv:Ee&&h(a.specularColorMap.channel),specularIntensityMapUv:De&&h(a.specularIntensityMap.channel),transmissionMapUv:Oe&&h(a.transmissionMap.channel),thicknessMapUv:ke&&h(a.thicknessMap.channel),alphaMapUv:je&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(N||pe),vertexNormals:!!y.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!y.attributes.uv&&(re||je),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||y.attributes.normal===void 0&&N===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:_.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:re&&a.map.isVideoTexture===!0&&xt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&a.emissiveMap.isVideoTexture===!0&&xt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Pe&&a.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&a.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=mn[t];n=ut.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r=d.get(n);return r===void 0?(r=new Hi(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function Ji(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Yi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Yi),r.length>1&&r.sort(t||Xi),i.length>1&&i.sort(t||Xi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Qi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Zi,e.set(t,[i])):n>=r.length?(i=new Zi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function $i(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new P};break;case`SpotLight`:n={position:new I,direction:new I,color:new P,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new P,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new P,groundColor:new P};break;case`RectAreaLight`:n={color:new P,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function ea(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ta=0;function na(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ra(e){let t=new $i,n=ea(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new I);let i=new I,a=new H,o=new H;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(na);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ta++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ia(e){let t=new ra(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function aa(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ia(e),t.set(n,[a])):r>=i.length?(a=new ia(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var oa=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sa=`uniform sampler2D shadow_pass;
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
}`,ca=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],la=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],ua=new H,da=new I,fa=new I;function pa(t,n,a){let s=new Le,c=new Qt,l=new Qt,u=new h,d=new le,f=new fe,p={},m=a.maxTextureSize,g={0:1,1:0,2:2},_=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:oa,fragmentShader:sa}),y=_.clone();y.defines.HORIZONTAL_PASS=1;let b=new nn;b.setAttribute(`position`,new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new r(b,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(n,r,a){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||n.length===0)return;this.type===2&&(i(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),h=t.state;h.setBlending(0),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=C!==this.type;g&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let d=0,f=n.length;d<f;d++){let f=n[d],p=f.shadow;if(p===void 0){i(`WebGLShadowMap:`,f,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;c.copy(p.mapSize);let _=p.getFrameExtents();c.multiply(_),l.copy(p.mapSize),(c.x>m||c.y>m)&&(c.x>m&&(l.x=Math.floor(m/_.x),c.x=l.x*_.x,p.mapSize.x=l.x),c.y>m&&(l.y=Math.floor(m/_.y),c.y=l.y*_.y,p.mapSize.y=l.y));let y=t.state.buffers.depth.getReversed();if(p.camera._reversedDepth=y,p.map===null||g===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(f.isPointLight){i(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new bt(c.x,c.y,{format:v,type:e,minFilter:We,magFilter:We,generateMipmaps:!1}),p.map.texture.name=f.name+`.shadowMap`,p.map.depthTexture=new o(c.x,c.y,te),p.map.depthTexture.name=f.name+`.shadowMapDepth`,p.map.depthTexture.format=Se,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=Ce,p.map.depthTexture.magFilter=Ce}else f.isPointLight?(p.map=new Wn(c.x),p.map.depthTexture=new N(c.x,Je)):(p.map=new bt(c.x,c.y),p.map.depthTexture=new o(c.x,c.y,Je)),p.map.depthTexture.name=f.name+`.shadowMap`,p.map.depthTexture.format=Se,this.type===1?(p.map.depthTexture.compareFunction=y?518:515,p.map.depthTexture.minFilter=We,p.map.depthTexture.magFilter=We):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=Ce,p.map.depthTexture.magFilter=Ce);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==c.x||p.map.height!==c.y)&&p.map.setSize(c.x,c.y);let b=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();f.isPointLight!==!0&&p.updateMatrices(f,a);for(let e=0;e<b;e++){let n=p.getCamera(e);if(f.isPointLight){let t=p.camera,n=p.matrix,r=f.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),da.setFromMatrixPosition(f.matrixWorld),t.position.copy(da),fa.copy(t.position),fa.add(ca[e]),t.up.copy(la[e]),t.lookAt(fa),t.updateMatrixWorld(),n.makeTranslation(-da.x,-da.y,-da.z),ua.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ua,t.coordinateSystem,t.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)t.setRenderTarget(p.map,e),t.clear();else{e===0&&(t.setRenderTarget(p.map),t.clear());let n=p.getViewport(e);u.set(l.x*n.x,l.y*n.y,l.x*n.z,l.y*n.w),h.viewport(u)}s=p.getFrustum(e),E(r,a,n,f,this.type)}p.isPointLightShadow!==!0&&this.type===3&&w(p,a),p.needsUpdate=!1}C=this.type,S.needsUpdate=!1,t.setRenderTarget(d,f,p)};function w(r,i){let a=n.update(x);_.defines.VSM_SAMPLES!==r.blurSamples&&(_.defines.VSM_SAMPLES=r.blurSamples,y.defines.VSM_SAMPLES=r.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),r.mapPass===null?r.mapPass=new bt(c.x,c.y,{format:v,type:e}):(r.mapPass.width!==r.map.width||r.mapPass.height!==r.map.height)&&r.mapPass.setSize(r.map.width,r.map.height),_.uniforms.shadow_pass.value=r.map.depthTexture,_.uniforms.resolution.value.set(r.map.width,r.map.height),_.uniforms.radius.value=r.radius,t.setRenderTarget(r.mapPass),t.clear(),t.renderBufferDirect(i,null,a,_,x,null),y.uniforms.shadow_pass.value=r.mapPass.texture,y.uniforms.resolution.value.set(r.map.width,r.map.height),y.uniforms.radius.value=r.radius,t.setRenderTarget(r.map),t.clear(),t.renderBufferDirect(i,null,a,y,x,null)}function T(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?f:d,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function E(e,r,i,a,o){if(e.visible===!1)return;if(e.layers.test(r.layers)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&o===3)&&(!e.frustumCulled||e.intersectsFrustum(s))){e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,e.matrixWorld);let s=n.update(e),c=e.material;if(Array.isArray(c)){let n=s.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=c[u.materialIndex];if(d&&d.visible){let n=T(e,d,a,o);e.onBeforeShadow(t,e,r,i,s,n,u),t.renderBufferDirect(i,null,s,n,e,u),e.onAfterShadow(t,e,r,i,s,n,u)}}}else if(c.visible){let n=T(e,c,a,o);e.onBeforeShadow(t,e,r,i,s,n,null),t.renderBufferDirect(i,null,s,n,e,null),e.onAfterShadow(t,e,r,i,s,n,null)}}let c=e.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,i,a,o)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ma(e,t){function n(){let t=!1,n=new h,r=null,i=new h(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?fe(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=w[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?fe(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,T=null,E=new P(0,0,0),D=0,O=!1,k=null,ee=null,te=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,re=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),ne=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(ie)[1]),ne=re>=1);let ae=null,oe={},se=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),N=new h().fromArray(se),le=new h().fromArray(ce);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),fe(e.DEPTH_TEST),o.setFunc(3),xe(!1),Se(1),fe(e.CULL_FACE),ye(0);function fe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function pe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function me(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function F(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ge(t){return g!==t&&(e.useProgram(t),g=t,!0)}let _e={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};_e[103]=e.MIN,_e[104]=e.MAX;let ve={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ye(t,n,r,i,a,o,s,c,l,u){if(t===0){_===!0&&(pe(e.BLEND),_=!1);return}if(_===!1&&(fe(e.BLEND),_=!0),t!==5){if(t!==v||u!==O){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:he(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:he(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:he(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:he(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,T=null,E.set(0,0,0),D=0,v=t,O=u}return}a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(_e[n],_e[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==T)&&(e.blendFuncSeparate(ve[r],ve[i],ve[o],ve[s]),b=r,x=i,C=o,T=s),(c.equals(E)===!1||l!==D)&&(e.blendColor(c.r,c.g,c.b,l),E.copy(c),D=l),v=t,O=!1}function be(t,n){t.side===2?pe(e.CULL_FACE):fe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),xe(r),t.blending===1&&t.transparent===!1?ye(0):ye(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),we(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(t){k!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),k=t)}function Se(t){t===0?pe(e.CULL_FACE):(fe(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function Ce(t){t!==te&&(ne&&e.lineWidth(t),te=t)}function we(t,n,r){t?(fe(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):pe(e.POLYGON_OFFSET_FILL)}function Te(t){t?fe(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function I(t){t===void 0&&(t=e.TEXTURE0+M-1),ae!==t&&(e.activeTexture(t),ae=t)}function Ee(t,n,r){r===void 0&&(r=ae===null?e.TEXTURE0+M-1:ae);let i=oe[r];i===void 0&&(i={type:void 0,texture:void 0},oe[r]=i),(i.type!==t||i.texture!==n)&&(ae!==r&&(e.activeTexture(r),ae=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function De(){let t=oe[ae];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){he(`WebGLState:`,e)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(e){he(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){he(`WebGLState:`,e)}}function je(){try{e.texSubImage3D(...arguments)}catch(e){he(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(e){he(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(e){he(`WebGLState:`,e)}}function Pe(){try{e.texStorage2D(...arguments)}catch(e){he(`WebGLState:`,e)}}function L(){try{e.texStorage3D(...arguments)}catch(e){he(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){he(`WebGLState:`,e)}}function Ie(){try{e.texImage3D(...arguments)}catch(e){he(`WebGLState:`,e)}}function Le(t){return d[t]===void 0?e.getParameter(t):d[t]}function Re(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function R(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))}function ze(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function z(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Be(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ae=null,oe={},f={},p=new WeakMap,m=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,T=null,E=new P(0,0,0),D=0,O=!1,k=null,ee=null,te=null,A=null,j=null,N.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:fe,disable:pe,bindFramebuffer:me,drawBuffers:F,useProgram:ge,setBlending:ye,setMaterial:be,setFlipSided:xe,setCullFace:Se,setLineWidth:Ce,setPolygonOffset:we,setScissorTest:Te,activeTexture:I,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:Fe,texImage3D:Ie,pixelStorei:Re,getParameter:Le,updateUBOMapping:z,uniformBlockBinding:Be,texStorage2D:Pe,texStorage3D:L,texSubImage2D:Ae,texSubImage3D:je,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:R,viewport:ze,reset:Ve}}function ha(e,t,n,r,a,o,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Qt,f=new WeakMap,m=new Set,h,g=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):ue(`canvas`)}function b(e,t,n){let r=1,a=Ne(e);if((a.width>n||a.height>n)&&(r=n/Math.max(a.width,a.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*a.width),o=Math.floor(r*a.height);h===void 0&&(h=y(n,o));let s=t?y(n,o):h;return s.width=n,s.height=o,s.getContext(`2d`).drawImage(e,0,0,n,o),i(`WebGLRenderer: Texture has been resized from (`+a.width+`x`+a.height+`) to (`+n+`x`+o+`).`),s}return`data`in e&&i(`WebGLRenderer: Image in DataTexture is too big (`+a.width+`x`+a.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,a,o,s,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];i(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;o&&(l=t.get(`EXT_texture_norm16`),l||i(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),r===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?rn:xt.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,i(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),k(t),t.isVideoTexture&&f.delete(t),t.isHTMLTexture&&m.delete(t)}function O(e){let t=e.target;t.removeEventListener(`dispose`,O),te(t)}function k(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],c.memory.textures--}function te(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),r.remove(i[t])}r.remove(t)}let A=0;function j(){A=0}function M(){return A}function ne(e){A=e}function re(){let e=A;return e>=a.maxTextures&&i(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),A+=1,e}function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,a){let o=r.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&o.__version!==t.version){let e=t.image;if(e===null)i(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)i(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(o,t,a);return}}else t.isExternalTexture&&(o.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,o.__webglTexture,e.TEXTURE0+a)}function se(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){ge(a,t,i);return}t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){ge(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function N(t,i){let a=r.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){_e(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[je]:e.REPEAT,[p]:e.CLAMP_TO_EDGE,[ae]:e.MIRRORED_REPEAT},de={[Ce]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[un]:e.NEAREST_MIPMAP_LINEAR,[We]:e.LINEAR,[on]:e.LINEAR_MIPMAP_NEAREST,[Zt]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,o){if(o.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(o.magFilter===1006||o.magFilter===1007||o.magFilter===1005||o.magFilter===1008||o.minFilter===1006||o.minFilter===1007||o.minFilter===1005||o.minFilter===1008)&&i(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,le[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[o.minFilter]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,a.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=ie(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function P(e,t,n){return Math.floor(Math.floor(e/n)/t)}function F(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=P(n.start,r.width,4),c=P(t.start,r.width,4);n.start<=i+1&&a===c&&P(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=me(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=xt.getPrimaries(xt.workingColorSpace),r=s.colorSpace===``?null:xt.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=b(s.image,!1,a.maxTextureSize);t=Me(s,t);let r=o.convert(s.format,s.colorSpace),p=o.convert(s.type),h=w(s.internalFormat,r,p,s.normalized,s.colorSpace,s.isVideoTexture);pe(l,s);let g,v=s.mipmaps,y=s.isVideoTexture!==!0,C=f.__version===void 0||u===!0,D=d.dataReady,O=E(s,t);if(s.isDepthTexture)h=T(s.format===ln,s.type),C&&(y?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,null));else if(s.isDataTexture){if(v.length>0){y&&C&&n.texStorage2D(e.TEXTURE_2D,O,h,v[0].width,v[0].height);for(let t=0,i=v.length;t<i;t++)g=v[t],y?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data);s.generateMipmaps=!1}else y?(C&&n.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height),D&&F(s,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){y&&C&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,h,v[0].width,v[0].height,t.depth);for(let a=0,o=v.length;a<o;a++)if(g=v[a],s.format!==1023){if(r!==null){if(y){if(D){if(s.layerUpdates.size>0){let t=_(g.width,g.height,s.format,s.type);for(let i of s.layerUpdates){let o=g.data.subarray(i*t/g.data.BYTES_PER_ELEMENT,(i+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,i,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,g.data,0,0)}else i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,r,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,r,p,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{y&&C&&n.texStorage2D(e.TEXTURE_2D,O,h,v[0].width,v[0].height);for(let t=0,a=v.length;t<a;t++)g=v[t],s.format===1023?y?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data):r===null?i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(y){if(C&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,h,t.width,t.height,t.depth),D){if(s.layerUpdates.size>0){let i=_(t.width,t.height,s.format,s.type);for(let a of s.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,p,t.data)}else if(s.isData3DTexture)y?(C&&n.texStorage3D(e.TEXTURE_3D,O,h,t.width,t.height,t.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,p,t.data);else if(s.isFramebufferTexture){if(C){if(y)n.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<O;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),m.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&C){let t=Ne(v[0]);n.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height)}for(let t=0,i=v.length;t<i;t++)g=v[t],y?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,g):n.texImage2D(e.TEXTURE_2D,t,h,r,p,g);s.generateMipmaps=!1}else if(y){if(C){let r=Ne(t);n.texStorage2D(e.TEXTURE_2D,O,h,r.width,r.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,p,t);x(s)&&S(l),f.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function _e(t,s,c){if(s.image.length!==6)return;let l=me(t,s),u=s.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=xt.getPrimaries(xt.workingColorSpace),r=s.colorSpace===``?null:xt.getPrimaries(s.colorSpace),f=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=s.isCompressedTexture||s.image[0].isCompressedTexture,m=s.image[0]&&s.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=b(s.image[e],!0,a.maxCubemapSize):h[e]=m?s.image[e].image:s.image[e],h[e]=Me(s,h[e]);let g=h[0],_=o.convert(s.format,s.colorSpace),v=o.convert(s.type),y=w(s.internalFormat,_,v,s.normalized,s.colorSpace),C=s.isVideoTexture!==!0,T=d.__version===void 0||l===!0,D=u.dataReady,O=E(s,g);pe(e.TEXTURE_CUBE_MAP,s);let k;if(p){C&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,y,g.width,g.height);for(let t=0;t<6;t++){k=h[t].mipmaps;for(let r=0;r<k.length;r++){let a=k[r];s.format===1023?C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,v,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,_,v,a.data):_===null?i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,a.data)}}}else{if(k=s.mipmaps,C&&T){k.length>0&&O++;let t=Ne(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<k.length;r++){let i=k[r];C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}x(s)&&S(e.TEXTURE_CUBE_MAP),d.__version=u.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function ve(t,i,a,s,c,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=w(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,Oe(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),c=o.convert(a.type),u=w(a.internalFormat,s,c,a.normalized,a.colorSpace);ke(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let s=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);if(c.__renderTarget=i,(!c.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),s){if(c.__webglInit===void 0&&(c.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,D)),c.__webglTexture===void 0){c.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=o.convert(i.depthTexture.format),r=o.convert(i.depthTexture.type),a;i.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,a,i.width,i.height,0,t,r,null)}}else oe(i.depthTexture,0);let u=c.__webglTexture,d=Oe(i),f=s?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ke(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ke(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)}function we(t){let i=t.texture,a=r.get(t),s=r.get(i);t.addEventListener(`dispose`,O);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,c.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&ke(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=w(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)&&S(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),pe(c,o),ve(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),x(o)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),pe(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)&&S(r),n.unbindTexture()}t.depthBuffer&&xe(t)}function Te(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}}let I=[],Ee=[];function De(t){if(t.samples>0){if(ke(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(I.length=0,Ee.length=0,I.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(I.push(c),Ee.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ee)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,I))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Oe(e){return Math.min(a.maxSamples,e.samples)}function ke(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xt.getTransfer(n)===`srgb`?(r!==1023||a!==1009)&&i(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):he(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=re,this.resetTextureUnits=j,this.getTextureUnits=M,this.setTextureUnits=ne,this.setTexture2D=oe,this.setTexture2DArray=se,this.setTexture3D=ce,this.setTextureCube=N,this.rebindTextures=Se,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ke,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function ga(e,t){function n(n,r=``){let i,a=xt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var _a=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,va=`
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

}`,ya=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new S(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ve({vertexShader:_a,fragmentShader:va,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new r(new M(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ba=class extends Pe{constructor(e,n){super();let r=this,a=null,s=1,c=null,l=`local-floor`,u=1,d=null,f=null,p=null,m=null,g=null,_=null,v=typeof XRWebGLBinding<`u`,y=new ya,b={},x=n.getContextAttributes(),C=null,w=null,T=[],E=[],D=new Qt,O=null,k=null,ee=new L;ee.viewport=new h;let te=new L;te.viewport=new h;let A=[ee,te],j=new ct,M=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let n=T[e];return n===void 0&&(n=new t,T[e]=n),n.getTargetRaySpace()},this.getControllerGrip=function(e){let n=T[e];return n===void 0&&(n=new t,T[e]=n),n.getGripSpace()},this.getHand=function(e){let n=T[e];return n===void 0&&(n=new t,T[e]=n),n.getHandSpace()};function re(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||c),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){a.removeEventListener(`select`,re),a.removeEventListener(`selectstart`,re),a.removeEventListener(`selectend`,re),a.removeEventListener(`squeeze`,re),a.removeEventListener(`squeezestart`,re),a.removeEventListener(`squeezeend`,re),a.removeEventListener(`end`,ie),a.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}M=null,ne=null,y.reset();for(let e in b)delete b[e];if(e.setRenderTarget(C),g=null,m=null,p=null,a=null,w=null,fe.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){s=e,r.isPresenting===!0&&i(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){l=e,r.isPresenting===!0&&i(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?g:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(a,n)),p},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(t){if(a=t,a!==null){if(C=e.getRenderTarget(),a.addEventListener(`select`,re),a.addEventListener(`selectstart`,re),a.addEventListener(`selectend`,re),a.addEventListener(`squeeze`,re),a.addEventListener(`squeezestart`,re),a.addEventListener(`squeezeend`,re),a.addEventListener(`end`,ie),a.addEventListener(`inputsourceschange`,ae),x.xrCompatible!==!0&&await n.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),v&&`createProjectionLayer`in XRWebGLBinding.prototype){let t=null,r=null,i=null;x.depth&&(i=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,t=x.stencil?ln:Se,r=x.stencil?Yt:Je);let c={colorFormat:n.RGBA8,depthFormat:i,scaleFactor:s};p=this.getBinding(),m=p.createProjectionLayer(c),a.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),w=new bt(m.textureWidth,m.textureHeight,{format:mt,type:st,depthTexture:new o(m.textureWidth,m.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,t),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let t={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(a,n,t),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new bt(g.framebufferWidth,g.framebufferHeight,{format:mt,type:st,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(u),d=null,c=await a.requestReferenceSpace(l),fe.setContext(a),fe.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}let oe=new I,se=new I;function ce(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(a===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),j.near=te.near=ee.near=t,j.far=te.far=ee.far=n,(M!==j.near||ne!==j.far)&&(a.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,ne=j.far),j.layers.mask=e.layers.mask|6,ee.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let r=e.parent,i=j.cameras;N(j,r);for(let e=0;e<i.length;e++)N(i[e],r);i.length===2?ce(j,ee,te):j.projectionMatrix.copy(ee.projectionMatrix),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),le(e,j,r)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(m!==null||g!==null)return u},this.setFoveation=function(e){u=e,m!==null&&(m.fixedFoveation=e),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(j)},this.getCameraTexture=function(e){return b[e]};let ue=null;function de(t,n){if(f=n.getViewerPose(d||c),_=n,f!==null){let t=f.views;g!==null&&(e.setRenderTargetFramebuffer(w,g.framebuffer),e.setRenderTarget(w));let n=!1;t.length!==j.cameras.length&&(j.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(g!==null)a=g.getViewport(i);else{let t=p.getViewSubImage(m,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let o=A[r];o===void 0&&(o=new L,o.layers.enable(r),o.viewport=new h,A[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),n===!0&&j.cameras.push(o)}let i=a.enabledFeatures;if(i&&i.includes(`depth-sensing`)&&a.depthUsage==`gpu-optimized`&&v){p=r.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&y.init(e,a.renderState)}if(i&&i.includes(`camera-access`)&&v){e.state.unbindTexture(),p=r.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new S,b[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=E[e],r=T[e];t!==null&&r!==void 0&&r.update(t,n,d||c)}ue&&ue(t,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),_=null}let fe=new fn;fe.setAnimationLoop(de),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},xa=new H,Sa=new F;Sa.set(-1,0,0,0,1,0,0,0,1);function Ca(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,E(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(xa.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Sa),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function wa(e,t,n,r){let a={},o={},s=[],c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function u(e,n){let i=a[e.id];i===void 0&&(_(e),i=d(e),a[e.id]=i,e.addEventListener(`dispose`,y));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;o[e.id]!==c&&(p(e),o[e.id]=c)}function d(t){let n=f();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function f(){for(let e=0;e<c;e++)if(s.indexOf(e)===-1)return s.push(e),e;return he(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function p(t){let n=a[t.id],r=t.uniforms,i=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)m(t[n],e,n,i);else m(t,e,0,i)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(t,n,r,i){if(g(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=v(i);h(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else h(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function h(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function g(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function _(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=v(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function v(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?i(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):i(`WebGLRenderer: Unsupported uniform value type.`,e),t}function y(t){let n=t.target;n.removeEventListener(`dispose`,y);let r=s.indexOf(n.__bindingPointIndex);s.splice(r,1),e.deleteBuffer(a[n.id]),delete a[n.id],delete o[n.id]}function b(){for(let t in a)e.deleteBuffer(a[t]);s=[],a={},o={}}return{bind:l,update:u,dispose:b}}var Ta=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ea=null;function Da(){return Ea===null&&(Ea=new ie(Ta,16,16,v,e),Ea.name=`DFG_LUT`,Ea.minFilter=We,Ea.magFilter=We,Ea.wrapS=p,Ea.wrapT=p,Ea.generateMipmaps=!1,Ea.needsUpdate=!0),Ea}var Oa=class{constructor(t={}){let{canvas:n=ce(),context:r=null,depth:o=!0,stencil:s=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:_=st}=t;this.isWebGLRenderer=!0;let v;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=r.getContextAttributes().alpha}else v=c;let y=_,b=new Set([Ke,D,a]),x=new Set([st,Je,l,Yt,tn,we]),S=new Uint32Array(4),C=new Int32Array(4),w=new I,T=null,E=null,O=[],k=[],te=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,re=null,ie=null,ae=null;this._outputColorSpace=ee;let oe=0,se=0,N=null,le=-1,ue=null,de=new h,fe=new h,pe=null,F=new P(0),ge=0,_e=n.width,ve=n.height,ye=1,be=null,xe=null,Se=new h(0,0,_e,ve),Ce=new h(0,0,_e,ve),Te=!1,Ee=new Le,De=!1,Oe=!1,ke=new H,Ae=new I,je=new h,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return N===null?ye:1}let L=r;function Fe(e,t){return n.getContext(e,t)}let Ie,Re,R,ze,z,Be,Ve,B,He,Ue,We,Ge,V,qe,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt;try{let e={alpha:!0,depth:o,stencil:s,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r186`),n.addEventListener(`webglcontextlost`,ot,!1),n.addEventListener(`webglcontextrestored`,ct,!1),n.addEventListener(`webglcontextcreationerror`,lt,!1),L===null){let t=`webgl2`;if(L=Fe(t,e),L===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw n.removeEventListener(`webglcontextlost`,ot,!1),n.removeEventListener(`webglcontextrestored`,ct,!1),n.removeEventListener(`webglcontextcreationerror`,lt,!1),he(`WebGLRenderer: `+e.message),e}function it(){Ie=new Kn(L),Ie.init(),tt=new ga(L,Ie),Re=new xn(L,Ie,t,tt),R=new ma(L,Ie),Re.reversedDepthBuffer&&g&&R.buffers.depth.setReversed(!0),re=L.createFramebuffer(),ie=L.createFramebuffer(),ae=L.createFramebuffer(),ze=new Yn(L),z=new Ji,Be=new ha(L,Ie,R,z,Re,tt,ze),Ve=new Gn(A),B=new pn(L),nt=new yn(L,B),He=new qn(L,B,ze,nt),Ue=new Zn(L,He,B,nt,ze),Qe=new Xn(L,Re,Be),Ye=new Sn(z),We=new qi(A,Ve,Ie,Re,nt,Ye),Ge=new Ca(A,z),V=new Qi,qe=new aa(Ie),Ze=new vn(A,Ve,R,Ue,v,d),Xe=new pa(A,Ue,Re),rt=new wa(L,ze,Re,R),$e=new bn(L,Ie,ze),et=new Jn(L,Ie,ze),ze.programs=We.programs,A.capabilities=Re,A.extensions=Ie,A.properties=z,A.renderLists=V,A.shadowMap=Xe,A.state=R,A.info=ze}y!==1009&&(te=new $n(y,n.width,n.height,u,o,s));let at=new ba(A,L);this.xr=at,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,t,r=!0){if(at.isPresenting){i(`WebGLRenderer: Can't change size while VR device is presenting.`);return}_e=e,ve=t,n.width=Math.floor(e*ye),n.height=Math.floor(t*ye),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),te!==null&&te.setSize(n.width,n.height),this.setViewport(0,0,e,t)},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,t,r){_e=e,ve=t,ye=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(y===1009){he(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){i(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),R.viewport(de.copy(Se).multiplyScalar(ye).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.scissor(fe.copy(Ce).multiplyScalar(ye).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){R.setScissorTest(Te=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=b.has(t)}if(e){let e=N.texture.type,t=x.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,L.clearBufferuiv(L.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,L.clearBufferiv(L.COLOR,0,C))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,ot,!1),n.removeEventListener(`webglcontextrestored`,ct,!1),n.removeEventListener(`webglcontextcreationerror`,lt,!1),Ze.dispose(),V.dispose(),qe.dispose(),z.dispose(),Ve.dispose(),Ue.dispose(),nt.dispose(),rt.dispose(),We.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,gt),at.removeEventListener(`sessionend`,_t),vt.stop()};function ot(e){e.preventDefault(),ne(`WebGLRenderer: Context Lost.`),j=!0}function ct(){ne(`WebGLRenderer: Context Restored.`),j=!1;let e=ze.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;it(),ze.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function lt(e){he(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),z.remove(e)}function ft(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=B.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?B.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),De===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),E=qe.get(n),E.init(t),k.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),M!==null&&M.updateLights(E.state.lightsArray),Oe=this.localClippingEnabled,De=Ye.init(this.clippingPlanes,Oe),De===!0&&Ye.setGlobalState(this.clippingPlanes,t),M!==null&&Xe.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),E=k.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new fn;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,at.setAnimationLoop(e),e===null?vt.stop():vt.start()},at.addEventListener(`sessionstart`,gt),at.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){he(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=te!==null&&(N===null||n)&&te.begin(A,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,N),E=qe.get(e,k.length),E.init(t),E.state.textureUnits=Be.getTextureUnits(),k.push(E),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ee.setFromProjectionMatrix(ke,me,t.reversedDepth),Oe=this.localClippingEnabled,De=Ye.init(this.clippingPlanes,Oe),T=V.get(e,O.length),T.init(),O.push(T),at.enabled===!0&&at.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,A.sortObjects)}yt(e,t,0,A.sortObjects),T.finish(),M!==null&&M.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(be,xe),Ne=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ne&&Ze.addToRenderList(T,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),De===!0&&Ye.beginShadows();let i=E.state.shadowsArray;if(Xe.render(i,e,t),De===!0&&Ye.endShadows(),(r&&te.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ct(n,r,e,a)}Ne&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(T,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),Ne&&Ze.render(e),St(T,e,t)}N!==null&&se===0&&(Be.updateMultisampleRenderTarget(N),Be.updateRenderTargetMipmap(N)),r&&te.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),nt.resetDefaultState(),le=-1,ue=null,k.pop(),k.length>0?(E=k[k.length-1],Be.setTextureUnits(E.state.textureUnits),De===!0&&Ye.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,O.pop(),T=O.length>0?O[O.length-1]:null,M!==null&&M.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)E.pushLightProbeGrid(e);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Ee)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ue.update(e),a=e.material;a.visible&&T.push(e,i,a,n,je.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Ee))){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,je.z,s,t)}}else a.visible&&T.push(e,i,a,n,je.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),De===!0&&Ye.setGlobalState(A.clippingPlanes,n),r&&R.viewport(de.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Ct(t,n,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[i.id]===void 0){let t=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[i.id]=new bt(1,1,{generateMipmaps:!0,type:t?e:st,minFilter:Zt,samples:Math.max(4,Re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let a=E.state.transmissionRenderTarget[i.id],o=i.viewport||de;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let c=A.getRenderTarget(),l=A.getActiveCubeFace(),u=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(F),ge=A.getClearAlpha(),ge<1&&A.setClearColor(16777215,.5),A.clear(),Ne&&Ze.render(r);let d=A.toneMapping;A.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),E.setupLightsView(i),De===!0&&Ye.setGlobalState(A.clippingPlanes,i),wt(t,r,i),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let t=0,a=n.length;t<a;t++){let{object:a,geometry:o,material:s,group:c}=n[t];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}A.setRenderTarget(c,l,u),A.setClearColor(F,ge),f!==void 0&&(i.viewport=f),A.toneMapping=d}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function Et(e,t,n){t.isScene!==!0&&(t=Me);let r=z.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=We.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Ot(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=E.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=oi.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];w.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(w))return n}return null}function At(e,t,n,r,i){t.isScene!==!0&&(t=Me),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:xt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=E.state.lights;if(De===!0&&(Oe===!0||e!==ue)){let t=e===ue&&r.id===le;Ye.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=E.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Et(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),D=v.uniforms;if(R.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==le&&(le=r.id,C=!0),v.needsLights){let e=kt(E.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||ue!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(L,`projectionMatrix`,e.projectionMatrix),T.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(L,Ae.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&T.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(L,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&T.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&T.setValue(L,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&T.setValue(L,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){T.setOptional(L,i,`bindMatrix`),T.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(L,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(T.setOptional(L,i,`batchingTexture`),T.setValue(L,`batchingTexture`,i._matricesTexture,Be),T.setOptional(L,i,`batchingIdTexture`),T.setValue(L,`batchingIdTexture`,i._indirectTexture,Be),T.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(L,`batchingColorTexture`,i._colorsTexture,Be));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&Qe.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Da()),C){if(T.setValue(L,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&jt(D,w),a&&r.fog===!0&&Ge.refreshFogUniforms(D,a),Ge.refreshMaterialUniforms(D,r,ye,ve,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;D.probesSH.value=e.texture,D.probesMin.value.copy(e.boundingBox.min),D.probesMax.value.copy(e.boundingBox.max),D.probesResolution.value.copy(e.resolution)}oi.upload(L,Dt(v),D,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(oi.upload(L,Dt(v),D,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(L,`center`,i.center),T.setValue(L,`modelViewMatrix`,i.modelViewMatrix),T.setValue(L,`normalMatrix`,i.normalMatrix),T.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,x),rt.bind(n,x)}}return x}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,R.viewport(de),R.scissor(fe),R.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(Se).multiplyScalar(ye).floor(),fe.copy(Ce).multiplyScalar(ye).floor(),pe=Te;if(n!==0&&(r=re),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(de),R.scissor(fe),R.setScissorTest(pe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Nt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){he(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){he(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){he(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await cn(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,o,s,f,p,o,s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ie),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,o,s,f,p,o,s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){oe=0,se=0,N=null,R.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return me}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}},ka=`modulepreload`,Aa=function(e,t){return new URL(e,t).href},ja={},Ma=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Aa(t,n),t=s(t),t in ja)return;ja[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:ka,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Na={on:typeof location<`u`&&new URLSearchParams(location.search).get(`mocap`)===`1`,paused:!1},Pa=typeof location<`u`&&new URLSearchParams(location.search).get(`kalkis`)===`cmu`;Na.on&&typeof window<`u`&&(window.__mocap2=Na);var Fa=null,Ia=new Map;async function La(){if(!Na.on||Fa)return;Fa=await Ma(()=>import(`./mocap2-D5y0Xk__.js`),[],import.meta.url);let e=Pa?await Ma(()=>import(`./mocap2cmu-B2ctNGfM.js`),[],import.meta.url):await Ma(()=>import(`./mocap2mx-CA03mAIB.js`),[],import.meta.url),t=e.MC2CMU;Object.assign(Ha,e.CMU_END_TURN),Object.assign(Ua,e.CMU_OWN_LEGS??{});let n=vo.on?(await Ma(async()=>{let{MC2Q:e}=await import(`./mocap2q-CBNWcPad.js`);return{MC2Q:e}},[],import.meta.url)).MC2Q:{},r=Oo.on?{[_o.l3]:Lo(Fa.MC2.slash5,Fa.SEG)}:{},i=yo.on?(await Ma(async()=>{let{MC2Y:e}=await import(`./mocap2y-BhpHCxSG.js`);return{MC2Y:e}},[],import.meta.url)).MC2Y:{},a=ko.on?(await Ma(async()=>{let{MC2GS:e}=await import(`./mocap2gs-B4P5Zfkr.js`);return{MC2GS:e}},[],import.meta.url)).MC2GS:{};for(let[e,o]of[...Object.entries(Fa.MC2),...Object.entries(t),...Object.entries(n),...Object.entries(r),...Object.entries(i),...Object.entries(a)]){let t=Float32Array.from({length:o.n},(e,t)=>t/o.fps),n=[new f(`hips.position`,t,o.rows.flatMap(e=>e.slice(0,3)))];Fa.SEG.forEach((e,r)=>n.push(new ve(e+`.quaternion`,t,o.rows.flatMap(e=>e.slice(3+r*4,7+r*4))))),ho.set(e,o),Ia.set(e,new Et(e,(o.n-1)/o.fps,n))}}var Ra=()=>!!Fa,za=e=>Ia.get(e)?.duration??1,Ba={rate:1,rateMax:85*Math.PI/180,acc:3,in:.3,out:.35,outFace:.6,up:{cmuBack:5.25,cmuFace:3.85},turn:{cmuBack:.95,cmuFace:.95}};Pa||Object.assign(Ba.up,{cmuBack:3.2,cmuFace:2.6});var Va=typeof location>`u`||new URLSearchParams(location.search).get(`cmupoz`)!==`0`,Ha={},Ua={},Wa=typeof location>`u`||new URLSearchParams(location.search).get(`dortayak`)!==`0`,Ga={twist:25*Math.PI/180,settleYaw:.8*Math.PI/180,plant:.055,far:.12,rise:.05,step:[.2,.34],high:.07,settle:.01,thrown:.08,fast:1.2,slow:.3,down:.6},Ka=38*Math.PI/180,qa=[new I(0,0,-.1),new I(0,0,.17),new I(.07,0,.036),new I(-.07,0,.036)],Ja=new I,Ya=new I(1,0,0),Xa=new I,Za=new I,Qa=new B,$a=new B,eo={hips:.62,far:.2,twist:40*Math.PI/180,plant:.1,down:.25},to={far:.035,yaw:12*Math.PI/180,move:.3,turn:35*Math.PI/180},no={on:typeof location>`u`||new URLSearchParams(location.search).get(`blokyuru`)!==`0`},ro=new B,io=new B,ao=new B,oo=new I(0,-1,0),so=new I,co=new I,lo=new B,uo=new B,fo=new B,po=(e,t,n)=>{so.copy(oo).applyQuaternion(e),co.copy(oo).applyQuaternion(t);let r=uo.setFromUnitVectors(oo,so).invert().multiply(e),i=fo.setFromUnitVectors(oo,co).invert().multiply(t);r.slerp(i,n),so.applyQuaternion(lo.identity().slerp(fo.setFromUnitVectors(so,co),n)),e.setFromUnitVectors(oo,so).multiply(r)},mo=2.5,ho=new Map,go=e=>{let t=Fa?.MC2[e]??ho.get(e);return t?t.hit/t.fps:.5},_o={l1:`slash`,l2:`slash3`,l3:`slash5`,stab:`slash5`,heavy:`qagir`,counter:`slash`,riposte:`slash3`},vo={on:typeof location>`u`||new URLSearchParams(location.search).get(`agirkayit`)!==`0`,top:10/30,raise:.8,swing:.16,ease:.5,tap:.1};vo.on||(_o.heavy=`slash`);var yo={on:typeof location>`u`||new URLSearchParams(location.search).get(`yumrukkayit`)!==`0`},bo=yo.on?{punchL:`yjab`,punchR:`ycross`,hook:`yhook`}:{},xo={yjab:0,ycross:1,yhook:1},So=[new I(0,-.053,0),new I(.053,0,0)],Co={r:.18,most:.3,back:.2,turn:.6,legs:!0,fist:.015,ramp:.5,clear:.24},wo=Array.from({length:5},()=>new I),To=Array.from({length:5},()=>new I),Eo=new I,Do=new I,Oo={on:typeof location>`u`||new URLSearchParams(location.search).get(`l3dik`)!==`0`,thigh:.45,knee:.6,trunk:.3};Oo.on&&(_o.l3=`slash5d`);var ko={on:typeof location>`u`||new URLSearchParams(location.search).get(`buyukkayit`)!==`0`},Ao={fist:.095,reach:.995},jo={r:.24,low:.75,high:1.85,before:.1,hold:2.3},Mo={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkl3`)!==`0`},No={secs:.3,rate:14},Po={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkayak`)!==`0`,knee:.06},G={on:typeof location>`u`||new URLSearchParams(location.search).get(`bksav`)!==`0`,face:.016,up:.3,idle:1,late:.12,give:.15,shock:.45,hit:1.25,back:1.6,heavy:1.5,rock:1.2,letGo:2.5,holdBack:!0,thrustAlong:.8,backOff:.35,early:.3,highAlong:.8,thPeak:!0,holdTh:!0,thBack:0,thBackT:.25,thPull:.4},Fo=new Set([`gsblk`,`gsblkI`,`gsimp`,`gsimpB`,`gsimpH`]),Io={l1:`gs1`,l2:`gs2`,counter:`gs1`,...Mo.on?{l3:`gs3`}:{}};function Lo(e,t){let n=e=>3+t.indexOf(e)*4,r=(e,t,r)=>r.fromArray(e,n(t)),i=new I(0,-1,0),a=new I(0,1,0),o=new I,s=new I,c=new B,l=new B,u=new B,d=new B,f=new B,p=(e,t)=>V.thigh*-o.copy(i).applyQuaternion(e).y+V.shin*-o.copy(i).applyQuaternion(t).y,m=e.rows.map(e=>{let t=e.slice(),m=0,h=0;for(let e of[`L`,`R`]){r(t,`thigh`+e,c),r(t,`shin`+e,l);let a=p(c,l);u.copy(c).invert().multiply(l),o.copy(i).applyQuaternion(c),s.crossVectors(o,i);let g=o.angleTo(i);s.lengthSq()>1e-10&&c.premultiply(d.setFromAxisAngle(s.normalize(),g*Oo.thigh)),l.copy(c).multiply(f.identity().slerp(u,Oo.knee)),c.toArray(t,n(`thigh`+e)),l.toArray(t,n(`shin`+e)),m=Math.max(m,a),h=Math.max(h,p(c,l))}if(t[1]+=h-m,Oo.trunk>0){r(t,`chest`,c),o.copy(a).applyQuaternion(c),s.crossVectors(o,a);let e=o.angleTo(a);if(s.lengthSq()>1e-10&&e>.02){d.setFromAxisAngle(s.normalize(),e*Oo.trunk);for(let e of[`hips`,`chest`,`head`])r(t,e,l).premultiply(d).toArray(t,n(e))}}return t});return{...e,rows:m}}var Ro=.1,zo=.12,Bo=.18,Vo=.28,Ho=Object.fromEntries(Object.values(_o).map(e=>[e,!0])),Uo=.4,Wo=1.6,Go=.55,Ko=.2,qo=.2,Jo=.05,Yo={on:typeof location>`u`||new URLSearchParams(location.search).get(`geri`)!==`0`,dist:.16,tau:.06},Xo={fwd:.35,yaw:.4,most:.9,turn:.55},Zo={arm:.13,hips:.045,trunk:.11,rise:.035,secs:.32,parryArm:.12},Qo=new I,$o=new I,es=new I,ts=new B,ns=new B,rs=new B,K=new I,is=new I,as=new B,os=new B,ss=new B;new H;var cs=new H,ls=new I(0,1,0),us=new B,ds=new B,fs=new I(0,V.ankleUp,V.ankleBack),ps=class{m;proxy=new T;parts=new Map;mixer;acts=new Map;cur=``;w=0;own=0;warp={fwd:0,yaw:0,key:``,f:0,y:0,on:0};meetH=0;now=``;steel={key:``,t:0,rate:1};meetOnSteel(e,t,n=1){this.steel.key=e+`:`+(this.A[e]??``),this.steel.t=t,this.steel.rate=n}probeT=-1;cutOf(e){return this.A[e]??``}great=!1;gsCarry=!1;gsEase=0;gsTouch=0;gsThr=!1;thrT0=-1;thrPull=0;gsOut=0;get A(){return this.great?Io:_o}gripGap=0;hitOf(e){return go(e)}probeMeet=!1;get meetAt(){return this.meetH}get recT(){return this.cur?this.act(this.cur).time:-1}get blowY(){return this.cur?this.spotAt(this.cur,go(this.cur),Qo).y:NaN}get meetY(){return this.meetH>0&&this.cur?this.spotAt(this.cur,this.meetH,Qo).y:NaN}gsStruck=9;guardStruck(){this.gsStruck=0}gsOff=9;gsRock=!1;get gsRocked(){return this.gsRock}get gsGuarding(){return this.great&&G.on&&(this.gsStruck<G.rock||this.gsOff<.05)&&(this.cur===`gsblkI`||this.cur===`gsimp`||this.cur===`gsblk`)}gsHit={c:``,t:0};gsDefPick(e,t){if(t>0&&this.gsStruck<9&&(this.gsStruck+=t),t>0&&this.gsOff<9&&(this.gsOff+=t),e.state===`block`){if(this.gsOff=0,this.gsHit.c=``,e.st>=G.up&&(this.gsRock=!1),e.st<G.up&&!this.gsRock)return[`gsblk`,uc(e.st/G.up)*za(`gsblk`)];let t=this.gsStruck-G.late;return t>=0&&t<G.shock?[`gsimp`,G.give*Math.sin(Math.PI*t/G.shock)]:[`gsblkI`,Math.max(0,e.st-G.up)*G.idle%za(`gsblkI`)]}if(e.state===`stagger`&&this.gsStruck<G.rock){this.gsRock=!0;let t=this.gsStruck-G.late;return t>=0&&t<G.shock?[`gsimp`,G.give*G.heavy*Math.sin(Math.PI*t/G.shock)]:[`gsblkI`,(e.st+G.up)*G.idle%za(`gsblkI`)]}if(this.gsStruck=9,e.state===`hit`){let t=e.react?.zone??(e.hitDir===`high`?`head`:`body`),n=t===`head`||t===`arm`?`gsimpH`:`gsimpB`;return(this.gsHit.c!==n||e.st<this.gsHit.t/G.hit-.05)&&(this.gsHit.t=0),this.gsHit.c=n,this.gsHit.t=Math.min(za(n),e.st*G.hit),[n,this.gsHit.t]}return this.gsHit.c&&this.cur===this.gsHit.c&&e.state===`free`&&(t>0&&(this.gsHit.t+=t*G.back),this.gsHit.t<za(this.gsHit.c))?[this.gsHit.c,this.gsHit.t]:(this.gsHit.c=``,[``,0])}constructor(e){this.m=e;for(let e of Fa?Fa.SEG:[]){let t=new T;t.name=e,this.proxy.add(t),this.parts.set(e,t)}this.mixer=new dt(this.proxy)}act(e){let t=this.acts.get(e);return t||(t=this.mixer.clipAction(Ia.get(e)),t.setLoop(e===`blockIdle`||e===`idle`?Ee:$t,1/0),t.clampWhenFinished=!0,t.timeScale=0,this.acts.set(e,t)),t}clk={key:``,st:-1,lost:0,snapHit:!1,after:-1,ev:-1,evLost:0,rb:Ko,from:-1};chargeT=-1;bite={t:9,hold:0,back:0,rebound:!1};bitInto(e,t,n=!1,r=n){this.bite.t=0,this.bite.hold=e,this.bite.back=t,this.bite.rebound=n,this.clk.snapHit=r,this.clk.after=-1}sprungBack(){return this.bite.rebound&&this.clk.after>.17}offFor=0;goOff(e){this.offFor=e}shieldStruck(e,t,n,r=!1){this.shk.t=0,this.shk.k=e,this.shk.wx=t,this.shk.wz=n,this.shk.parry=r}shk={t:9,k:0,wx:0,wz:0,parry:!1};reel(){this.reeling=!0}reeling=!1;cutTime(e,t,n){let r=this.meetH>0&&this.warp.key===e.clip+`:`+t?this.meetH:this.steel.key===e.clip+`:`+t?this.steel.t:go(t),i=za(t),a=e.aw??0,o=e.aa??0,s=e.ar??0,c=e.hitU>0?e.hitU:this.gsTouch>1?Math.min(this.gsTouch,1+(e.touch??.5)):1+(e.touch??.5);if(!(a>0&&o>0))return e.u<c?e.u/c*r:r+Math.min(1,(e.u-c)/(3-c))*(i-r);let l=c>=1?a+o*(c-1):a*c,u=e.clip+`:`+t;(this.clk.key!==u||e.st<this.clk.st-1e-4)&&(this.clk.key=u,this.clk.lost=0,this.bite.t=9,this.bite.rebound=!1,this.clk.snapHit=!1,this.clk.after=-1,this.clk.ev=-1,this.steel.key=``,this.clk.from=this.chargeT>=0&&this.cur===t?this.chargeT:-1,this.chargeT=-1),this.clk.st=e.st;let d=e.hitU>0&&Math.abs(e.u-e.hitU)<1e-6&&e.st>l+.02;if(n>0&&(d||this.bite.t<this.bite.hold)&&(this.clk.lost+=n),this.bite.t===0&&this.bite.hold>0&&!this.bite.rebound&&(this.clk.lost+=.004),this.clk.snapHit&&(this.clk.snapHit=!1,this.clk.ev=e.st,this.clk.evLost=0,this.clk.rb=Ko,Yo.on&&this.bite.rebound)){this.spotAt(t,r,es);let e=0;for(;e<Ko&&!(this.spotAt(t,Math.max(0,r-e-1/480),Qo).distanceTo(es)>Yo.dist);e+=1/480);this.clk.rb=Math.min(Ko,e)}if(this.clk.ev>=0){n>0&&this.bite.t<this.bite.hold&&(this.clk.evLost+=n);let t=Math.max(0,e.st-this.clk.ev-this.clk.evLost);if(this.clk.after=t,this.bite.rebound)return Math.max(0,r-this.clk.rb*(1-Math.exp(-t/(Yo.on?Yo.tau:.06))));let c=Math.max(.05,a+o+s-this.clk.ev),l=Math.max(0,Math.min((i-r-c)/(c*c*c),2/(3*c*c)));return this.great&&i-r<c?this.slowOut(r,i,t,c):Math.min(i,r+t+l*t*t*t)}let f=Math.max(0,e.st-this.clk.lost);if(this.clk.after=f-l,f<=l&&vo.on&&t===_o.heavy)return this.heavyWind(r,l,f,u);if(f<=l){let e=l-f,t=2.6,n=this.steel.key===u?this.steel.rate:1,i=l,a;return l*(t+n)/2<=r?a=(t-n)/(2*l):(i=Math.min(l,1.8*r),a=Math.max(0,(r-n*i)/(i*i))),e>=i?Math.max(0,r-n*i-a*i*i):Math.max(0,r-n*e-a*e*e)}let p=f-l,m=Math.max(.05,a+o+s-l),h=Math.max(0,Math.min((i-r-m)/(m*m*m),2/(3*m*m)));return this.great&&i-r<m?this.slowOut(r,i,p,m):Math.min(i,r+p+h*p*p*p)}slowOut(e,t,n,r){let i=Math.min(1,n/r);return e+(t-e)*(1-(1-i)**(r/Math.max(.001,t-e)))}heavyWind(e,t,n,r){let i=this.clk.from,a=Math.min(vo.top,e-.02),o=this.steel.key===r?this.steel.rate:1,s=Math.min(t,Math.max(vo.swing,e-a)/o),c=i>=0&&t<=s?i:a,l=t-n;if(l<=s){let t=1-l/s;return c+(e-c)*(vo.ease*t+(1-vo.ease)*t*t)}let u=Math.max(0,i),d=Math.min(t-s,(a-u)/vo.raise);return d<=0?a:u+(a-u)*uc(n/d)}chargePick(e){if(e.st<vo.tap)return this.chargeT=-1,[``,0];let t=_o.heavy,n=Math.min(vo.top,go(t)-.02);return this.chargeT=n*uc((e.st-vo.tap)/(n/vo.raise)),[t,this.chargeT]}cmuPick(e){let t=e.cmu??-1;if(e.state===`down`&&t>=0&&e.clip!==`knee`&&Ia.has(`cmuBack`)){if(e.clip===`face`)return[`cmuFace`,Math.min(za(`cmuFace`),Math.max(0,e.st-t)*Ba.rate)];if(e.st>=t)return[`cmuBack`,Math.min(za(`cmuBack`),(e.st-t)*Ba.rate)]}return[``,0]}pick(e,t){if(e.state===`kneel`&&e.lie&&this.cur.startsWith(`cmu`)&&this.w>0&&this.act(this.cur).time<(Ba.up[this.cur]??0))return[this.cur,this.act(this.cur).time];if(!e.armed)return e.state===`attack`&&bo[e.clip]&&Ia.has(bo[e.clip])?[bo[e.clip],this.cutTime(e,bo[e.clip],t)]:this.cmuPick(e);if(e.state!==`attack`&&e.state!==`stagger`&&(this.reeling=!1),e.state===`charge`&&vo.on)return this.chargePick(e);if(e.state!==`attack`&&(this.chargeT=-1),e.state===`attack`&&this.A[e.clip]){let n=this.A[e.clip];if(this.probeT>=0&&n===this.cur)return[n,this.probeT];if(this.probeMeet&&n===this.cur&&this.meetH>0)return[n,this.meetH];let r=this.cutTime(e,n,t);if(this.bite.rebound&&this.clk.after>qo){if((G.thBack>0||G.thPull>0)&&this.gsThr&&this.gsTouch>1){this.thrT0<0&&(this.thrT0=this.act(n).time);let e=this.clk.after-qo;if(this.thrPull=uc(e/G.thBackT),e<G.thBackT)return[n,Math.max(0,this.thrT0-G.thBack*this.thrPull)]}return this.gsTouch>1&&this.offFor<=0&&(this.offFor=G.backOff),[``,0]}return this.thrT0=-1,this.thrPull=0,[n,r]}if(this.great)return G.on?this.gsDefPick(e,t):[``,0];if(e.state===`stagger`&&this.reeling&&e.clip!==`buckle`)return[`impact2`,Math.min(e.st*.9,za(`impact2`))];if(e.state===`hit`&&e.react)return[``,0];if(e.state===`hit`){let t=e.hitDir===`right`?`impact3`:e.hitDir===`high`||e.hard?`impact2`:`impact`;return[t,Math.min(1,e.u)*za(t)]}let n=this.cmuPick(e);if(n[0])return n;if(e.state===`kneel`&&e.clip!==`fall`&&!e.lie){let t=e.prone?`death2`:`death`;return[t,Math.min(e.st*(e.prone?Wo:1),za(t))]}if(e.state===`block`&&e.shielded){let t=.16;return e.st<t?[`block`,e.st/t*za(`block`)]:[`blockIdle`,(e.st-t)%za(`blockIdle`)]}return[``,0]}shoulderAt=new I;backAxis=new I;clearOf(e,t,n){let r=this.clr;if(r.c===e&&Math.hypot(r.x-t,r.z-n)<.01)return r.f;let i=go(e),a=za(e),o=this.m.hold?.hi??1.3,s=jo,c=9;for(let r=Math.max(0,i-s.before);r<=a+1e-6;r+=1/240)for(let i=0;i<=8;i++){let a=this.spotAt(e,r,Qo,.3+(o-.3)*i/8),l=a.x-t;a.y<s.low||a.y>s.high||Math.abs(l)>=s.r||(c=Math.min(c,a.z-n-Math.sqrt(s.r*s.r-l*l)))}return r.c=e,r.x=t,r.z=n,r.f=c>8?0:Math.max(-Xo.most,Math.min(Xo.fwd,c))}clr={c:``,x:0,z:0,f:0};spotAt(e,t,n,r=Go){let i=Fa.MC2[e]??ho.get(e),a=Math.max(0,Math.min(i.n-1,t*i.fps)),o=Math.floor(a),s=Math.min(i.n-1,o+1),c=a-o,l=i.rows[o],u=i.rows[s],d=(e,t)=>t.set(l[3+e*4],l[4+e*4],l[5+e*4],l[6+e*4]).slerp(rs.set(u[3+e*4],u[4+e*4],u[5+e*4],u[6+e*4]),c),f=Fa.SEG;return is.set(l[0]+(u[0]-l[0])*c,l[1]+(u[1]-l[1])*c,l[2]+(u[2]-l[2])*c).add(K.set(0,V.waist,0).applyQuaternion(d(f.indexOf(`hips`),as))),is.add(K.set(V.shoulderX,V.shoulderY,0).applyQuaternion(d(f.indexOf(`chest`),as))),this.shoulderAt.copy(is),is.add(K.set(0,-V.upper,0).applyQuaternion(d(f.indexOf(`upperR`),as))),is.add(K.set(0,-V.fore,0).applyQuaternion(d(f.indexOf(`foreR`),as))),n.copy(is).add(K.set(0,r,0).applyQuaternion(d(f.indexOf(`handR`),as)))}fistAt(e,t,n,r,i){let a=ho.get(e),o=Math.max(0,Math.min(a.n-1,t*a.fps)),s=Math.floor(o),c=Math.min(a.n-1,s+1),l=o-s,u=a.rows[s],d=a.rows[c],f=(e,t)=>t.set(u[3+e*4],u[4+e*4],u[5+e*4],u[6+e*4]).slerp(rs.set(d[3+e*4],d[4+e*4],d[5+e*4],d[6+e*4]),l),p=Fa.SEG,m=n===0?`L`:`R`;return is.set(u[0]+(d[0]-u[0])*l,r,u[2]+(d[2]-u[2])*l).add(K.set(0,V.waist,0).applyQuaternion(f(p.indexOf(`hips`),as))),is.add(K.set((n===0?-1:1)*V.shoulderX,V.shoulderY,0).applyQuaternion(f(p.indexOf(`chest`),as))),this.shoulderAt.copy(is),is.add(K.set(0,-V.upper,0).applyQuaternion(f(p.indexOf(`upper`+m),as))),is.add(K.set(0,-V.fore,0).applyQuaternion(f(p.indexOf(`fore`+m),as))),i.copy(is).add(K.copy(So[n]).applyQuaternion(f(p.indexOf(`hand`+m),as)))}fist={key:``,t:new I,l0:0,lh:0,fwd:0,last:0,on:!1};apply(e,t,n,r,i){if(!Fa)return!1;let a=this.bite.t===0;this.gsTouch=n?.gs&&n.gsAim&&n.gsAim!==`left`?n.touchAt??0:0,this.gsThr=!!n?.gs&&n.gsAim===`thrust`;let[o,s]=this.pick(e,t);if(!o&&this.w<=0&&e.state===`free`&&t>0&&(K.set(0,0,-1).applyQuaternion(this.m.hips.quaternion),Math.hypot(K.x,K.z)>.5&&(this.guardYaw+=lc(lc(Math.atan2(K.x,K.z)-Math.PI)-this.guardYaw)*Math.min(1,t*4))),t>0&&(this.bite.t+=t,this.shk.t<9&&(this.shk.t+=t)),o){if(o!==this.cur){let t=this.act(o);t.reset(),t.timeScale=0,t.play();let n=this.cur?this.acts.get(this.cur):null;if(n&&this.w>.01)n.crossFadeTo(t,o===_o.l3&&this.cur in Ho||this.great&&o===Io.l3&&o!==void 0?Vo:Ro,!1);else{for(let e of this.acts.values())e!==t&&e.stop();t.setEffectiveWeight(1)}this.cur=o,o.startsWith(`cmu`)&&(this.cmuIn=o===`cmuFace`?Math.max(.1,e.cmu??0):Ba.in,this.cmuNew=o===`cmuBack`,this.cmuD[0]=this.cmuD[1]=0,this.cmuTot=NaN)}this.act(o).time=s,this.w=o.startsWith(`cmu`)?t>0?Math.min(1,this.w+t/this.cmuIn):this.w:t>0?Math.min(1,this.w+t/zo):this.w||1}else this.cur.startsWith(`cmu`)?t>0&&(this.w=Math.max(0,this.w-t/(this.cur===`cmuFace`?Ba.outFace:Ba.out))):this.w=t>0?Math.max(0,this.w-t/(this.offFor>0?this.offFor:this.gsOut>0&&this.cur.startsWith(`gs`)?this.gsOut:Bo)):Yo.on?this.w:0;if(this.w<=0){if(this.offFor=0,this.now=``,this.cmuYaw=0,this.cur){for(let e of this.acts.values())e.stop();this.cur=``}return this.feet(e,t,0)}this.cur&&(this.act(this.cur).time=o===this.cur?s:this.act(this.cur).time),this.mixer.update(t),this.now=this.cur;let c=this.m,l=this.parts,u=this.cur.startsWith(`cmu`),d=u?uc(this.w):this.w*(1-this.own);if(d<=1e-4)return this.now=``,this.feet(e,t,0);this.cmuNew&&(this.cmuNew=!1,K.copy(l.get(`hips`).position),this.cmuD[0]=c.hips.position.x-K.x,this.cmuD[1]=c.hips.position.z-K.z);let f=0,p=0,m=!1;if(!(this.probeT>=0)){if(e.state===`attack`&&!e.armed&&bo[e.clip]&&bo[e.clip]===this.cur&&n?.head){let r=this.fist,i=xo[this.cur],a=go(this.cur),o=n.head.x-e.x,s=n.head.z-e.z,l=Math.cos(-e.yaw),u=Math.sin(-e.yaw),d=c.hips.position.y,p=this.fistAt(this.cur,a,i,d,Qo),m=es.copy(this.shoulderAt);if(is.set(o*l+s*u,n.head.y-c.root.position.y,-o*u+s*l),r.t.copy(is).sub($o.copy(is).sub(m).normalize().multiplyScalar(Co.r)),n.parts){let t=n.parts,i=(t,n)=>n.set((t.x-e.x)*l+(t.z-e.z)*u,t.y-c.root.position.y,-(t.x-e.x)*u+(t.z-e.z)*l),a=r.t.distanceTo(m),o=Math.ceil(a/.01);for(let e=0;e<t.length;e+=3)i(t[e],wo[e/3]),i(t[e+1],To[e/3]);let s=-1;for(let e=Math.round(o*.3);e<=o&&s<0;e++){Qo.copy(m).lerp(r.t,e/o);for(let n=0;n<t.length&&s<0;n+=3){let r=wo[n/3],i=To[n/3],a=Eo.copy(i).sub(r),o=a.lengthSq(),c=o>1e-9?Math.max(0,Math.min(1,Do.copy(Qo).sub(r).dot(a)/o)):0;Do.copy(r).addScaledVector(a,c).distanceTo(Qo)<t[n+2].x+Co.fist&&(s=e)}}s>=0&&r.t.copy(m).lerp(Qo.copy(r.t),Math.max(0,s-1)/o)}(r.key!==e.clip+`:`+this.cur||e.st<.02)&&(r.key=e.clip+`:`+this.cur,r.lh=p.distanceTo(m),r.l0=this.fistAt(this.cur,0,i,d,Qo).distanceTo(this.shoulderAt)),$o.copy(r.t).sub(m);let h=Math.max(.5,-$o.z/($o.length()||1)),g=Math.max(-Co.back,Math.min(Co.most,($o.length()-r.lh)/h));r.on?t>0&&(r.fwd+=(g-r.fwd)*Math.min(1,t*18)):r.fwd=g,r.on=!0;let _=e.hitU>0?e.hitU:n.gs&&(n.touchAt??0)>1?Math.min(n.touchAt,1+(e.touch??.5)):1+(e.touch??.5),v=e.u<_?uc(e.u/_):1-.5*uc(Math.min(1,(e.u-_)/(3-_)));f=r.last=r.fwd*v}else if(this.fist.on&&xo[this.cur]!==void 0)t>0&&(this.fist.last-=this.fist.last*Math.min(1,t*10)),f=this.fist.last;else if(e.state===`attack`&&this.A[e.clip]&&n&&n.shield&&this.cur===this.A[e.clip]){let r=e.clip+`:`+this.cur,i=n.shield.x-e.x,a=n.shield.z-e.z,o=Math.cos(-e.yaw),s=Math.sin(-e.yaw),c=i*o+a*s,l=-i*s+a*o,u=Math.hypot(c,l)||1,d=n.gs?G.face:Jo,m=c*(1-d/u),h=l*(1-d/u),g=(e,t)=>{let n=Math.hypot(e.x,e.z),r,i;if(n>Math.abs(m)+.001){let t=-Math.sqrt(n*n-m*m);r=t-h,i=Math.atan2(m,t)-Math.atan2(e.x,e.z)}else r=u-Jo-n,i=Math.atan2(-c,-l)-Math.atan2(-e.x,-e.z);t[0]=r,t[1]=Math.atan2(Math.sin(i),Math.cos(i))},_=go(this.cur),v=[0,0],y=n.gs&&n.gsAim===`thrust`?G.thrustAlong:n.gs&&n.gsAim===`high`?G.highAlong:Go,b=_,x=99,S=_+.04;if(G.thPeak&&n.gs&&n.gsAim===`thrust`){let e=-1e9;for(let t=_-.12;t<=_+.04;t+=1/240){let n=-this.spotAt(this.cur,t,Qo,y).z;n>e&&(e=n,S=t)}}for(let e=_-(n.gs&&n.gsAim===`high`?G.early:.12);e<=S+1e-6;e+=1/240){let t=this.spotAt(this.cur,e,Qo,y);if(t.z>-.3)continue;g(t,v);let r=Math.abs(t.y-n.shield.y)+.8*Math.abs(e-_)+3*Math.max(0,Math.abs(v[0])-Xo.fwd)+3*Math.max(0,Math.abs(v[1])-Xo.yaw);r<x&&(x=r,b=e)}this.warp.key!==r||!(this.meetH>0)?this.meetH=b:t>0&&(this.meetH+=(b-this.meetH)*Math.min(1,t*18)),g(this.spotAt(this.cur,this.meetH,Qo,y),v);let C=Math.max(-Xo.most,Math.min(Xo.most,v[0])),w=Math.max(-Xo.turn,Math.min(Xo.turn,v[1]));if(this.warp.key!==r)this.warp.key=r,this.warp.fwd=C,this.warp.yaw=w,this.warp.on=0;else if(t>0){let e=Math.min(1,t*18);this.warp.fwd+=(C-this.warp.fwd)*e,this.warp.yaw+=(w-this.warp.yaw)*e}let T=e.hitU>0?e.hitU:1+(e.touch??.5),E=e.u<T?uc(e.u/T):1-.5*uc(Math.min(1,(e.u-T)/(3-T)));n.gs&&n.gsAim&&n.gsAim!==`left`&&!this.probeMeet&&(this.warp.key===r&&t>0&&E<this.warp.on&&(E=G.holdBack&&n.gsAim===`right`&&this.bite.rebound&&this.clk.after>=0&&this.clk.after<=qo||G.holdTh&&n.gsAim===`thrust`&&this.act(this.cur).time<=this.meetH+.02?this.warp.on:Math.max(E,this.warp.on-t*G.letGo)),(t>0||this.warp.key!==r)&&(this.warp.on=E)),f=this.warp.fwd*(this.probeMeet?1:E),p=this.warp.yaw*(this.probeMeet?1:E),this.warp.f=f,this.warp.y=p}else if(this.great&&e.state===`attack`&&this.A[e.clip]&&n&&this.cur===this.A[e.clip]&&this.steel.key!==e.clip+`:`+this.cur){let r=e.clip+`:`+this.cur+`:b`,i=n.x-e.x,a=n.z-e.z,o=Math.cos(-e.yaw),s=Math.sin(-e.yaw),c=this.clearOf(this.cur,i*o+a*s,-i*s+a*o);this.warp.key===r?t>0&&(this.warp.fwd+=(c-this.warp.fwd)*Math.min(1,t*18)):(this.warp.key=r,this.warp.fwd=c,this.warp.yaw=0,this.gsEase=0),t>0&&(this.gsEase+=t);let l=e.hitU>0?e.hitU:1+(e.touch??.5),u=e.u<l?uc(e.u/l):1-uc(Math.min(1,Math.max(0,e.u-jo.hold)/(3-jo.hold))),d=this.warp.fwd*u;f=!this.gsCarry||this.gsEase>No.secs?d:t>0?this.warp.f+(d-this.warp.f)*Math.min(1,t*No.rate):this.warp.f,this.warp.f=f,this.warp.y=0,m=!0}else if(e.state===`attack`&&this.warp.key===e.clip+`:`+this.cur&&this.cur){let e=this.bite.t<this.bite.hold+.08||G.holdTh&&this.gsThr&&this.act(this.cur).time<=this.meetH+.02;if(t>0&&!e){let e=Math.min(1,t*10);this.warp.f-=this.warp.f*e,this.warp.y-=this.warp.y*e,this.meetH>0&&(this.meetH+=(go(this.cur)-this.meetH)*e)}f=this.warp.f,p=this.warp.y}else this.warp.key=``,this.meetH=0,this.fist.on=!1,this.fist.key=``}this.gsCarry=m,this.thrPull>0&&this.gsThr&&e.state===`attack`?f-=G.thPull*this.thrPull:e.state!==`attack`&&(this.thrPull=0);let h=0;if(u){let r=this.act(this.cur).time,i=Ba.up[this.cur]??9,a=uc((r-i)/(Ba.turn[this.cur]??1)),o=n?lc(Math.atan2(-(n.x-e.x),-(n.z-e.z))-e.yaw):0;K.set(0,0,-1).applyQuaternion(l.get(`hips`).quaternion);let s=Math.atan2(K.x,K.z);if(r>=i&&!Number.isFinite(this.cmuTot)&&(this.cmuTot=lc((Ha[this.cur]??0)+o+this.guardYaw),this.cmuDl=o,this.cmuNow=s,this.cmuV=0),Number.isFinite(this.cmuTot)){let e=Math.PI+this.guardYaw+o-this.cmuDl;this.cmuNow=s+lc(this.cmuNow-s);let n=e-this.cmuNow-Math.round((e-this.cmuNow)/(Math.PI*2))*Math.PI*2;if(t>0){let e=Math.sign(n)*Math.min(Ba.rateMax,Math.sqrt(2*Ba.acc*Math.abs(n))),r=Ba.acc*t;this.cmuV+=Math.max(-r,Math.min(r,e-this.cmuV));let i=this.cmuV*t;this.cmuNow+=Math.abs(i)>Math.abs(n)&&Math.sign(i)===Math.sign(n)?n:i}p=lc(this.cmuNow-s)}h=a}this.cmuYaw=u?p:0,ss.setFromAxisAngle(ls,p);let g=(e,t)=>t.copy(ss).multiply(e.quaternion),_=c.hips.quaternion.clone().multiply(c.chest.quaternion),v=_.clone().multiply(c.head.quaternion),y=0;if(this.shk.t<Zo.secs){let t=Math.min(this.shk.t,Zo.secs),n=t/Zo.secs;y=this.shk.k*(t/Zo.rise)*Math.exp(1-t/Zo.rise)*(1-n)*(1-n);let r=Math.cos(-e.yaw),i=Math.sin(-e.yaw);$o.set(this.shk.wx*r+this.shk.wz*i,0,-this.shk.wx*i+this.shk.wz*r),$o.lengthSq()<1e-8?$o.set(0,0,1):$o.normalize()}let b=this.shk.parry;y>0?ts.setFromAxisAngle(K.crossVectors(ls,$o).normalize(),Zo.trunk*y*(b?-.4:1)):ts.identity(),K.copy(l.get(`hips`).position).applyQuaternion(ss),K.z-=f,e.state===`kneel`&&!(e.lie&&u)&&(K.x*=Uo,K.z*=Uo),u&&(K.x+=this.cmuD[0]*(1-h),K.z+=this.cmuD[1]*(1-h)),y>0&&!b&&K.addScaledVector($o,Zo.hips*y);let x=no.on&&(this.cur===`block`||this.cur===`blockIdle`)||Co.legs&&xo[this.cur]!==void 0;x&&(K.y=c.hips.position.y),c.hips.position.lerp(K,d);let S=e.state===`hit`&&!(this.great&&G.on)?d*.5:d;c.hips.quaternion.slerp(g(l.get(`hips`),as),S),c.hips.updateMatrix();let C=(e,t,n,r)=>{os.copy(r).slerp(g(e,as),S),y>0&&os.premultiply(ts),n.quaternion.copy(t).invert().multiply(os)},w=c.hips.quaternion.clone();C(l.get(`chest`),w,c.chest,_),c.chest.updateMatrix();let T=w.clone().multiply(c.chest.quaternion);C(l.get(`head`),T,c.head,v),cs.multiplyMatrices(c.hips.matrix,c.chest.matrix);for(let t=0;t<2;t++){let n=t===0?-1:1,o=t===0?`L`:`R`,s=c.upper[t],u=c.fore[t],f=c.hand[t];if(s.position.set(n*V.shoulderX,V.shoulderY,0).applyMatrix4(cs),s.quaternion.slerp(g(l.get(`upper`+o),as),d),u.position.copy(s.position).add(K.set(0,-V.upper,0).applyQuaternion(s.quaternion)),u.quaternion.slerp(g(l.get(`fore`+o),as),d),f.position.copy(u.position).add(K.set(0,-V.fore,0).applyQuaternion(u.quaternion)),f.quaternion.slerp(g(l.get(`hand`+o),as),d),this.fist.on&&t===xo[this.cur]&&this.fist.lh>this.fist.l0+.05){let e=is.copy(So[t]).applyQuaternion(f.quaternion).add(f.position).sub(s.position),n=e.length(),r=this.act(this.cur).time,i=go(this.cur),a=uc((n-this.fist.l0)/(this.fist.lh-this.fist.l0))*(r>=i?1:uc(1-(i-r)/(Co.ramp*i)));if(es.copy(this.fist.t).sub(s.position),a>0&&n>.001&&es.lengthSq()>1e-6){os.setFromUnitVectors(e.normalize(),es.normalize());let t=2*Math.acos(Math.min(1,Math.abs(os.w))),n=a*d*Math.min(t,Co.turn)/Math.max(t,1e-6);os.slerpQuaternions(ro,os,n),s.quaternion.premultiply(os),u.quaternion.premultiply(os),f.quaternion.premultiply(os),u.position.copy(s.position).add(K.set(0,-V.upper,0).applyQuaternion(s.quaternion)),f.position.copy(u.position).add(K.set(0,-V.fore,0).applyQuaternion(u.quaternion))}}if(xo[this.cur]!==void 0){let e=Qo.set(0,V.neck+.125,0).applyMatrix4(cs),t=is.copy(f.position).sub(e),n=t.length();if(n<Co.clear&&n>1e-4){let n=es.copy(f.position).sub(s.position),r=Eo.copy(e).addScaledVector(t.normalize(),Co.clear).sub(s.position);os.setFromUnitVectors(n.normalize(),r.normalize()),s.quaternion.premultiply(os),u.quaternion.premultiply(os),f.quaternion.premultiply(os),u.position.copy(s.position).add(K.set(0,-V.upper,0).applyQuaternion(s.quaternion)),f.position.copy(u.position).add(K.set(0,-V.fore,0).applyQuaternion(u.quaternion))}}if(t===1&&this.bite.back>0&&e.state===`attack`&&this.cur===this.A[e.clip]){if(a){let e=go(this.cur),t=this.spotAt(this.cur,e,new I),n=this.shoulderAt.clone(),r=this.spotAt(this.cur,Math.max(0,e-.03),new I);this.backAxis.crossVectors(t.clone().sub(n),t.clone().sub(r)).normalize()}let e=this.bite.t-this.bite.hold;if(e>0&&e<.2&&this.backAxis.lengthSq()>.5){let t=this.bite.back*(e/.035)*Math.exp(1-e/.035);os.setFromAxisAngle(K.copy(this.backAxis).applyQuaternion(ss),-t),s.quaternion.premultiply(os),u.quaternion.premultiply(os),f.quaternion.premultiply(os),u.position.copy(s.position).add(K.set(0,-V.upper,0).applyQuaternion(s.quaternion)),f.position.copy(u.position).add(K.set(0,-V.fore,0).applyQuaternion(u.quaternion))}}let p=null;if(t===0&&y>0&&b){is.copy(f.position).sub(s.position);let e=is.length()||.5;b?K.copy($o).negate().addScaledVector(es.set(-1,0,0),.6).normalize():K.copy($o).addScaledVector(ls,.35).normalize();let t=(b?Zo.parryArm:Zo.arm)*y/e;K.crossVectors(is,K),K.lengthSq()>1e-8&&(p=ns.setFromAxisAngle(K.normalize(),t),s.quaternion.premultiply(p),u.quaternion.premultiply(p),f.quaternion.premultiply(p),u.position.copy(s.position).add(K.set(0,-V.upper,0).applyQuaternion(s.quaternion)),f.position.copy(u.position).add(K.set(0,-V.fore,0).applyQuaternion(u.quaternion)))}t===0&&!r&&(c.shield.quaternion.slerp(g(l.get(`shield`),as),d),p&&c.shield.quaternion.premultiply(p),is.set(0,0,-1).applyQuaternion(c.shield.quaternion),K.set(0,-1,0).applyQuaternion(u.quaternion),c.shield.position.copy(u.position).addScaledVector(K,V.fore*.62).addScaledVector(is,.07)),i||(c.pauldron[t].position.set(n*(V.shoulderX+.012),V.shoulderY+.03,0).applyMatrix4(cs),c.pauldron[t].quaternion.copy(T).slerp(s.quaternion,.3))}this.great&&this.twoHands();let E=9,D=[];for(let e=0;e<2;e++){let t=e===0?-1:1,n=e===0?`L`:`R`,r=c.thigh[e],i=c.shin[e],a=c.foot[e];if(r.position.set(t*V.hipX,-V.hipDrop,0).applyMatrix4(c.hips.matrix),x){this.reach(e,ro,is.copy(a.position)),D.push(a.position);continue}if(u){io.copy(r.quaternion).invert().multiply(i.quaternion),ao.copy(i.quaternion).invert().multiply(a.quaternion);let e=g(l.get(`thigh`+n),rs),t=g(l.get(`shin`+n),as);po(io,os.copy(e).invert().multiply(t),d),ao.slerp(os.copy(l.get(`shin`+n).quaternion).invert().multiply(l.get(`foot`+n).quaternion),Math.min(1,d*mo)),r.quaternion.slerp(e,d),i.quaternion.copy(r.quaternion).multiply(io),i.position.copy(r.position).add(K.set(0,-V.thigh,0).applyQuaternion(r.quaternion)),is.copy(i.position).add(K.set(0,-V.shin,0).applyQuaternion(i.quaternion)),a.quaternion.copy(i.quaternion).multiply(ao)}else r.quaternion.slerp(g(l.get(`thigh`+n),as),d),i.position.copy(r.position).add(K.set(0,-V.thigh,0).applyQuaternion(r.quaternion)),i.quaternion.slerp(g(l.get(`shin`+n),as),d),is.copy(i.position).add(K.set(0,-V.shin,0).applyQuaternion(i.quaternion)),a.quaternion.slerp(g(l.get(`foot`+n),as),d);a.position.copy(is).sub(K.copy(fs).applyQuaternion(a.quaternion)),D.push(a.position),E=Math.min(E,a.position.y,is.y-V.ankleUp)}let O=0,k=e.state===`kneel`,ee=u&&!e.lie;if(x)O=0;else if(!k&&!ee)O=-E;else{O=ee&&!this.ownLegs(e)?-E:Math.max(0,-E),K.set(0,0,0).applyMatrix4(c.hips.matrix),O=Math.max(O,.2-K.y),K.set(0,.25,0).applyMatrix4(cs),O=Math.max(O,.22-K.y),K.set(0,V.neck+.125,0).applyMatrix4(cs),O=Math.max(O,.17-K.y);for(let e=0;e<2;e++)O=Math.max(O,.11-c.shin[e].position.y,.045-c.hand[e].position.y)}if(O*=u?1:d,Math.abs(O)>1e-5){c.hips.position.y+=O,c.hips.updateMatrix();for(let e of[...c.upper,...c.fore,...c.hand,...c.thigh,...c.shin,...c.foot])e.position.y+=O;if(!i)for(let e of c.pauldron)e.position.y+=O;r||(c.shield.position.y+=O)}if(u)this.hands(t,r);else for(let e of this.hd)e.mode=`free`;return u&&e.armed?this.bladeUp(t):this.bH=null,this.feet(e,t,d),!0}hd=[0,1].map(()=>({mode:`free`,p:new I,from:new I,e:0}));hands(e,t){let n=this.m,r=n.root;r.updateMatrixWorld(!0);let i=as.copy(r.quaternion).invert();for(let a=0;a<2;a++){let o=this.hd[a],s=n.upper[a],c=n.fore[a],l=n.hand[a],u=hs.copy(l.position).applyQuaternion(r.quaternion).add(r.position);if(o.mode===`free`){u.y<ms.on&&(o.mode=`lock`,o.p.copy(u));continue}o.mode===`lock`&&(o.p.y=Math.min(o.p.y,Math.max(ms.low,u.y)),(u.y>o.p.y+ms.rise||Math.hypot(u.x-o.p.x,u.z-o.p.z)>ms.far)&&(o.mode=`step`,o.from.copy(o.p),o.e=0));let d=gs;if(o.mode===`lock`)d.copy(o.p);else{e>0&&(o.e=Math.min(1,o.e+e/ms.step));let t=uc(o.e);d.copy(o.from).lerp(u,uc((o.e-.15)/.7)),d.y=Math.max(d.y,o.from.y+(u.y-o.from.y)*t+ms.high*Math.sqrt(Math.sin(Math.PI*o.e))),o.e>=1&&(d.copy(u),u.y<ms.on?(o.mode=`lock`,o.p.copy(u)):o.mode=`free`)}d.sub(r.position).applyQuaternion(i);let f=s.position,p=V.upper,m=V.fore,h=_s.copy(d).sub(f),g=h.length();if(g<1e-5)continue;o.mode===`lock`&&g>p+m+ms.reach&&(o.mode=`step`,o.from.copy(o.p),o.e=0),h.divideScalar(g),g=Math.max(Math.abs(p-m)+.001,Math.min(p+m-1e-4,g));let _=vs.copy(c.position).sub(f);_.addScaledVector(h,-_.dot(h)),_.lengthSq()<1e-8&&_.set(0,0,1).applyQuaternion(s.quaternion).addScaledVector(h,-h.dot(ys.set(0,0,1).applyQuaternion(s.quaternion))),_.normalize();let v=(p*p-m*m+g*g)/(2*g),y=Math.sqrt(Math.max(0,p*p-v*v)),b=ys.copy(f).addScaledVector(h,v).addScaledVector(_,y),x=os.copy(l.quaternion);bs.set(0,-1,0).applyQuaternion(s.quaternion),s.quaternion.premultiply(ts.setFromUnitVectors(bs,xs.copy(b).sub(f).normalize())),c.position.copy(b);let S=xs.copy(f).addScaledVector(h,g);bs.set(0,-1,0).applyQuaternion(c.quaternion),c.quaternion.premultiply(ts.setFromUnitVectors(bs,_s.copy(S).sub(b).normalize())),l.position.copy(S),l.quaternion.copy(x),a===0&&!t&&(is.set(0,0,-1).applyQuaternion(n.shield.quaternion),K.set(0,-1,0).applyQuaternion(c.quaternion),n.shield.position.copy(c.position).addScaledVector(K,V.fore*.62).addScaledVector(is,.07))}}shiftGrip(e){let t=this.m.hand[1],n=t.parent;n.updateWorldMatrix(!0,!1);let r=n.localToWorld(Ds.copy(t.position)).add(e);n.worldToLocal(r),this.bend(1,r,ks.copy(t.position)),this.twoHands()}turnGrip(e){let t=this.m.hand[1],n=t.parent;n.updateWorldMatrix(!0,!1),n.getWorldQuaternion(As),t.quaternion.premultiply(js.copy(As).invert().multiply(e).multiply(As)),this.twoHands()}liftStrike(e,t,n,r=1){let i=this.m.hand[1],a=i.parent;if(a.updateWorldMatrix(!0,!1),e.lengthSq()>1e-8){let t=a.localToWorld(Ds.copy(i.position)).add(e);a.worldToLocal(t),this.bend(1,t,ks.copy(i.position))}n.updateWorldMatrix(!0,!1);let o=i.getWorldPosition(Ds),s=ks.subVectors(t,o);if(s.length()<.1)return;let c=Ms.set(0,1,0).transformDirection(n.matrixWorld),l=Ns.set(0,0,0).applyMatrix4(n.matrixWorld).sub(o),u=Ps.copy(s).sub(l.addScaledVector(c,-l.dot(c))).normalize();a.getWorldQuaternion(As),us.setFromUnitVectors(c,u),r<1&&us.slerpQuaternions(ds,us.clone(),r),i.quaternion.premultiply(js.copy(As).invert().multiply(us).multiply(As))}armsKept=[];keepArms(e){let t=this.m,n=this.armsKept,r=0;for(let i=0;i<2;i++)for(let a of[t.upper[i],t.fore[i],t.hand[i]])e?(n[r++]=a.position.x,n[r++]=a.position.y,n[r++]=a.position.z,n[r++]=a.quaternion.x,n[r++]=a.quaternion.y,n[r++]=a.quaternion.z,n[r++]=a.quaternion.w):(a.position.set(n[r],n[r+1],n[r+2]),a.quaternion.set(n[r+3],n[r+4],n[r+5],n[r+6]),r+=7)}twoHands(){let e=this.m,t=e.hand[1],n=e.upper[0].position,r=(V.upper+V.fore)*Ao.reach,i=Ms.set(0,1,0).applyQuaternion(t.quaternion).normalize(),a=e.hold?.at??0,o=Math.min(a,-Ao.fist),s=Math.min(-Ao.fist,0),c=Math.max(o,Math.min(s,Ns.copy(n).sub(t.position).dot(i))),l=a,u=e=>Ns.copy(t.position).addScaledVector(i,e).distanceTo(n);if(u(a)>r){let e=Math.sign(c-a)*.005;for(l=a;Math.abs(c-l)>.005&&u(l)>r;l+=e);}let d=Ns.copy(t.position).addScaledVector(i,l),f=d.distanceTo(n)-r;f>0&&(Ps.copy(n).sub(d).normalize().multiplyScalar(f),t.position.add(Ps),d.add(Ps),this.bend(1,t.position)),this.gripGap=Math.max(0,d.distanceTo(n)-r);let p=this.bend(0,d),m=Ls.copy(p).negate();m.addScaledVector(i,-m.dot(i)),m.lengthSq()<1e-8&&m.set(0,1,0).addScaledVector(i,-i.y),m.normalize(),e.hand[0].quaternion.setFromRotationMatrix(Vs.makeBasis(i,m,Fs.crossVectors(i,m)))}bend(e,t,n){let r=this.m,i=r.upper[e],a=r.fore[e],o=r.hand[e],s=i.position,c=V.upper,l=V.fore,u=Ps.copy(t).sub(s),d=u.length()||1e-5;u.divideScalar(d);let f=Math.max(Math.abs(c-l)+.001,Math.min(c+l-1e-4,d)),p=Fs.copy(a.position).sub(s);n&&(Os.copy(n).sub(s).normalize(),p.addScaledVector(Os,-p.dot(Os)),p.lengthSq()<4e-4&&p.set(e===0?-.4:.4,-1,.2)),p.addScaledVector(u,-p.dot(u)),p.lengthSq()<1e-8&&p.set(0,-.3,1).addScaledVector(u,-u.dot(p)),p.normalize();let m=(c*c-l*l+f*f)/(2*f),h=Math.sqrt(Math.max(0,c*c-m*m)),g=Is.copy(s).addScaledVector(u,m).addScaledVector(p,h);Ls.set(0,-1,0).applyQuaternion(i.quaternion),i.quaternion.premultiply(Bs.setFromUnitVectors(Ls,Rs.copy(g).sub(s).normalize())),a.position.copy(g);let _=Rs.copy(s).addScaledVector(u,f);Ls.set(0,-1,0).applyQuaternion(a.quaternion);let v=zs.copy(_).sub(g).normalize();return a.quaternion.premultiply(Bs.setFromUnitVectors(Ls,v)),o.position.copy(_),v}bH=null;bladeUp(e){let t=this.m,n=t.hand[1];if(!t.sword||!t.bladeTip)return;t.root.updateMatrixWorld(!0);let r=t.bladeTip.getWorldPosition(Cs).sub(n.getWorldPosition(Es)).applyQuaternion(ns.copy(t.root.quaternion).invert()),i=r.length();if(i<.2)return;let a=ws.copy(r).divideScalar(i),o=n.position.y,s=Math.hypot(a.x,a.z);if(this.bH||=new I(0,0,-1),s>.35&&(this.bH.lerp(Ts.set(a.x/s,0,a.z/s),e>0?Math.min(1,e*8):0),this.bH.y=0,this.bH.lengthSq()<1e-6&&this.bH.set(a.x,0,a.z),this.bH.normalize()),o+a.y*i>=Ss)return;let c=Math.asin(Math.max(-1,Math.min(1,(Ss-o)/i))),l=Math.cos(c);ts.setFromUnitVectors(a,Ts.set(this.bH.x*l,Math.sin(c),this.bH.z*l)),n.quaternion.premultiply(ts)}cmuIn=Ba.in;cmuNew=!1;cmuD=[0,0];cmuTot=NaN;cmuDl=0;cmuNow=0;cmuV=0;guardYaw=-.95;cmuYaw=0;ft={on:!1,rx:0,rz:0,sp:0,lift:0,f:[0,1].map(()=>({mode:`free`,p:new I,from:new I,to:new I,e:0,dur:.25,yaw:0,yawFrom:0}))};ownLegs(e){let t=Wa&&e.state===`down`&&(e.cmu??-1)>=0&&this.cur.startsWith(`cmu`)?Ua[this.cur]:void 0;return!!t&&this.act(this.cur).time>=t[0]&&this.act(this.cur).time<t[1]}feet(e,t,n){let r=this.ft,i=this.m,a=e.state===`down`&&(e.cmu??-1)>=0||Po.on&&this.great&&n>0&&(e.state===`attack`&&this.cur===Io.l3||Fo.has(this.cur));t>0&&(r.sp=Math.hypot(e.x-r.rx,e.z-r.rz)/t,r.rx=e.x,r.rz=e.z);let o=r.sp;if(!a&&!r.on)return n>0;if(!r.on){r.on=!0,r.lift=0;for(let e of r.f)e.mode=`free`}let s=a&&e.clip!==`face`&&e.st<(e.cmu??0)&&!this.cur.startsWith(`cmu`),c=s?Ga.thrown*(e.st<.05?Math.max(0,Math.min(1,(o-Ga.slow)/(Ga.fast-Ga.slow))):1):0;t>0&&(r.lift=c>r.lift?c:Math.max(c,r.lift-Ga.down*t));let l=!a&&!this.cur.startsWith(`cmu`),u=!a&&n>.03,d=l||!a&&!u,f=a&&i.hips.position.y>eo.hips&&this.cur.startsWith(`cmu`),p=Va&&i.hips.position.y>eo.hips&&!(this.great&&this.cur.startsWith(`gs`)),m=uc((i.hips.position.y-eo.hips)/.15),h=d?Ga.settle:f?eo.far:Ga.far,g=i.root,_=[!1,!1];if(this.ownLegs(e)){for(let e of r.f)e.mode=`free`;return!0}for(let e=0;e<2;e++){let n=r.f[e],a=i.foot[e],o=r.f[1-e],c=ec.copy(a.position).applyQuaternion(g.quaternion).add(g.position),v=qs.copy(g.quaternion).multiply(a.quaternion),y=Hs(v),b=tc;if(r.lift>1e-4||s?(n.mode=`free`,b.copy(c),b.y=Math.max(b.y,r.lift)):n.mode===`free`&&(b.copy(c),c.y<(f?eo.plant:Ga.plant)&&(n.mode=`lock`,n.p.copy(c),n.yaw=y)),n.mode===`lock`){n.p.y=Math.min(n.p.y,Math.max(0,c.y)),f&&t>0&&(n.p.y=Math.max(0,n.p.y-eo.down*t)),b.copy(n.p);let e=Math.abs(lc(n.yaw-y))>(d?Ga.settleYaw:f?eo.twist:Ga.twist),r=Math.hypot(c.x-n.p.x,c.z-n.p.z),i=lc(y-n.yaw);if(d&&r<=to.far&&Math.abs(i)<=to.yaw&&c.y<=n.p.y+Ga.rise){let e=Math.min(1,to.move*t/Math.max(1e-6,r));n.p.x+=(c.x-n.p.x)*e,n.p.z+=(c.z-n.p.z)*e,n.yaw+=Math.sign(i)*Math.min(Math.abs(i),to.turn*t),b.copy(n.p)}else if(!u&&(Math.hypot(c.x-n.p.x,c.z-n.p.z)>h||c.y>n.p.y+Ga.rise||e)&&(o.mode!==`step`||l||c.y>n.p.y+Ga.rise)){let e=Math.hypot(c.x-n.p.x,c.z-n.p.z);n.mode=`step`,n.from.copy(n.p),n.e=0,n.dur=Math.max(Ga.step[0],Math.min(Ga.step[1],e/.9)),n.yawFrom=n.yaw}}if(n.mode===`step`){t>0&&(n.e=Math.min(1,n.e+t/n.dur)),(n.e<.6||c.y>Ga.plant+.03)&&n.to.copy(c);let e=uc((n.e-.1)/.75);b.copy(n.from).lerp(n.to,e),b.y=Math.max(b.y,n.from.y+(n.to.y-n.from.y)*e+Ga.high*Math.sqrt(Math.sin(Math.PI*n.e))),n.e<.8&&(n.yaw=n.yawFrom+lc(y-n.yawFrom)*uc((n.e-.25)/.55)),n.e>=1&&(b.copy(n.to),n.to.y<Ga.plant?(n.mode=`lock`,n.p.copy(n.to)):n.mode=`free`)}let x=!1;if(n.mode!==`free`){let e=lc(n.yaw-y);(x=Math.abs(e)>1e-5)&&a.quaternion.copy(Js.copy(g.quaternion).invert().multiply(Ys.setFromAxisAngle(ls,e)).multiply(v))}let S=!1;if(p&&n.mode===`lock`){let e=Qa.copy(g.quaternion).multiply(a.quaternion),t=uc((Ja.set(0,1,0).applyQuaternion(e).y-.8)/.15)*m;if(t>0){let n=Hs(e);e.slerp($a.setFromAxisAngle(ls,n+Math.PI),t),Us(e,n),a.quaternion.copy(Js.copy(g.quaternion).invert().multiply(e)),S=!0}}if(_[e]=n.mode===`free`||n.mode===`lock`&&Math.hypot(c.x-n.p.x,c.z-n.p.z)<=Ga.settle&&Math.abs(c.y-n.p.y)<=Ga.settle&&Math.abs(lc(n.yaw-y))<=Ga.settleYaw,b.distanceToSquared(c)>1e-8||x||S){let t=as.copy(g.quaternion).invert(),r=Xa.copy(b).sub(g.position),o=this.reach(e,t,b.sub(g.position),p,Va);if(S){let n=$a.copy(i.shin[e].quaternion).invert().multiply(a.quaternion),s=Ja.set(0,0,-1).applyQuaternion(n),c=Math.atan2(s.y,Math.hypot(s.x,s.z));if(c>Ka){let e=Qa.copy(g.quaternion).multiply(a.quaternion),t=Hs(e);e.multiply($a.setFromAxisAngle(Ya,-(c-Ka))),Us(e,t),a.quaternion.copy(Js.copy(g.quaternion).invert().multiply(e))}Qa.copy(g.quaternion).multiply(a.quaternion);let l=9;for(let e of qa)l=Math.min(l,g.position.y+r.y+Ja.copy(e).applyQuaternion(Qa).y);l<0&&(r.y-=l),(c>Ka||l<0)&&(o=this.reach(e,t,Za.copy(r),p,Va))}o>.01&&n.mode===`lock`&&(n.mode=`step`,n.from.copy(n.p),n.e=0,n.dur=Ga.step[0],n.yawFrom=n.yaw)}}if(l&&_[0]&&_[1]&&r.lift<=1e-4){r.on=!1;for(let e of r.f)e.mode=`free`}return!0}reach(e,t,n,r=!1,i=!1){let a=this.m,o=a.thigh[e],s=a.shin[e],c=a.foot[e],l=V.thigh,u=V.shin;n.applyQuaternion(t);let d=nc.copy(fs).applyQuaternion(c.quaternion).add(n),f=o.position,p=rc.copy(d).sub(f),m=p.length();if(m<1e-5)return 0;p.divideScalar(m);let h=m;m=Math.max(Math.abs(l-u)+.001,Math.min(l+u-1e-4,m));let g=ic.copy(s.position).sub(f);if(g.addScaledVector(p,-g.dot(p)),g.lengthSq()<1e-8&&(g.set(0,0,-1).applyQuaternion(o.quaternion),g.addScaledVector(p,-g.dot(p))),this.great&&Po.on){let e=g.length(),t=Zs.set(0,0,-1).applyQuaternion(c.quaternion);t.addScaledVector(p,-t.dot(p)),e<Po.knee&&t.lengthSq()>1e-6&&g.normalize().lerp(t.normalize(),1-e/Po.knee)}if(g.normalize(),r){let e=uc((Xs.set(0,1,0).applyQuaternion(c.quaternion).y-.5)/.35),t=Zs.set(0,0,-1).applyQuaternion(c.quaternion);t.addScaledVector(p,-t.dot(p)),e>0&&t.lengthSq()>1e-6&&t.normalize().dot(g)>-.3&&g.lerp(t,e).normalize()}let _=(l*l-u*u+m*m)/(2*m),v=Math.sqrt(Math.max(0,l*l-_*_)),y=ac.copy(f).addScaledVector(p,_).addScaledVector(g,v);if(r||i){let e=cc.copy(f).addScaledVector(p,m),t=oc.copy(f).sub(y).normalize(),n=sc.copy(g).addScaledVector(t,-g.dot(t)).normalize().negate();o.quaternion.setFromRotationMatrix($s.makeBasis(Qs.crossVectors(t,n),t,n));let r=oc.copy(y).sub(e).normalize(),i=sc.copy(g).addScaledVector(r,-g.dot(r)).normalize().negate();return s.quaternion.setFromRotationMatrix($s.makeBasis(Qs.crossVectors(r,i),r,i)),s.position.copy(y),c.position.copy(e).sub(K.copy(fs).applyQuaternion(c.quaternion)),h-m}oc.set(0,-1,0).applyQuaternion(o.quaternion),o.quaternion.premultiply(ts.setFromUnitVectors(oc,sc.copy(y).sub(f).normalize())),s.position.copy(y);let b=cc.copy(f).addScaledVector(p,m);return oc.set(0,-1,0).applyQuaternion(s.quaternion),s.quaternion.premultiply(ts.setFromUnitVectors(oc,sc.copy(b).sub(y).normalize())),c.position.copy(b).sub(K.copy(fs).applyQuaternion(c.quaternion)),h-m}},ms={reach:.005,on:.052,low:.044,rise:.035,far:.1,step:.16,high:.03},hs=new I,gs=new I,_s=new I,vs=new I,ys=new I,bs=new I,xs=new I,Ss=.05,Cs=new I,ws=new I,Ts=new I,Es=new I,Ds=new I,Os=new I,ks=new I,As=new B,js=new B,Ms=new I,Ns=new I,Ps=new I,Fs=new I,Is=new I,Ls=new I,Rs=new I,zs=new I,Bs=new B,Vs=new H,Hs=e=>{let t=Gs.set(0,0,-1).applyQuaternion(e),n=Ks.set(0,1,0).applyQuaternion(e),r=Math.max(-1,Math.min(1,-t.y*3));return Math.atan2(t.x+n.x*r,t.z+n.z*r)},Us=(e,t)=>{e.premultiply(Ws.setFromAxisAngle(ls,lc(t-Hs(e))))},Ws=new B,Gs=new I,Ks=new I,qs=new B,Js=new B,Ys=new B,Xs=new I,Zs=new I,Qs=new I,$s=new H,ec=new I,tc=new I,nc=new I,rc=new I,ic=new I,ac=new I,oc=new I,sc=new I,cc=new I,lc=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2,uc=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),dc=Number(new URLSearchParams(globalThis.location?.search??``).get(`yuzeykapali`)??0),q=256,fc=255,pc=(e,t)=>(t&fc)<<8|e&fc;function mc(e){let t=e*2654435761>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function hc(e,t,n){let r=mc(e),i=new Float32Array(t*n);for(let e=0;e<i.length;e++)i[e]=r();return(e,r)=>{let a=e*t,o=r*n,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c;l=l*l*(3-2*l),u=u*u*(3-2*u);let d=(s%t+t)%t,f=(d+1)%t,p=(c%n+n)%n*t,m=((c+1)%n+n)%n*t;return(i[p+d]*(1-l)+i[p+f]*l)*(1-u)+(i[m+d]*(1-l)+i[m+f]*l)*u}}function gc(e,t,n,r){let i=Array.from({length:r},(r,i)=>hc(e*31+i*17,t<<i,n<<i)),a=0;for(let e=0;e<r;e++)a+=.5**e;return(e,t)=>{let n=0;for(let a=0;a<r;a++)n+=i[a](e,t)*.5**a;return n/a}}var _c=()=>({h:new Float32Array(q*q),r:new Float32Array(q*q),a:new Float32Array(q*q).fill(1)});function vc(e,t){for(let n=0;n<q;n++)for(let r=0;r<q;r++){let[i,a,o]=t(r/q,n/q,r,n),s=pc(r,n);e.h[s]=i,e.r[s]=a,e.a[s]=o}return e}function yc(e,t,n,r){let i=Math.floor(e-n),a=Math.ceil(e+n),o=Math.floor(t-n),s=Math.ceil(t+n);for(let c=o;c<=s;c++)for(let o=i;o<=a;o++){let i=Math.hypot(o-e,c-t);i<=n&&r(pc(o,c),i)}}function bc(e,t,n,r,i){let a=Math.ceil(Math.hypot(n-e,r-t)*1.5),o=-1;for(let s=0;s<=a;s++){let c=pc(Math.round(e+(n-e)*s/a),Math.round(t+(r-t)*s/a));c!==o&&i(c),o=c}}function xc(e,t,n,r,i,a){let o=mc(t);for(let t=0;t<n;t++){let t=o()*q,n=o()*q,s=(o()-.5)*1.6+(o()<.3?1.57:0),c=8+o()*o()*70,l=.4+o()*.6;bc(t,n,t+Math.cos(s)*c,n+Math.sin(s)*c,t=>{e.r[t]+=r*l,e.a[t]*=1+(i-1)*l,e.h[t]-=a*l})}}function Sc(e,t,n,r=1){let i=new Uint8Array(q*q*4),a=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let o=0;o<q;o++)for(let s=0;s<q;s++){let c=pc(s,o),l=c*4;i[l]=a(.5+(e[pc(s-1,o)]-e[pc(s+1,o)])*.25*r),i[l+1]=a(.5+(e[pc(s,o-1)]-e[pc(s,o+1)])*.25*r),i[l+2]=a(t[c]),i[l+3]=a(n[c])}let o=new ie(i,q,q,mt);return o.wrapS=o.wrapT=je,o.magFilter=We,o.minFilter=Zt,o.generateMipmaps=!0,o.anisotropy=dc&2?1:4,o.needsUpdate=!0,o}var Cc=(e,t=1)=>Sc(e.h,e.r.map(e=>.5+e*.5),e.a.map(e=>e*.5),t);function wc(e,t){let n=gc(t,3,3,3),r=gc(t+1,4,4,4),i=gc(t+2,3,128,2),a=gc(t+3,48,48,2),o=vc(_c(),(t,o)=>{let s=i(t,o)-.5,c=r(t,o)-.5,l=e?Math.max(0,a(t,o)-.75)*3:0;return[n(t,o)*7+s*.25-l*2,s*.5+c*.7+l,1+c*.42+s*.14-l*.5]});if(xc(o,t+5,e?70:110,.45,1.22,.5),e)for(let e of[40,168]){for(let t=0;t<q;t++){for(let n=-3;n<=3;n++){let r=pc(t,e+n),i=1-Math.abs(n)/4;o.h[r]-=2.2*i,o.a[r]*=1-.55*i,o.r[r]+=.3*i}for(let n=4;n<=9;n++){let r=pc(t,e+n);o.h[r]+=1.2*(1-(n-4)/6),o.a[r]*=1.06}}for(let t=16;t<q;t+=32)yc(t,e-12,7.5,(e,t)=>{t<4.6?(o.h[e]+=3.2*Math.sqrt(1-(t/4.6)**2),o.a[e]*=1.12,o.r[e]-=.2):o.a[e]*=.72+.28*((t-4.6)/2.9)})}return o}function Tc(){let e=gc(71,9,9,4),t=gc(72,4,4,4),n=gc(73,40,40,2),r=vc(_c(),(r,i)=>{let a=t(r,i),o=Math.max(0,n(r,i)-.6)*3;return[e(r,i)*7-o*2.5,.2+(a-.5)*.9+o*.5,.62+a*.8-o*.4]});return xc(r,74,50,.2,1.3,.6),r}function Ec(){let e=_c();e.a.fill(.38),e.r.fill(.3);for(let t=0;t<q/8;t++)for(let n=0;n<q/16;n++){let r=n*16+t%2*8+8,i=t*8+4,a=t%2?1:-1;yc(r,i,9,(t,n)=>{let i=1-((n-6.2)/2.3)**2;if(i<=0)return;let o=(t&fc)-r,s=o>128?o-q:o<-128?o+q:o,c=i*2.6*(.7+.3*a*(s/6.2));c>e.h[t]&&(e.h[t]=c,e.a[t]=.5+.75*i,e.r[t]=.25-.5*i)})}return e}function Dc(){let e=gc(91,6,6,3),t=mc(92),n=Array.from({length:16},()=>.9+t()*.2);return vc(_c(),(t,r,i,a)=>{let o=a>>6,s=a&63,c=i+o%2*32,l=c>>6&3,u=(c&63)-31.5,d=Math.abs(u),f=3.4*(1-s/64)+(1-(d/32)**2)*1.2,p=n[o*4+l]*(.92+e(t,r)*.16),m=(e(t,r)-.5)*.4;s<14&&d>18&&(d-18)**2+(14-s)**2>196&&(f=0,p=.5),d>30&&(f-=1.6,p*=.6),s<3&&(p*=1.18),s>54&&(p*=.55+.45*((63-s)/9));let h=s-44,g=Math.hypot(u-9,h),_=Math.hypot(u+9,h);return g<3||_<3?(f-=1.2,p*=.45):Math.abs(h)<1.6&&d<9&&(f+=.9,p*=1.25,m+=.3),[f,m,p]})}function Oc(){let e=gc(11,28,28,3),t=gc(12,5,5,3),n=gc(13,5,5,4),r=vc(_c(),(r,i)=>{let a=1-Math.abs(2*e(r,i)-1),o=Math.abs(2*t(r,i)-1),s=o<.05?1-o/.05:0,c=n(r,i);return[a*1.3-s*.8,(c-.5)*.7+s*.2,(.78+c*.42)*(.9+.12*a)*(1-.12*s)]});xc(r,14,30,.2,1.2,.5);for(let e=0;e<q;e++){for(let t=-4;t<=4;t++){let n=pc(e,128+t),i=1-Math.abs(t)/5;r.h[n]-=1.1*i,r.a[n]*=1-.28*i}if(e%14<9)for(let t=-1;t<=1;t++){let n=pc(e,128+t);r.h[n]+=1.6,r.a[n]=1.4,r.r[n]+=.2}}return r}function kc(){let e=gc(21,3,2,2),t=gc(22,5,5,3),n=gc(23,6,96,2);return vc(_c(),(r,i,a,o)=>{let s=Math.cos(Math.PI*a/2)*Math.cos(Math.PI*o/2)+Math.cos(Math.PI*(a+1)/2)*Math.cos(Math.PI*(o+1)/2),c=Math.sin(2*Math.PI*(3*r+(e(r,i)-.5)*.7)),l=Math.sin(2*Math.PI*(7*r+e(i,r)*.9)),u=c*.7+l*.3,d=t(r,i),f=n(r,i)-.5;return[s*.4+u*3.4+f*.6,.1+s*.08,(.9+d*.2)*(1+s*.07+f*.14)*(.93+.1*u)]})}function Ac(e){let t=gc(e?41:31,e?80:44,e?3:5,2),n=gc(e?42:32,e?12:7,2,3);return vc(_c(),(r,i)=>{let a=t(r,i),o=n(r,i);return[a*(e?2.4:3.6)+o*(e?3:6),.15+(a-.5)*.3,(e?.72:.66)+a*.4+(o-.5)*(e?.4:.6)]})}function jc(){let e=gc(35,64,22,2),t=gc(36,5,5,3),n=mc(37),r=Array.from({length:64},()=>n());return vc(_c(),(n,i,a,o)=>{let s=Math.floor(o/20),c=o-s*20,l=a+(Math.floor(r[s*5&63]*16)+s%2*8)&255,u=l>>4,d=(l&15)-7.5,f=r[s*16+u&63],p=e(n,i),m=t(n,i),h=20+f*12,g=c+(1-f)*5,_=Math.min(1,g/h),v=r[s*16+u+31&63],y=(6.5+v*4)*(.1+.9*_**.5),b=d-(v-.5)*7*(1-_),x,S;return Math.abs(b)<y?(x=1.6*(1-_)+(1-(b/y)**2)*.9+p*1.5,S=(.74+.4*(1-_))*(.9+f*.2)):(x=.2+p*1.1,S=.62),[x,.1+(p-.5)*.3,S*(.9+m*.2+(p-.5)*.3)]})}function Mc(e){let t=gc(51,56,3,3),n=gc(52,2,3,2),r=mc(53),i=Array.from({length:4},()=>.84+r()*.3),a=vc(_c(),(r,a,o)=>{let s=t(r,a),c=Math.sin(2*Math.PI*(r*9+n(r,a)*2.2)),l=o&63,u=s*1.6+c*.3,d=(.8+s*.34+c*.07)*(e?i[o>>6]:1);return e&&(l<2||l>61)&&(u-=2.4,d*=.45),[u,(s-.5)*.5,d]});return xc(a,54,26,.2,1.25,.8),a}function Nc(){let e=gc(61,70,70,2),t=gc(62,5,5,3);return vc(_c(),(n,r)=>[e(n,r)*.7,(t(n,r)-.5)*.5,.94+t(n,r)*.12])}function Pc(){let e=gc(81,5,5,3),t=gc(82,6,6,4),n=gc(83,40,40,2);return vc(_c(),(r,i)=>{let a=Math.abs(2*e(r,i)-1),o=a<.035?1-a/.035:0,s=Math.max(0,n(r,i)-.66)*3;return[t(r,i)*2-o*2-s,.1+s*.4,(.84+t(r,i)*.3)*(1-.5*o)*(1-.3*s)]})}function Fc(){let e=_c(),t=new Float32Array(q*q),n=new Float32Array(q*q),r=mc(7),i=gc(8,4,4,4),a=gc(9,30,30,2);for(let t=0;t<q*q;t++){let r=(t&fc)/q,o=(t>>8)/q,s=i(r,o);n[t]=Math.max(0,Math.min(1,(s-.36)/.3))*.85,e.h[t]=a(r,o)*1.5}for(let t=0;t<9;t++){let t=12+r()*20,i=4+r()*4;yc(r()*q,r()*q,t,(r,a)=>{let o=1-a/t;e.h[r]-=i*o*o*(3-2*o),n[r]=Math.min(1,n[r]+.5*o)})}for(let i=0;i<16;i++){let i=r()*q,a=r()*q,o=r()*6.283,s=30+r()*110,c=1.2+r()*1.6,l=Math.ceil(s);for(let r=0;r<=l;r++)yc(i+Math.cos(o)*r,a+Math.sin(o)*r,c+2,(i,a)=>{let o=Math.sin(Math.PI*r/l);a<c?(e.h[i]=Math.min(e.h[i],-3.5*o*(1-a/c)),t[i]=Math.max(t[i],o)):n[i]=Math.max(n[i],.5*o*(1-(a-c)/2))})}let o=mc(10);for(let n=0;n<150;n++){let n=o()*q,r=o()*q,i=o()*6.283,a=6+o()*40;bc(n,r,n+Math.cos(i)*a,r+Math.sin(i)*a,n=>{t[n]=Math.max(t[n],.65),e.h[n]-=.8})}return Sc(e.h,t,n)}var Ic={plate:{make:()=>Cc(wc(!0,1)),tile:2.1,bump:.75,rough:.34,tone:.9},steel:{make:()=>Cc(wc(!1,4)),tile:2.6,bump:.6,rough:.3,tone:.8},enamel:{make:()=>Cc(wc(!1,4)),tile:2.6,bump:.4,rough:.2,tone:.45},rough:{make:()=>Cc(Tc()),tile:3,bump:.9,rough:.5,tone:.9},mail:{make:()=>Cc(Ec()),tile:5.6,bump:1.1,rough:.6,tone:1},scale:{make:()=>Cc(Dc()),tile:4.4,bump:1.1,rough:.5,tone:1},leather:{make:()=>Cc(Oc()),tile:3.3,bump:.9,rough:.5,tone:1},cloth:{make:()=>Cc(kc()),tile:3.1,bump:.8,rough:.5,tone:1},fur:{make:()=>Cc(Ac(!1)),tile:3.4,bump:1.1,rough:.5,tone:1},pelt:{make:()=>Cc(jc()),tile:3.2,bump:1.1,rough:.5,tone:1},hair:{make:()=>Cc(Ac(!0)),tile:4.6,bump:1,rough:.5,tone:1},wood:{make:()=>Cc(Mc(!0)),tile:2.6,bump:.9,rough:.5,tone:1},paint:{make:()=>Cc(Mc(!0)),tile:2.6,bump:.8,rough:.4,tone:.55},skin:{make:()=>Cc(Nc()),tile:4,bump:.5,rough:.5,tone:1},bone:{make:()=>Cc(Pc()),tile:3.6,bump:.8,rough:.5,tone:1}},Lc=new Map;function Rc(e){let t=e===`enamel`?`steel`:e===`paint`?`wood`:e,n=Lc.get(t);return n||(n=Ic[e].make(),Lc.set(t,n)),n}var zc=null,Bc=null;function Vc(){return zc||(zc=new ie(new Uint8Array([128,128,128,128]),1,1,mt),zc.needsUpdate=!0),zc}var Hc={uRim:{value:new h(0,0,0,0)},uDamage:{value:null},uSkyTo:{value:new h(1,1,1,0)}},Uc=new Set,Wc=null,Gc=1;function Kc(e,t,n,r=null){let i=!!e!=!!Wc;if(Wc=e,Gc=t,!r)Hc.uSkyTo.value.set(1,1,1,0);else{let e=new P(r.colour),t=.2126*e.r+.7152*e.g+.0722*e.b;Hc.uSkyTo.value.set(e.r/t,e.g/t,e.b/t,r.amount)}Hc.uRim.value.set(n.r,n.g,n.b,1);for(let n of Uc)n.envMap=e,n.envMapIntensity=t*n.shine,i&&(n.needsUpdate=!0)}var qc=`varying vec3 vGp; varying vec3 vGn; varying mat3 vGm;
#ifdef USE_GAO
attribute float _ao; varying float vAo;
#endif
#if defined( USE_SWAY ) || defined( USE_FLARE )
attribute float _sway; uniform vec4 uSway;
#endif
#ifdef USE_FADE
attribute float _fade; varying float vFade;
#endif
`,Jc=`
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
`,Yc=`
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
`,Xc=`uniform sampler2D uGrain; uniform sampler2D uDamage; uniform vec4 uGrainP; uniform float uWear; uniform float uNick; uniform vec4 uRim; uniform vec4 uSkyTo;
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
`,Zc=`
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
`,Qc=`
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
`,$c=`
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
`,el=`
roughnessFactor = clamp( roughnessFactor + gRough, 0.05, 1.0 );
`,tl=`
normal = normalize( normal + vGm * gSlope );
`,nl=`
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
`,rl=`
{
  float rim = 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) );
  rim = rim * rim * rim * ( 0.45 + 0.55 * saturate( normal.y * 0.7 + 0.5 ) );
  #ifdef USE_GAO
  rim *= vAo;
  #endif
  outgoingLight += uRim.rgb * rim * ( 0.3 + 0.7 * diffuseColor.rgb );
}
`,il=class extends k{u={uGrain:{value:Vc()},uGrainP:{value:new h(1,0,0,0)},uWear:{value:0},uNick:{value:0}};shine=1;grain=`none`;constructor(e){super(e),Bc||=Fc(),Hc.uDamage.value=Bc,this.envMap=Wc,this.envMapIntensity=Gc,dc&1&&(this.defines={...this.defines,NO_WEAR:``}),dc&4&&(this.defines={...this.defines,NO_GRAIN:``}),Uc.add(this),this.addEventListener(`dispose`,()=>Uc.delete(this))}setGrain(e,t=1){if(this.grain=e,e===`none`)return this.u.uGrain.value=Vc(),this.u.uGrainP.value.set(1,0,0,0),this;let n=Ic[e];return this.u.uGrain.value=Rc(e),this.u.uGrainP.value.set(n.tile,n.bump*t,n.rough*t,n.tone*t),this}set wear(e){this.u.uWear.value=e}get wear(){return this.u.uWear.value}set nick(e){this.u.uNick.value=e}get nick(){return this.u.uNick.value}useAo(e){return e&&(this.defines={...this.defines,USE_GAO:``}),this}asFade(e){return this.u.uFadeTo=e,this.defines={...this.defines,USE_FADE:``},this}asTorso(){return this.defines={...this.defines,USE_TORSO:``},this}asSway(e,t){return this.u.uSway=t,this.defines={...this.defines,[e===`back`?`USE_SWAY`:`USE_FLARE`]:``},this}setShine(e){return this.shine=e,this.envMapIntensity=Gc*e,this}onBeforeCompile(e){Object.assign(e.uniforms,this.u,Hc);let t=(e,t,n,r=!1)=>(e.includes(t)||console.warn(`surface: shader mark missing`,t),e.replace(t,r?n+t:t+n)),n=e.vertexShader,r=e.fragmentShader;n=t(n,`#include <common>`,`
`+qc),n=t(n,`#include <defaultnormal_vertex>`,Yc),this.u.uSway&&(n=t(n,`#include <begin_vertex>`,Jc)),r=t(r,`#include <common>`,`
`+Xc),r=t(r,`#include <color_fragment>`,Zc+$c+Qc),r=t(r,`#include <roughnessmap_fragment>`,el),r=t(r,`#include <normal_fragment_maps>`,tl),r=t(r,`#include <lights_fragment_end>`,nl),r=t(r,`#include <opaque_fragment>`,rl,!0),e.vertexShader=n,e.fragmentShader=r}customProgramCacheKey(){return`arena-surface-2`}copy(e){super.copy(e);let t=e;return t.u&&this.u&&(this.u.uGrain.value=t.u.uGrain.value,this.u.uGrainP.value.copy(t.u.uGrainP.value),this.u.uWear.value=t.u.uWear.value,this.u.uNick.value=t.u.uNick.value,t.u.uSway?this.u.uSway=t.u.uSway:delete this.u.uSway,this.shine=t.shine,this.grain=t.grain,this.defines={...this.defines,...t.defines}),this}};function al(e,t){let n=new Ie;n.add(new r(new pt(10,32,16),new Ve({side:1,uniforms:{uZ:{value:t.zenith},uH:{value:t.horizon},uG:{value:t.ground},uS:{value:t.sun},uD:{value:t.sunDir.clone().normalize()}},vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`uniform vec3 uZ, uH, uG, uS, uD; varying vec3 vD;
void main() {
  vec3 d = normalize( vD );
  vec3 sky = mix( uH * 1.5, uZ, pow( clamp( d.y, 0.0, 1.0 ), 0.42 ) );
  // the arena wall: a darker band between the sky and the floor, the line a polished helmet shows
  vec3 low = mix( uG * 0.2, uG * 0.6, smoothstep( -0.08, -0.6, d.y ) );
  vec3 c = mix( low, sky, smoothstep( 0.1, 0.16, d.y ) );
  float sd = max( dot( d, uD ), 0.0 );
  c += uS * ( pow( sd, 16.0 ) * 1.1 + pow( sd, 300.0 ) * 22.0 ) * step( 0.0, d.y + 0.2 );
  gl_FragColor = vec4( c, 1.0 );
}`})));let i=new Fn(e),a=i.fromScene(n,0,.1,100).texture;return i.dispose(),a}var ol=null;function sl(){if(!ol){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.min(1,Math.hypot(n-31.5,t-31.5)/31.5),i=(1-r)*(1-r)*(3-2*(1-r));e.set([0,0,0,Math.round(255*i*i)],(t*64+n)*4)}ol=new ie(e,64,64,mt),ol.magFilter=ol.minFilter=We,ol.needsUpdate=!0}let e=new r(new M(1,1).rotateX(-Math.PI/2),new vt({map:ol,color:1708556,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return e.renderOrder=1,e.visible=!(dc&8),e}var cl={"title.a":`SLAVE\xA0TO`,"title.b":`CHAMPION`,you:`YOU`,vs:`vs`,rival:`RIVAL`,back:`‹ Back`,level:`Level {n}`,"level.short":`LV {n}`,xp:`{a} / {b} XP`,"xp.max":`Highest level`,"school.train":`Training ground`,"school.smith":`Smith`,"school.barracks":`Barracks`,"school.gate":`Arena gate`,"school.train.sub":`Attributes and skills`,"school.smith.sub":`Armour, weapons, shields`,"school.barracks.sub":`Your fighter`,"school.gate.sub":`The ladder`,"school.points":`{n} to spend`,"school.next":`Next: {name}`,"school.purse":`Purse`,"school.fight":`FIGHT`,"school.settings":`Settings`,"carried.title":`YOUR FIGHTER CAME ALONG`,"carried.text":`Fighters now grow: levels, attributes and feats. For the fights you have already fought, yours starts at level {level}.`,"carried.points":`{attr} are waiting at the training ground.`,"n.attr.one":`1 attribute point`,"n.attr":`{n} attribute points`,"n.skill.one":`1 skill point`,"n.skill":`{n} skill points`,"carried.kept":`Your gold, your gear and your place on the ladder are untouched.`,"carried.go":`TO THE TRAINING GROUND`,"carried.later":`Later`,"train.title":`TRAINING GROUND`,"train.title.short":`TRAINING`,"train.attrs":`Attributes`,"train.skills":`Feats`,"train.weapon":`Weapon`,"mastery.title":`Weapon mastery`,"mastery.rule":`Every blow you land in the arena teaches the weapon in your hand.`,"mastery.tier":`Tier {n} of 5`,"mastery.none":`Not learned yet`,"mastery.blows":`{a} blows landed, next tier at {b}`,"mastery.blows.max":`{a} blows landed, mastered`,"mastery.left":`{a} / {b} blows`,"mastery.t1":`Signature move: {name} · +{n}% damage`,"mastery.t2":`Heavy blows and the signature move cost {n}% less stamina`,"mastery.t3":`+{n}% damage again`,"mastery.t4":`A mark of honour on the weapon: a gilded band and a red tassel`,"mastery.t5":`Title: {title}`,"stat.mastery":`Mastery`,"sig.known":`SIGNATURE MOVE KNOWN`,"sig.locked":`Signature move opens at tier {n}`,"sig.how":`Press E, or hold the attack while stepping forward ({n} stamina).`,"sig.how.t":`Tap the weapon button over ATTACK ({n} stamina).`,"say.mastery":`{name}: TIER {n}`,"sig.kilic.name":`Twin Cut`,"sig.kilic.what":`Up from the knee and down again from over the shoulder: two cuts before the rival has drawn breath.`,"sig.pala.name":`The Reaper`,"sig.pala.what":`Two wide cuts, one from each side, walking into the rival.`,"sig.nacak.name":`Hook and Hew`,"sig.nacak.what":`The beard of the axe drags at his guard, the next blow falls from behind the shoulder.`,"sig.hancer.name":`Three Stings`,"sig.hancer.what":`The right point, the left point, then both together: three quick wounds in one breath.`,"sig.topuz.name":`Bell Ringer`,"sig.topuz.what":`Two heavy blows on the same spot, the second from higher up.`,"sig.mizrak.name":`Long Lunge`,"sig.mizrak.what":`The whole length of the spear with a deep step behind it, from further away than any other blow.`,"sig.balta.name":`Falling Axes`,"sig.balta.what":`Both axes from the side, then both from above.`,"sig.yaba.name":`The Pin`,"sig.yaba.what":`A thrust that takes the legs from under the rival: if it lands, he goes down.`,"sig.agirkilic.name":`The Mill`,"sig.agirkilic.what":`Once round with the blade held out, and the same turn carried into a blow from above.`,"sig.teber.name":`Reaping Hook`,"sig.teber.what":`A sweep with the hook of the halberd that takes the rival off his feet.`,"sig.cekic.name":`Earthshaker`,"sig.cekic.what":`The hammer comes down and whoever stands near, on any side, is thrown to the ground.`,"title.kilic":`Swordmaster`,"title.pala":`Sabre Dancer`,"title.nacak":`Axe Hand`,"title.hancer":`Twin Fang`,"title.topuz":`Bonebreaker`,"title.mizrak":`Long Arm`,"title.balta":`Storm of Axes`,"title.yaba":`Fisher of Men`,"title.agirkilic":`Great Blade`,"title.teber":`Halberdier`,"title.cekic":`Hammerlord`,"train.attr.points":`Attribute points`,"train.skill.points":`Skill points`,"train.attr.rule":`One point for every level.`,"train.skill.rule":`One point for every second level.`,"train.add":`Add a point to {name}`,"train.reset":`TAKE ALL BACK`,"train.reset.sure":`REALLY? {gold}`,"train.reset.note":`Every attribute point comes back to be spent again.`,"train.learn":`LEARN`,"train.known":`LEARNED`,"train.need.prev":`Learn {name} first`,"train.need.level":`Needs level {n}`,"train.need.points":`No skill point left`,"feat.rule":`Four tiers. In each, choose one of three; change it here whenever you like.`,"feat.rule.short":`choose 1 of 3 in each`,"feat.tier.on":`always on`,"feat.tier.3":`press · crowd ½`,"feat.tier.4":`press · crowd full`,"feat.tier.lock":`LV {n} · locked`,"feat.tag.on":`ALWAYS ON`,"feat.tag.press":`PRESS`,"feat.tag.3":`CROWD ½ · {s} S`,"feat.tag.4":`CROWD FULL · ONCE`,"feat.how.on":`Works by itself, from the first moment of every fight.`,"feat.how.3":`or the feat button · ready when the crowd bar is half full · once every {s} s`,"feat.how.4":`or the feat button · ready when the crowd bar is full · once a fight`,"feat.how.3t":`The round feat button · ready when the crowd bar is half full · once every {s} s`,"feat.how.4t":`The round feat button · ready when the crowd bar is full · once a fight`,"feat.before":`BEFORE`,"feat.after":`AFTER`,"feat.try":`TRY IT`,"feat.chosen":`CHOSEN ✓`,"feat.choose":`CHOOSE`,"feat.locked":`LEVEL {n}`,"feat.live":`LIVE PREVIEW`,"feat.trying":`TRYING IT`,"feat.ready":`{name} ready`,"feat.ready.k":`press R`,"feat.ready.t":`tap the gold button`,"feat.btn.ready":`{t} · ready`,"feat.btn.wait":`{t} · crowd`,"feat.btn.used":`IV · used`,"skill.fourth.name":`Fourth Cut`,"skill.fourth.sub":`a 4th, harder cut`,"skill.fourth.what":`Three quick cuts are not the end of it: keep tapping and a fourth, heavier cut follows.`,"skill.stance.name":`Iron Stance`,"skill.stance.sub":`blocks cost nothing`,"skill.stance.what":`A blow caught on your shield costs no stamina and does not wear the shield: gold sparks fly off it instead.`,"skill.roll.name":`Long Roll`,"skill.roll.sub":`dodge far, cheap`,"skill.roll.what":`Your dodge carries {a}% further and costs {b} stamina instead of 25, with a trail of dust behind it.`,"skill.wind.name":`Second Wind`,"skill.wind.sub":`rise once from death`,"skill.wind.what":`Once a fight, the blow that would finish you only throws you down: you rise in a gold flash with {a}% of your health.`,"skill.firm.name":`Unshakeable`,"skill.firm.sub":`never stopped`,"skill.firm.what":`A light blow no longer stops your attack: it shakes off you in a gold shiver and your own blow goes on.`,"skill.blood.name":`Bloodlust`,"skill.blood.sub":`each hit harder`,"skill.blood.what":`Every blow landed in a row hits {a}% harder, up to {b}%, and your weapon glows redder with each. Being hit cools it.`,"skill.split.name":`Shield Split`,"skill.split.sub":`knocks him flat`,"skill.split.what":`He hides behind his shield. Press it: your shield smashes his guard and he lands flat on his back for {a} seconds.`,"skill.cry.name":`War Cry`,"skill.cry.sub":`faster, he reels`,"skill.cry.what":`Press it: you roar, he reels for {c} second, and for {b} seconds every move of yours is {a}% quicker.`,"skill.dare.name":`Challenge`,"skill.dare.sub":`crowd +{a}%`,"skill.dare.what":`Press it: you call him on before the stands. The crowd bar jumps {a}%, and he rushes in blind: any raised guard turns his first blow.`,"skill.quake.name":`Earthshaker`,"skill.quake.sub":`all near fall`,"skill.quake.what":`Press it: your weapon comes down on the ground and everyone near you is thrown off his feet, both rivals in a fight against two.`,"skill.wall.name":`Iron Wall`,"skill.wall.sub":`{a} s of parries`,"skill.wall.what":`Press it: for {a} seconds every blow that reaches you is turned aside by itself, your shield glowing gold.`,"skill.verdict.name":`Crowd's Verdict`,"skill.verdict.sub":`he kneels: finish`,"skill.verdict.what":`His health under {a}%? Press it: the crowd gives its verdict, he kneels and the fight is yours, with the crowd's gold ×{b}.`,"show.without":`Without it`,"show.with":`With it`,"show.stance":`Stamina lost: 0`,"show.plainblock":`Stamina lost`,"show.down":`Down for {a} s`,"show.quake":`All near go down`,"show.cry":`+{a}% speed`,"show.wall":`Turned aside`,"show.verdict":`He kneels`,"show.blood":`+{n}% damage`,"show.dare":`Crowd +{a}%`,"branch.attack":`Attack`,"branch.defence":`Defence`,"branch.show":`Show`,"attr.str.name":`Strength`,"attr.agi.name":`Agility`,"attr.sta.name":`Endurance`,"attr.def.name":`Defence`,"attr.show.name":`Showmanship`,"attr.str.per":`Each point: damage +2%, and +2% more to a raised shield.`,"attr.agi.per":`Each point: strikes and recovery 1% quicker, dodge 1.5% longer.`,"attr.sta.per":`Each point: stamina +4, it returns 2% faster, health +1.5%.`,"attr.def.per":`Each point: parry window +2%, the shield takes 2% less from a blocked blow.`,"attr.show.per":`Each point: gold from a fight +1.5%.`,"attr.str.now":`Damage +{a}% · to a raised shield +{b}%`,"attr.agi.now":`Strikes {a}% quicker · dodge +{b}%`,"attr.sta.now":`Stamina {a} · returns +{b}% · health +{c}%`,"attr.def.now":`Parry window +{a}% · blocked blows −{b}%`,"attr.show.now":`Gold from a fight +{a}%`,"show.momentum":`+{n}% damage`,"show.broken":`Armour broken!`,"show.rage":`+{a}% speed`,"show.window":`Parry moment +{a}%`,"show.steady":`Stamina lost: 0`,"show.ground":`+{a}% on the fallen`,"show.wind.blow":`The blow that ends it…`,"show.wind":`Up again: {a}% health`,"show.roar":`+{a} stamina`,"show.purse":`Swift victory ×2`,"show.daunt":`He hesitates…`,"barracks.title":`BARRACKS`,"barracks.record":`Record`,"barracks.won":`Fights won`,"barracks.lost":`Fights lost`,"barracks.beaten":`Rivals beaten`,"barracks.season":`Season`,"barracks.earned":`Gold earned`,"barracks.attrs":`Attributes`,"barracks.skills":`Feats`,"barracks.noskills":`None yet. The first tier of feats opens at level 3.`,"barracks.wears":`Wears`,"barracks.tab.quarters":`Quarters`,"barracks.tab.fighter":`Fighter`,"barracks.tab.trophies":`Trophies`,"quarters.furnish":`Furnish this room`,"quarters.furnish.locked":`What it can hold`,"quarters.next":`Next room: earned, not bought`,"quarters.top":`The best room of the school is yours.`,"room.cell":`Slave cell`,"room.ward":`Shared ward`,"room.own":`A room of your own`,"room.champ":`Champion's chamber`,"room.cell.short":`Slave cell`,"room.ward.short":`Shared ward`,"room.own.short":`Own room`,"room.champ.short":`Champion's`,"room.yours":`Your quarters`,"room.moved":`You have moved in`,"room.left":`Left behind`,"room.locked":`Not earned yet`,"room.new":`New quarters!`,"room.cell.earned":`Where every slave starts`,"room.ward.earned":`Earned: Palm of the Fair`,"room.own.earned":`Earned: a season won`,"room.champ.earned":`Earned: two seasons won`,"room.cell.how":`Where every slave starts`,"room.ward.how":`Win the Village fair pit's crown`,"room.own.how":`Win a season: beat the Golden Champion`,"room.champ.how":`Win a second season`,"room.cell.say":`Straw, a chain and a barred window.`,"room.ward.say":`A roof shared with the men who fight.`,"room.own.say":`A door that shuts, and a window.`,"room.champ.say":`The room the whole school looks up at.`,"room.cell.none":`Nothing is sold for a cell. Win the Village fair pit and leave it.`,"furn.bunk":`Bunk`,"furn.table":`Common table`,"furn.rack":`Weapon rack`,"furn.stand":`Armour stand`,"furn.bed":`Champion's bed`,"furn.wall":`Trophy wall`,"furn.bunk.does":`Health +{hp}%`,"furn.table.does":`Stamina +{sta}`,"furn.rack.does":`Carry a second weapon`,"furn.stand.does":`Repairs {n}% cheaper`,"furn.bed.does":`Health +{hp}%, stamina +{sta} in all`,"furn.wall.does":`The crowd starts {n}% yours`,"furn.bunk.say":`A straw sack off the floor.`,"furn.table.say":`Meat twice a week.`,"furn.rack.say":`Pick it at the arena gate.`,"furn.stand.say":`Armour kept oiled is quicker to mend.`,"furn.bed.say":`In place of the bunk and the table.`,"furn.wall.say":`They know your name before you walk in.`,"furn.yours":`YOURS`,"furn.soon":`SOON`,"furn.room":`Earn the room first`,"furn.over":`The champion's bed does more`,"gate.title":`ARENA GATE`,"road.title":`THE ROAD TO THE TOP`,"road.title.short":`THE ROAD`,"road.start":`The cells`,"school.road":`The road to the top: where you stand`,chapter:`Chapter {n}`,"chapter.sand-pit":`The Pit`,"chapter.village-pit":`The Fair`,"chapter.amphitheatre":`The Great Arena`,"chapter.champion":`Chapter champion`,"style.brawler":`Brawler`,"style.trickster":`Trickster`,"style.ranger":`Ranger`,"style.berserker":`Berserker`,"style.wall":`Wall`,"style.skirmisher":`Skirmisher`,"style.crusher":`Crusher`,"style.giant":`Giant`,"style.duellist":`Duellist`,"style.champion":`Champion`,"card.weapon":`Weapon`,"card.style":`Style`,"card.arena":`Arena`,"card.rumour":`They say: {style}`,"card.beaten":`BEATEN`,"card.ahead":`Beat the men before him first.`,"card.close":`Close`,rank:`Rank`,"rank.slave":`Slave`,"rank.novice":`Novice`,"rank.fighter":`Fighter`,"rank.favourite":`Favourite`,"rank.champion":`Champion`,"rank.next":`Next: {name}, at {n} rivals beaten`,"rank.top":`The highest rank there is`,"rank.new":`NEW RANK`,"rite.done":`CHAPTER {n} COMPLETE`,"rite.rank":`You rise to`,"rite.rank.same":`You remain`,"rite.arena":`NEW ARENA`,"rite.ahead":`{chapter}: {n} rivals wait there. Its champion: {name}.`,"rite.season.title":`SEASON {n} BEGINS`,"rite.season":`Season {n} is yours. The same men come again, tougher, for richer purses.`,"rite.end.title":`CHAMPION OF THE ARENAS`,"rite.end":`Four seasons, four Golden Champions: the slave is the champion. The arenas stay open: fight on for gold and glory.`,"rite.on":`ONWARD`,"res.rite":`THE CEREMONY`,"rite.say.slave":``,"rite.say.novice":`The first blood is yours.`,"rite.say.fighter":`The pit is behind you. From now on you fight before a paying crowd.`,"rite.say.favourite":`The crowd shouts your name. The great arena knows it now.`,"rite.say.champion":`A slave no more. No one stands above you.`,"gate.season":`Season {n}`,"gate.champion":`The champion`,"gate.rival":`Rival {n} of {of}`,"gate.rematch":`Rematch`,"gate.pip":`Rival {n}: {name}`,"gate.purse":`Purse`,"gate.purse.rematch":`Rematch purse`,"gate.bonuses":`+ bonuses for armour kept, health left, parries, a swift win`,"gate.fight":`FIGHT`,"gate.fight.rematch":`REMATCH`,"side.name":`{name} with the {weapon}`,"side.short":`Side fight`,"side.kind":`Side fight`,"side.stop":`Side fight: {name}`,"side.fight":`SIDE FIGHT`,"side.again":`FIGHT AGAIN`,"side.road":`THE ROAD`,"side.won":`Won here`,"side.won.n":`×{n}`,"side.won.none":`Not yet`,"side.note":`Off the road and easier than its fights: a small purse and some experience. Counts for the chapter gate.`,"side.note.again":`Fight it as often as you like: every win pays a little less.`,"side.ahead":`Opens when the road comes to {name}.`,"pay.side":`Side purse`,"res.sub.side":`Side fight won: {name}`,"res.sub.side.lost":`Side fight lost: {name}`,"gate.wins":`Chapter gate: {have} of {need} wins`,"gate.open":`The gate is open.`,"gate.shut":`Chapter gate · {have} of {need} wins`,"gate.shut.do":`Win a side fight of this chapter first.`,"gate.rule":`He fights only those who beat the {n} before him and won {m} side fight here.`,"gate.locked":`GATE SHUT`,"shop.title":`SMITH`,"shop.sets":`Armour`,"shop.weapons":`Weapons`,"shop.shields":`Shields`,"shop.tier":`Tier {n}`,"shop.pair":`One in each hand`,"shop.two":`Two hands`,"shop.one":`One hand`,"shop.shield":`Shield {n}`,"wall.on":`ON YOU`,"wall.on.n":`ON YOU {n}/4`,"wall.yours":`YOURS`,"wall.soon":`SOON`,"wall.next":`NEXT STEP`,"wall.save":`SAVE FOR`,"wall.with":`WITH IT ON`,"wall.now":`ON YOU NOW`,"wall.buy":`BUY {part}`,"wall.wear":`WEAR {part}`,"wall.all":`ALL {n}`,"wall.short":`{n} short`,"wall.worn":`{n}/4 worn`,"wall.class":`With this on you fight as {to}, not {from}.`,"wall.next.none":`You wear the best there is.`,"wall.next.wear":`yours: put it on`,"wall.next.short":`{n} short`,"wall.reach":`reaches {n} parts on the {road} shelf`,"wall.reach.one":`reaches 1 part on the {road} shelf`,"wall.reach.none":`reaches nothing on the {road} shelf yet`,"zone.at":`AT THE SMITH`,"zone.cheap":`cheapest first`,"zone.sets":`SETS`,"zone.sets.note":`all four parts of one set on you: its set feature`,"zone.yours.n":`{n}/4 yours`,"zone.set":`{set} set`,"zone.back":`Back to the parts`,"bare.helmet":`Bare head`,"bare.chest":`Bare chest`,"bare.pauldrons":`Bare shoulders`,"bare.legs":`Bare legs`,"bare.note":`Nothing worn here`,"class.light":`Light`,"class.medium":`Medium`,"class.heavy":`Heavy`,"class.note.light":` Light armour: stamina comes back {a}% faster and a dodge carries {b}% further, but each part takes {c}% less.`,"class.note.medium":` Medium armour: nothing added, nothing taken.`,"class.note.heavy":` Heavy armour: each part takes {c}% more, but stamina comes back {a}% slower and a dodge carries {b}% less far.`,"job.helmet":`broken guard: reeling −{n}%`,"job.pauldrons":`parry window +{n}%`,"job.legs":`knocked down: up {n}% sooner`,"job.chest":`takes the most blows`,"feat.title":`Set feature`,"feat.none":`None: wear all four parts of one set`,"feat.barbar":`Pit Fury`,"feat.barbar.text":`+{n}% damage for every piece of your armour broken off.`,"feat.deri":`Light Feet`,"feat.deri.text":`The first attack within {secs} s of a dodge does +{n}% damage.`,"feat.gladyator":`Crowd's Darling`,"feat.gladyator.text":`The crowd warms to you {n}% faster.`,"feat.kuzeyli":`Berserker`,"feat.kuzeyli.text":`Under {under}% health your blows do +{n}% damage.`,"feat.zincir":`Close Weave`,"feat.zincir.text":`Blocked blows take {n}% less off your shield.`,"feat.lamel":`Second Breath`,"feat.lamel.text":`Once a fight: when stamina falls under {under}, {n} of it comes back at once.`,"feat.hacli":`Vow`,"feat.hacli.text":`Once a fight: under {under}% health, {n}% of your health comes back.`,"feat.plaka":`Juggernaut`,"feat.plaka.text":`Heavy blows and signature moves cost {n}% less stamina.`,"feat.kara":`Shieldbreaker`,"feat.kara.text":`Your blows take {n}% more off a shield.`,"feat.altin":`Champion's Poise`,"feat.altin.text":`+{n} stamina.`,"barracks.armour":`Armour`,"barracks.class":`Weight`,"barracks.regen":`Stamina comes back`,"barracks.dodge":`Dodge carries`,"barracks.same":`as it is`,"shop.worn":`WORN`,"shop.owned":`OWNED`,"shop.wear":`WEAR`,"shop.buy":`BUY`,"shop.short":`SHORT`,"shop.trying":`trying on`,"shop.info":`What it does`,"slot.helmet":`Helmet`,"slot.chest":`Chest`,"slot.pauldrons":`Shoulders`,"slot.legs":`Legs`,"piece.name":`{set}: {part}`,"shop.set.wear":`WEAR SET`,"forge.label":`Forge`,"forge.do":`FORGE +{n}`,"forge.max":`FINEST WORK`,"forge.note.weapon":` Each step of the smith's work: +{n}% damage.`,"forge.note.shield":` Each step of the smith's work: +{n}% shield.`,"forge.each":`+{n}% a step`,"stat.armour":`Armour`,"stat.speed":`Speed`,"stat.weight":`Weight`,"stat.shield":`Shield`,"stat.damage":`Damage`,"stat.reach":`Reach`,"unit.kg":`{n} kg`,"unit.m":`{n} m`,"unit.cm":`{n} cm`,"shop.note.shield":`The shield takes the first blows, and blocked ones cost it little.`,"shop.note.noshield":`Not carried with the {name}: that takes both hands.`,"shop.blade":`The blade alone`,"shop.note.blade":`Without a shield the blade is the guard: hold it to the side the blow comes from and it holds, turn it there just as the blow lands and it is turned aside; the wrong side and the blow gets through. {n}% quicker on the feet.`,"shop.note.pair":`One in each hand`,"shop.note.two":`Both hands`,"shop.note.one":`One hand, with a shield`,"shop.note.fast":`: no shield, but +{n}% on your feet.`,"shop.note.wreck":` Wrecks a raised shield.`,"shop.note.weak":` Weak against a raised shield.`,"shop.note.swing":` Every swing costs {n} stamina.`,"set.title":`SETTINGS`,"set.sound":`Sound`,"set.on":`ON`,"set.off":`OFF`,"set.volume":`Volume`,"set.shake":`Camera shake`,"set.cue":`Sign of the coming blow`,"set.fps":`Show FPS`,"set.tips":`First-fight tips`,"set.tips.again":`SHOW AGAIN`,"set.lang":`Language`,"set.lang.auto":`Automatic`,"set.finisher":`Finisher slow-motion`,"fin.title":`Finisher!`,"fin.sub":`{name} falls`,"set.record":`{w} won · {l} lost`,"set.erase":`ERASE PROGRESS`,"set.erase.sure":`REALLY ERASE?`,"key.move":`Move`,"key.strike":`Strike`,"key.block":`Block`,"key.bash":`Shield blow`,"key.dodge":`Dodge`,"key.look":`Look`,"key.lock":`Lock on / off`,"key.pause":`Pause`,"key.move.m":`W A S D`,"key.strike.m":`Click (+ direction; hold: heavy blow)`,"key.block.m":`Hold right click + W A D S (or push the mouse) toward his blow`,"key.bash.m":`Block + click`,"key.dodge.m":`Space`,"key.lock.m":`F`,"key.pause.m":`Esc`,"key.move.t":`Left thumb`,"key.strike.t":`Attack (hold: heavy blow)`,"key.block.t":`Hold BLOCK, slide toward his blow`,"key.dodge.t":`Dodge`,"key.look.t":`Drag on the right`,"res.champion":`CHAMPION!`,"res.victory":`VICTORY`,"res.defeated":`DEFEATED`,"res.sub.champion":`Season {n} is yours. A new season begins: the same ten, tougher, for richer purses.`,"res.sub.won":`{name} yields`,"res.sub.fell":`{name} is down`,"res.sub.fell.n":`{name} is down · {n} of {of} beaten`,"res.sub.won.n":`{name} yields · {n} of {of} beaten`,"res.sub.lost":`{name} stands. Tougher armour saves your health.`,"res.winnings":`Winnings`,"res.consolation":`Consolation`,"res.purse":`Your purse`,"res.afford.set":`You can afford the {name} armour.`,"res.afford":`You can afford the {name}.`,"res.next":`NEXT RIVAL`,"res.again":`TRY AGAIN`,"res.school":`SCHOOL`,"res.train":`TRAIN`,"res.smith":`SMITH`,"res.xp":`+{n} XP`,"res.levelup":`LEVEL UP!`,"res.worked":`FEATS AT WORK`,"res.worked.n":`× {n}`,"res.gain.attr":`+{n} attribute point`,"res.gain.attrs":`+{n} attribute points`,"res.gain.tier":`New feat tier!`,"pay.purse":`Purse`,"pay.rematch":`Rematch purse`,"pay.champion":`Champion's purse`,"pay.crown":`Crown purse`,"pay.kept":`Armour kept ×{n}`,"pay.crowd":`The crowd liked it ({n}%)`,"pay.health":`Health left {n}%`,"pay.parries":`Parries ×{n}`,"pay.swift":`Swift victory`,"pay.title":`Champion of the arena`,"pay.show":`For a good show`,"pay.broken":`Armour broken ×{n}`,"pay.showmanship":`Showmanship +{n}%`,"lock.crown":`Win a village crown`,"lock.great":`Enter the Great Amphitheatre`,"lock.season":`Win a season`,"lock.short.crown":`Village crown`,"lock.short.great":`Great arena`,"lock.short.season":`Win a season`,"fight.leave":`Leave the fight`,"hud.round":`ROUND {n}`,"hud.click":`CLICK TO FIGHT`,"hud.tap":`TAP TO FIGHT`,"hud.paused.click":`PAUSED · CLICK TO FIGHT`,"hud.paused.tap":`PAUSED · TAP TO FIGHT`,"hud.hint":`WASD move · Click attack (+ direction) · Hold: heavy · Right click + W/A/D/S (or push the mouse): block that side · Block + click: shield · Space dodge · E signature · R feat`,"say.fight":`FIGHT!`,"say.victory":`VICTORY`,"say.defeated":`DEFEATED`,"say.bash":`SHIELD BASH`,"say.knockdown":`KNOCKDOWN`,"say.knocked":`KNOCKED DOWN`,"say.parry":`PARRY!`,"say.parried":`PARRIED!`,"say.guardbreak":`GUARD BREAK`,"say.rage":`RAGE!`,"say.wind":`SECOND WIND`,"say.disarm":`DISARMED HIM!`,"say.disarmed":`YOUR WEAPON!`,"say.winded":`OUT OF BREATH`,"say.surge":`LAST EFFORT!`,"say.surge.rival":`HE RALLIES`,"say.ovation":`THE CROWD ROARS!`,"say.scar.leg":`HIS LEG IS HURT`,"say.scar.arm":`HIS ARM IS HURT`,"say.scar.body":`HE IS WINDED FOR GOOD`,"say.scar.head":`A BLOW TO THE HEAD`,"say.scarred.leg":`YOUR LEG IS HURT`,"say.scarred.arm":`YOUR ARM IS HURT`,"say.scarred.body":`YOUR RIBS ARE HURT`,"say.scarred.head":`YOUR HEAD RINGS`,"wound.leg":`LEG`,"wound.arm":`ARM`,"wound.body":`RIBS`,"wound.head":`HEAD`,"hud.crowd":`CROWD`,"touch.target":`TARGET`,"hud.duo":`TWO RIVALS`,"hud.hint.duo":` · Q other rival`,"say.flank":`LOOK OUT`,"say.behind":`BEHIND YOU`,"say.onedown":`ONE DOWN`,"gate.duo":`Two rivals at once`,"pay.duo":`Purse for two`,"touch.attack":`ATTACK`,"touch.block":`BLOCK`,"touch.dodge":`DODGE`,"tip.skip":`Skip`,"tip.count":`{n} / {of} · T skips`,"tip.new":`NEW SKILL: {name}`,"tip.move":`MOVE`,"tip.move.m":`Walk with W A S D. You always face your rival.`,"tip.move.t":`Walk with your left thumb. You always face your rival.`,"tip.strike":`STRIKE`,"tip.strike.m":`Click to cut. Click again for a series of three.`,"tip.strike.t":`Tap ATTACK to cut. Tap again for a series of three.`,"tip.heavy":`HEAVY BLOW`,"tip.heavy.m":`Hold the click, then let go: slower, hits hard, breaks a raised shield.`,"tip.heavy.t":`Hold ATTACK: slower, hits hard, breaks a raised shield.`,"tip.block":`BLOCK`,"tip.block.m":`He attacks now. Hold the right mouse button to raise your shield.`,"tip.block.t":`He attacks now. Hold BLOCK to raise your shield.`,"tip.parry":`PARRY`,"tip.parry.m":`Hold the right mouse button and press to the side his blow comes from (W, A, D; S for a thrust), or push the mouse that way, just as his blade flashes: he reels, and your next blow is free.`,"tip.parry.t":`Hold BLOCK and slide your finger to the side his blow comes from just as his blade flashes: he reels, and your next blow is free.`,"tip.dodge":`DODGE`,"tip.dodge.m":`Space leaps out of the way (it costs stamina, the yellow bar).`,"tip.dodge.t":`DODGE leaps out of the way (it costs stamina, the yellow bar).`,"tip.win":`NOW WIN`,"tip.win.m":`Armour soaks up most of a blow. Break it off, then empty his health: the red bar.`,"tip.win.t":`Armour soaks up most of a blow. Break it off, then empty his health: the red bar.`,"armour.barbar":`Pit Fighter`,"armour.deri":`Leather`,"armour.gladyator":`Gladiator`,"armour.kuzeyli":`Northman`,"armour.zincir":`Chain`,"armour.lamel":`Lamellar`,"armour.hacli":`Crusader`,"armour.plaka":`Plate`,"armour.kara":`Black Knight`,"armour.altin":`Golden Champion`,"weapon.kilic":`Arming sword`,"weapon.pala":`Sabre`,"weapon.nacak":`Hand axe`,"weapon.hancer":`Twin daggers`,"weapon.topuz":`Mace`,"weapon.mizrak":`Spear`,"weapon.balta":`Twin axes`,"weapon.yaba":`Trident`,"weapon.agirkilic":`Great sword`,"weapon.teber":`Halberd`,"weapon.cekic":`War hammer`,"shield.pasli":`Rusty round shield`,"shield.kucuk":`Buckler`,"shield.skutum":`Scutum`,"shield.yuvarlak":`Round shield`,"shield.tahta":`Plank shield`,"shield.ucurtma":`Kite shield`,"shield.hasir":`Wicker shield`,"shield.utu":`Heater shield`,"shield.kule":`Tower shield`,"shield.dikenli":`Spiked shield`,"shield.gunes":`Sun shield`,"shield.yok":`No shield`,"rival.barbar":`Pit Fighter`,"rival.deri":`Poacher`,"rival.gladyator":`Gladiator`,"rival.kuzeyli":`Northman`,"rival.zincir":`Sergeant`,"rival.lamel":`Steppe Rider`,"rival.hacli":`Crusader`,"rival.plaka":`Iron Knight`,"rival.kara":`Black Knight`,"rival.altin":`Golden Champion`,"arena.sand-pit":`Sand pit`,"arena.village-pit":`Village fair pit`,"arena.amphitheatre":`Great amphitheatre`,"arena.amphitheatre.short":`Amphitheatre`,"arena.school":`The school`,"say.shake.off":`CAMERA SHAKE OFF`,"say.shake.on":`CAMERA SHAKE ON`,"say.cue.off":`BLOW SIGN OFF`,"say.cue.on":`BLOW SIGN ON`,"say.parry.n":`PARRY ×{n}`,"say.open":`WIDE OPEN!`,"say.answer":`BIG COUNTER!`,"tip.aim":`PARRY`,"tip.aim.m":`A sign shows where his blow comes from. Hold the right mouse button and press that way (W, A, D; S for a thrust) just before it lands: he reels, and your next blow is free.`,"tip.aim.t":`A sign shows where his blow comes from. Hold BLOCK and slide your finger that way just before it lands: he reels, and your next blow is free.`,"armour.hurda":`Scrap Iron`,"armour.agci":`Net Fighter`,"armour.bozkir":`Steppe Rider`,"armour.parali":`Sellsword`,"armour.aslan":`Lionskin`,"armour.kole":`Rags`,"rival.hurda":`Tinker`,"rival.agci":`Net Fighter`,"rival.bozkir":`Horse Archer`,"rival.parali":`Sellsword`,"rival.aslan":`Lion Hunter`,"rival.kole":`Slave`,"rival.s1b":`Cutpurse`,"rival.s3b":`Duellist`,"rival.f1b":`Raider`,"rival.f3b":`Watchman`,"rival.a2b":`Lancer`,"rival.a4b":`Hammer Knight`,"feat.hurda":`Scrapper`,"feat.hurda.text":`+{n}% damage to a rival lying on the ground.`,"feat.agci":`Tightening Net`,"feat.agci.text":`Every blow landed in a row adds +{n}% damage to the next (up to {under} blows).`,"feat.bozkir":`Rider's Charge`,"feat.bozkir.text":`The cut made out of a run does +{n}% damage.`,"feat.parali":`Paid in Full`,"feat.parali.text":`Every fight pays {n}% more gold.`,"feat.aslan":`Lion's Roar`,"feat.aslan.text":`Breaking a piece of the rival's armour gives {n} stamina back.`,"pay.paid":`Paid in full +{n}%`,"say.bind":`LOCKED! HAMMER ATTACK`,"say.bind.won":`THROWN BACK! HE IS OPEN`,"say.bind.down":`THROWN DOWN!`,"say.bind.lost":`HE THROWS YOU BACK`,"say.bind.fell":`HE THROWS YOU DOWN`,"say.shun":`HE SLIPS AWAY`,"rule.missio":`Fill the crowd. If you fall, they may spare you.`,"rule.mud":`The mud spreads. Fight on hard ground.`,"rule.sword":`No sword. Reach it. He will cut you off.`,"rule.mitte":`MITTE!`,"rule.mitte.sub":`The crowd spares you. Fight again.`,"say.mud":`MUD! YOU ARE SLOW`,"say.sun":`THE SUN IS IN YOUR EYES`,"say.stakes":`INTO THE STAKES!`,"say.stakes.you":`YOU HIT THE STAKES`,"say.wall":`INTO THE WALL!`,"say.wall.you":`YOU HIT THE WALL`,"say.burn":`INTO THE FIRE!`,"say.burn.you":`YOU ARE BURNING`,"hud.hint.touch":`Left thumb: move · ATTACK: tap to cut, hold for a heavy blow · BLOCK and slide: block that side · DODGE: leap away`,"card.new":`NEW MOVE`,"card.kick":`THE KICK`,"card.kick.m":`Two cuts caught on his shield, and the third click is a kick that knocks it open.`,"card.kick.t":`Two cuts caught on his shield, and the third tap is a kick that knocks it open.`,"card.branch":`CHOP AND SWEEP`,"card.branch.m":`Click, then HOLD the second click: a chop from above. Click, click, HOLD: a sweep all the way round.`,"card.branch.t":`Tap, then HOLD ATTACK: a chop from above. Tap, tap, HOLD: a sweep all the way round.`,"card.ram":`THE SHOULDER`,"card.ram.m":`W + click while his shield is up: your shoulder breaks his guard and drives him back. Drive him into the stakes.`,"card.ram.t":`Forward + ATTACK while his shield is up: your shoulder breaks his guard and drives him back. Drive him into the stakes.`,"card.bind":`WEAPONS LOCKED`,"card.bind.m":`When your blow and his meet, the blades lock. Hammer the click to throw him back.`,"card.bind.t":`When your blow and his meet, the blades lock. Hammer ATTACK to throw him back.`,"card.gkick":`KICK FROM THE GROUND`,"card.gkick.m":`Knocked down with him standing over you? Click: a kick that throws him off.`,"card.gkick.t":`Knocked down with him standing over you? Tap ATTACK: a kick that throws him off.`,"say.kick":`KICK! GUARD OPEN`,"say.kick.open":`KICK!`,"say.ram":`SHOULDER! GUARD BROKEN`,"say.ram.open":`SHOULDER!`,"say.stumble":`MISSED!`,"say.cut":`CUT SHORT!`,"say.spare":`HONOUR! THE CROWD ROARS`,"tip.kick":`OPEN HIS GUARD`,"tip.kick.m":`His shield is up. Click three times: after two cuts on the shield the third is a kick that knocks it open.`,"tip.kick.t":`His shield is up. Tap ATTACK three times: after two cuts on the shield the third is a kick that knocks it open.`,"kit.notch.1":`Battle-nicked`,"kit.notch.2":`Veteran`,"kit.wins":`{n} fights won in it`,"kit.dented":`Dented`,"kit.dented.text":`Takes {n}% less until it is mended.`,"kit.repair":`Repair`,"kit.repair.all":`Repair all worn`,"kit.paint.tunic":`Tunic`,"kit.paint.plume":`Crest and plume`,"kit.paint.arms":`Arms of the shield`,"kit.paint.own":`As it comes`,"trophy.laurel":`Laurel Helm`,"trophy.laurel.job":`The crowd warms to you {n}% faster.`,"trophy.jade":`Jade Heart`,"trophy.jade.job":`Stamina comes back {n}% faster.`,"trophy.sun":`Mantle of the Sun`,"trophy.sun.job":`+{n} stamina.`,"care.btn":`Care`,"care.title":`ARMOUR CARE`,"care.repair":`Repair`,"care.paint":`Paint`,"care.trophies":`Trophies`,"care.dents":`{n} dented parts: each takes {p}% less until repaired.`,"care.dents.one":`1 dented part: it takes {p}% less until repaired.`,"care.armour":`Armour {a} of {b}`,"care.worn":`worn`,"care.kept":`not worn`,"care.sound":`Nothing is dented. Your armour is sound.`,"care.rule":`A helmet, chest or shoulders broken off or beaten below a third in a fight comes out dented.`,"care.paint.note":`Paint is free. It shows on your fighter at once.`,"care.paint.noshield":`Your weapon leaves no hand for a shield: the arms show when you carry one.`,"care.trophies.n":`Armour trophies won: {n}`,"care.trophy.on":`At work`,"care.trophy.off":`Wear {part} to use it.`,"care.trophy.away":`Put away: it looks and works as the bought part.`,"care.trophy.wear":`Wear it`,"care.trophy.plain":`Put away`,"care.yard":`{n} parts dented: repair`,"care.yard.one":`Armour dented: repair`,"care.barracks":`Armour trophies {n}`,"news.title":`YOUR ARMOUR`,"news.dent":`Your {part} got dented: repair it at the smith.`,"news.notch.1":`New notches: your {set} armour is battle-nicked.`,"news.notch.2":`Your {set} armour is a veteran's now.`,"show.finisher":`The last cut +{a}%`,"show.shieldwork":`The shield takes {a}% less`,"show.applause":`Favour +{a}%`,"show.darling":`The crowd's purse +{a}%`,"barracks.trophies":`Trophies`,"barracks.titles":`Titles`,"barracks.notitles":`None yet. Beat the champion of a chapter and they will have a name for you.`,"cup.next":`{a} of {b}`,"cup.top":`All three won`,"cup.pit":`Cup of the Pit`,"cup.fair":`Palm of the Fair`,"cup.arena":`The Golden Champion's cup`,"cup.seasons":`Seasons won`,"cup.sides":`Side fights`,"cup.wins":`Fights won`,"cup.gold":`Gold earned`,"cup.sets":`Whole armours`,"cup.master":`Weapons mastered`,"title.of.champion":`Champion of the Arena`,"title.of.fair":`Champion of the Fair`,"title.of.pit":`Champion of the Pit`,"title.of.roads":`Man of the Back Roads`,"title.of.veteran":`Veteran of the Sand`,"title.of.collector":`Keeper of Armours`,"title.of.rich":`The Golden Purse`,"title.of.blade":`Master of Arms`,"chip.long":`Long reach`,"chip.close":`Close in`,"chip.quick":`Quick`,"chip.slow":`Slow`,"chip.heavy":`Heavy blows`,"chip.wreck":`Breaks shields`,"chip.weak":`Weak on shields`,"chip.cross":`Crossed guard`,"style.reach":`Keep away`,"style.reach.what":`Blows at the very tip hit harder and throw him back; up close the spear is weak. Stay at its length.`,"style.bleed":`Bleed`,"style.bleed.what":`Every sting opens a cut that bleeds through his armour. Stay on him: with no new cut the wounds close.`,"style.crush":`Crush the guard`,"style.crush.what":`Every blow on his guard wears it down until it gives way. A mace turns blows aside badly.`,"style.riposte":`Parry and answer`,"style.riposte.what":`Easier to parry, and the quick answer after a parry cuts much deeper.`,"perk.reach.2":`The tip reaches closer in`,"perk.reach.3":`The tip hits harder`,"perk.bleed.2":`Up to 7 bleeding cuts`,"perk.bleed.3":`A sting on a bleeding man gives breath back`,"perk.crush.2":`His guard wears down faster`,"perk.crush.3":`A broken guard leaves him open longer`,"perk.riposte.2":`An even longer moment to parry`,"perk.riposte.3":`Every parry gives breath back`,"trait.daze":`Stuns`,"trait.wide":`Too wide to parry`,"trait.hook":`Hooks the guard`,"trait.quick":`Fastest`,"trait.through":`Hurts through the guard`,"trait.push":`Throws him back`,"trait.down":`Knocks down`,"trait.round":`Hits all round`,"say.hook":`GUARD HOOKED!`,"say.hooked":`YOUR GUARD IS HOOKED`,"say.daze":`STUNNED!`,"say.dazed":`YOU ARE STUNNED`,"say.crushed":`GUARD CRUSHED!`,"say.bleed":`HE BLEEDS`,"wcard.sig":`Signature`,"wcard.sig.locked":`Signature move: land {n} blows`,"wcard.good":`Good against him`,"wcard.bad":`Hard against him`,"touch.sig":`SKILL`,"arenas.title":`THE ARENAS`,"arenas.village":`THE VILLAGE SIDE`,"arenas.village.sub":`open to every fighter: grow here first`,"arenas.great":`THE GREAT ARENA`,"arenas.great.sub":`a level and an entry fee, paid once`,"arenas.season":`Season {n} of {m}: the same men, tougher, for richer purses`,"arenas.season.free":`Season {n}: free play. You are the champion of the arenas`,"arenas.rung":`Rung {n}`,"arenas.two":`Two at once`,"arenas.champion":`Arena champion`,"arenas.locked":`LOCKED`,"arenas.needs":`needs both:`,"arenas.inside":`Inside: {n} rivals`,"arenas.open":`OPEN THE GATE`,"arenas.gate":`THE GATE`,"arenas.crown":`Crown won`,"arenas.half":`Rematches pay half`,"arenas.next":`Next:`,"arenas.again":`Rematch:`,"arenas.beaten":`{n} of {of} beaten`,"arenas.paid":`Fee paid`,"arenas.enter":`ENTER`,"arenas.rematch":`REMATCH`,"diff.easy":`EASY`,"diff.medium":`MEDIUM`,"diff.hard":`HARD`,"hazard.mud":`mud`,"hazard.stakes":`stakes`,"hazard.braziers":`braziers`,"hazard.sun":`low sun`,"door.title":`THE GATE`,"door.level":`Level {n}`,"door.you":`You are LV {n}`,"door.fee":`Entry fee`,"door.fee.short":`Fee`,"door.have":`You have {n}`,"door.have.left":`You have {n} · {m} left after paying`,"door.have.short":`You have {n} · {m} short`,"door.still":`Still needed:`,"door.levels":`{n} levels`,"door.levels.one":`1 level`,"door.gold":`{n} gold`,"door.ready":`Both are yours: the gate can open`,"door.inside":`WHO WAITS INSIDE`,"door.purses":`purses {n}`,"door.yours":`THE GATE IS YOURS TO OPEN`,"door.shut":`THE GATE IS SHUT`,"door.asks":`The gatekeeper of a great arena asks two things of a fighter from the village pits.`,"door.note.ok":`Paid once. The arena stays open for good, and its fights can be fought in any order with the others.`,"door.note.level":`Win in the village pits to grow: {n} more levels. The fee is paid once, and the arena stays open for good.`,"door.note.gold":`Paid once, the arena stays open for good. Earn the missing {n} gold in the village: the {name} pays {m}, rematches pay half.`,"door.pay":`PAY`,"door.pay.enter":`& ENTER`,"door.later":`NOT NOW`,"door.back":`BACK TO THE VILLAGE`,"champ.title":`THE CHAMPION'S GATE`,"champ.rule":`The Golden Champion fights only a fighter who wears the great arena's crown and a crown of the village.`,"champ.open":`Two crowns are yours: the Golden Champion waits.`,"champ.crowns":`{n} of 3 crowns`,"champ.fight":`FIGHT`,"champ.shut":`GATE SHUT`,"crite.crown":`THE CROWN OF THE {name}`,"crite.final":`THE GOLDEN CHAMPION HAS FALLEN`,"crite.next":`WHAT NOW`,"crite.door":`Its gate asks level {n} and {m} gold, paid once.`,"crite.great":`Win its crown: with a village crown it opens the champion's gate.`,"crite.village":`One crown of the village more opens the champion's gate.`,"crite.gate":`THE CHAMPION'S GATE IS OPEN`,"crite.gate.say":`The Golden Champion waits for you.`,"intro.dream":`One day, you will stand here.`,"intro.but":`But first…`,"intro.where":`Thracia · AD 107`,"intro.bought":`Bought for thirty coins.`,"intro.sister":`His village burned. His sister sold.`,"intro.lanista":`“Fight, slave. Or die in the mud.”`,"intro.lanista.who":`— Orbilius, the lanista`,"intro.win":`Win, and Rome will know your name.`,"intro.title":`Slave to Champion`,"intro.first":`Your first fight`,"intro.skip":`SKIP`,"set.film":`Opening film`,"set.film.play":`WATCH`,"hint.close":`CLOSE IN`,"hint.strike":`CLICK: STRIKE`,"hint.strike.t":`TAP: STRIKE`,"hint.block":`HOLD: BLOCK`,"hint.block.t":`HOLD: BLOCK`,"hint.heavy":`HOLD: HEAVY BLOW`,"hint.heavy.t":`HOLD: HEAVY BLOW`,"hint.kick":`3RD CLICK: KICK`,"hint.kick.t":`3RD TAP: KICK`,"hint.aim":`BLOCK TOWARD HIS BLOW`,"hint.aim.t":`SLIDE TOWARD HIS BLOW`,"hint.dodge":`DODGE`,"hint.dodge.t":`DODGE`,"hint.armour":`BREAK HIS ARMOUR`,"ri.weak":`Weak spot`,"ri.weak.noshield":`No shield`,"ri.weak.slow":`Slow with the {w}`,"ri.weak.brittle":`Armour cracks fast`,"ri.weak.heavy":`Heavy on his feet`,"ri.weak.short":`Short reach`,"ri.weak.long":`Get inside his reach`,"ri.weak.light":`Light blows`,"ri.weak.none":`Few weak spots`,"ri.champion":`{arena} champion`,"ri.ranked":`Emperor’s Games · {rank}`,"ri.with":`and {name}, {epithet}`,"ri.skip":`CLICK TO FIGHT`,"ri.skip.t":`TAP TO FIGHT`,"set.rintro":`Rival intros`},ll=[{id:`en`,name:`English`},{id:`tr`,name:`Türkçe`},{id:`es`,name:`Español`},{id:`pt`,name:`Português`},{id:`ru`,name:`Русский`},{id:`de`,name:`Deutsch`},{id:`fr`,name:`Français`},{id:`it`,name:`Italiano`},{id:`pl`,name:`Polski`},{id:`id`,name:`Bahasa Indonesia`},{id:`vi`,name:`Tiếng Việt`},{id:`th`,name:`ไทย`},{id:`hi`,name:`हिन्दी`},{id:`ar`,name:`العربية`},{id:`zh`,name:`简体中文`},{id:`zh-TW`,name:`繁體中文`},{id:`ja`,name:`日本語`},{id:`ko`,name:`한국어`}],ul=new Set([`ar`]),dl={en:cl},fl=e=>ll.some(t=>t.id===e),pl=()=>ll.map(e=>e.id).filter(e=>dl[e]),ml={be:`ru`,kk:`ru`,uk:`ru`,uz:`ru`,ms:`id`,in:`id`};function hl(e){if(typeof e!=`string`||!e)return null;let t=e.trim().replace(/_/g,`-`).toLowerCase();if(/^zh\b/.test(t))return/-hans\b/.test(t)?`zh`:/-(hant|tw|hk|mo)\b/.test(t)?`zh-TW`:`zh`;if(/^yue\b/.test(t))return`zh-TW`;let n=t.split(`-`)[0],r=ml[n]??n;return fl(r)&&r!==`zh-TW`?r:null}function gl(){try{return hl(new URLSearchParams(location.search).get(`lang`))}catch{return null}}function _l(){try{for(let e of navigator.languages?.length?navigator.languages:[navigator.language]){let t=hl(e);if(t)return t}}catch{}return null}function vl(e,t=null){let n=hl(t),r=_l();return gl()??hl(e)??(n===`zh`&&r===`zh-TW`?r:n)??r??`en`}var yl=`en`,bl=cl,xl=()=>yl;function Sl(e){yl=dl[e]?e:`en`,bl=dl[yl]??cl;try{document.documentElement.lang=yl,document.documentElement.classList.toggle(`rtl`,ul.has(yl))}catch{}}function Cl(e,t){let n=bl[e]??cl[e]??e;return t?n.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):e):n}var wl=(e,t)=>Cl(e,t),Tl=[`hip`,`hipRot`,`chest`,`head`,`rh`,`blade`,`lh`,`shield`,`off`,`homeL`,`homeR`,`rElb`,`lElb`,`kick`],El=[`rh`,`lh`],Dl=[`blade`,`shield`,`off`,`rElb`,`lElb`],J={hip:[0,-.08,0],hipRot:[.3,.06,0],chest:[.12,.05,0],head:[0,0,0],rh:[.1,-.3,.2],blade:[-.3,.8,.5],lh:[.16,-.17,.33],shield:[-.42,.05,.9],off:[.28,.8,.52],homeL:[-.17,.24,-.15],homeR:[.2,-.22,.55],rElb:[.5,-.6,-.6],lElb:[-.7,-.6,-.2],kick:[0,0,0]},Y=(e,t=J)=>({...t,...e}),Ol=Y({hip:[0,-.03,0],hipRot:[.05,.2,0],chest:[.05,.1,0],rh:[.14,-.36,-.02],blade:[.2,-.55,-.8],lh:[.1,-.24,.22],shield:[-.8,0,.6],homeL:[-.11,0,0],homeR:[.11,0,0]}),kl=Y({hip:[0,-.12,-.02],hipRot:[.35,.1,0],chest:[.15,.1,0],head:[0,.1,0],lh:[.2,0,.38],shield:[-.5,.1,.86],rh:[.14,-.34,-.02],blade:[-.1,.55,.8],homeL:[-.16,.26,-.15],homeR:[.18,-.24,.6]}),Al=Y({hip:[0,-.1,.08],hipRot:[.05,.14,0],chest:[-.3,.12,0],lh:[0,.06,.55],shield:[-.8,.12,.6],rh:[.16,-.3,-.06],blade:[.1,.6,.6]},kl),jl=Y({hip:[0,-.07,-.12],hipRot:[.3,-.14,.04],chest:[.1,-.36,.14],head:[.15,-.3,.1],rh:[.3,-.26,.04],blade:[.5,.65,.3],lh:[-.14,-.26,.14],shield:[-.85,.1,.5]}),Ml=Y({hip:[0,-.1,-.1],hipRot:[.1,-.1,0],chest:[0,-.22,.12],head:[.2,-.25,.2],rh:[.32,-.3,0],blade:[.72,-.25,.5],lh:[-.25,-.3,.05],shield:[-.9,-.2,.3],homeL:[-.2,.08,-.3],homeR:[.2,-.16,.5]}),Nl=Y({hip:[0,-.24,0],hipRot:[.2,.2,0],chest:[.1,.2,0],rh:[.14,-.32,0],blade:[.3,.3,-.6],lh:[.14,-.14,.3]}),Pl=Y({hip:[0,-.1,0],hipRot:[.2,.12,0],chest:[.1,.14,0],head:[0,-.1,0],rh:[.2,-.26,-.08],blade:[.4,.2,-.7],lh:[.1,-.1,.26],homeL:[-.12,.08,-.2],homeR:[.13,-.08,.3]}),Fl=Y({hip:[0,-.3,0],hipRot:[.25,.22,0],chest:[.12,.2,0],rh:[.14,-.32,.04],blade:[.2,.4,-.5],lh:[.16,-.12,.34],homeL:[-.2,.2,-.2],homeR:[.22,-.2,.5]}),Il=Y({hip:[0,.035,0],hipRot:[.1,-.05,0],chest:[0,-.15,0],head:[0,-.25,0],rh:[.1,.5,.1],blade:[.05,1,.05],lh:[-.25,-.12,.2],shield:[-.8,.1,.5],homeL:[-.17,.06,-.25],homeR:[.17,.03,.25],rElb:[.8,-.2,-.3]}),Ll=Y({hip:[0,-.5,-.02],hipRot:[0,.15,0],chest:[0,.3,0],head:[0,.45,0],rh:[.1,-.12,.36],blade:[0,-.9,.4],lh:[-.05,-.36,.12],shield:[-.9,0,.4],homeL:[-.14,.3,0],homeR:[.14,-.42,.1]});Y({hip:[0,.04,0],hipRot:[0,0,0],chest:[0,0,0],rh:[.16,-.42,.08],blade:[.25,-.2,.95],lh:[-.16,-.36,.1],shield:[-.96,.05,.3],homeL:[-.14,.06,-.2],homeR:[.14,.04,.2],rElb:[.8,-.3,-.5],lElb:[-.8,-.3,-.5]});var Rl=Y({hip:[.02,-.06,-.05],hipRot:[.62,0,0],chest:[.58,-.04,-.05],rh:[.34,.1,-.12],blade:[.72,.34,-.6],lh:[.2,-.12,.36],homeL:[-.15,.36,-.1]}),zl=Y({hip:[0,-.1,.12],hipRot:[0,.1,0],chest:[-.15,.18,.05],rh:[.05,.02,.52],blade:[-.3,.25,.92],lh:[.08,-.18,.28],homeL:[-.15,.36,-.1]}),Bl=Y({hip:[-.02,-.14,.16],hipRot:[-.35,.14,0],chest:[-.5,.25,.08],rh:[-.3,-.34,.26],blade:[-.55,-.45,.7],lh:[-.02,-.2,.2],shield:[-.7,.05,.7],homeL:[-.15,.36,-.1]}),Vl=Y({hip:[-.02,-.12,.1],hipRot:[-.4,.08,0],chest:[-.55,.12,0],rh:[-.34,-.05,.22],blade:[-.75,.35,-.25],lh:[-.05,-.25,.15],shield:[-.8,0,.6],homeL:[-.15,.36,-.1]}),Hl=Y({hip:[0,-.12,.13],hipRot:[.05,.1,0],chest:[0,.15,0],rh:[.1,-.02,.52],blade:[-.45,.1,.9],lh:[-.02,-.22,.2],shield:[-.7,0,.7],homeL:[-.15,.36,-.1],homeR:[.17,-.1,.45]}),Ul=Y({hip:[.03,-.1,.14],hipRot:[.45,.08,0],chest:[.45,.1,-.04],rh:[.42,-.02,.2],blade:[.85,.15,.4],lh:[.1,-.2,.3],homeL:[-.15,.36,-.1],homeR:[.17,-.1,.45]}),Wl=Y({hip:[0,-.14,-.08],hipRot:[.6,.05,0],chest:[.4,0,0],rh:[.12,-.22,-.16],blade:[-.2,.08,.97],lh:[.22,-.1,.42],rElb:[.3,-.2,-1],homeL:[-.15,.3,-.1]}),Gl=Y({hip:[0,-.2,.26],hipRot:[-.3,.22,0],chest:[-.35,.22,0],rh:[-.02,.05,.56],blade:[-.05,.4,.92],lh:[-.05,-.22,.1],shield:[-.85,0,.5],homeL:[-.15,.5,-.05],homeR:[.17,-.25,.6]}),Kl=Y({hip:[0,-.06,-.06],hipRot:[.4,-.04,0],chest:[.3,-.1,0],rh:[.2,.1,-.06],blade:[.3,.9,-.2],lh:[.22,-.06,.4]}),ql=Y({hip:[.02,-.12,-.15],hipRot:[.55,-.1,0],chest:[.4,-.2,0],head:[0,-.05,0],rh:[.1,.42,-.1],blade:[.15,.72,-.68],lh:[.25,0,.42],shield:[-.4,.2,.9],homeL:[-.15,.3,-.1],rElb:[.9,-.1,-.3]}),Jl=Y({hip:[0,-.12,.12],hipRot:[.05,.12,0],chest:[0,.12,0],rh:[0,.25,.48],blade:[-.1,.8,.6],lh:[.1,-.15,.3],homeL:[-.15,.42,-.1]}),Yl=Y({hip:[0,-.34,.28],hipRot:[-.35,.36,0],chest:[-.3,.5,0],head:[0,-.2,0],rh:[-.12,-.38,.4],blade:[-.15,-.55,.82],lh:[-.08,-.25,.05],shield:[-.85,0,.5],homeL:[-.15,.42,-.1]}),Xl=Y({hip:[.03,-.16,-.15],hipRot:[.75,.02,0],chest:[.5,-.05,0],rh:[.18,-.05,-.22],blade:[-.93,0,.36],lh:[.2,-.08,.44],shield:[-.3,.05,.95],rElb:[.6,.3,-1],homeL:[-.15,.3,-.1],homeR:[.2,-.3,.6]}),Zl=Y({hip:[-.03,-.24,.34],hipRot:[-.55,.3,0],chest:[-.5,.2,0],rh:[-.08,.02,.56],blade:[.82,.02,.57],lh:[-.15,-.25,-.05],shield:[-.95,0,.2],homeL:[-.15,.62,-.05],homeR:[.18,-.34,.7]}),Ql=Y({hip:[.07,-.14,-.06],hipRot:[.8,0,.05],chest:[.6,-.05,-.08],rh:[.46,-.05,-.12],blade:[.85,.1,-.5],lh:[.2,-.14,.36],rElb:[.6,-.3,-.8],homeL:[-.2,.3,-.1],homeR:[.24,-.22,.5]}),$l=Y({hip:[0,-.2,.1],hipRot:[.05,.12,0],chest:[-.05,.14,0],rh:[.12,-.08,.54],blade:[.1,0,1],lh:[.05,-.2,.25],homeL:[-.24,.34,-.1],homeR:[.24,-.22,.5]}),eu=Y({hip:[-.09,-.2,.12],hipRot:[-.7,.14,-.04],chest:[-.7,.18,.06],rh:[-.42,-.1,.22],blade:[-.95,0,.2],lh:[-.1,-.24,.1],shield:[-.9,0,.4],homeL:[-.26,.34,-.1],homeR:[.22,-.2,.45]}),tu=Y({hip:[-.07,-.14,-.04],hipRot:[-.6,.05,0],chest:[-.75,.1,0],rh:[-.4,0,.16],blade:[-.9,.15,-.35],lh:[-.08,-.26,.12],shield:[-.9,0,.4],homeL:[-.22,.3,-.1],homeR:[.22,-.2,.5]}),nu=Y({hip:[0,-.2,.1],hipRot:[0,.12,0],chest:[0,.14,0],rh:[.08,-.06,.55],blade:[-.15,0,1],lh:[-.04,-.24,.16],shield:[-.8,0,.6],homeL:[-.22,.32,-.1],homeR:[.24,-.2,.5]}),ru=Y({hip:[.09,-.2,.1],hipRot:[.7,.1,.04],chest:[.65,.1,-.06],rh:[.5,-.04,.1],blade:[.95,.05,.25],lh:[.14,-.2,.3],homeL:[-.2,.32,-.1],homeR:[.26,-.2,.45]}),iu=Y({hip:[0,-.06,-.1],hipRot:[.45,-.1,0],chest:[.35,-.15,0],rh:[.22,.3,0],blade:[.3,.9,-.3],lh:[.18,-.1,.4],homeL:[-.17,.1,-.15],homeR:[.2,-.4,.55]}),au=Y({hip:[0,-.14,-.22],hipRot:[.1,-.14,0],chest:[-.25,.05,0],rh:[-.1,-.2,.5],blade:[-.3,-.2,.95],lh:[.12,-.12,.4],shield:[-.4,.1,.9],homeL:[-.17,.05,-.15],homeR:[.2,-.46,.55]}),ou=Y({hip:[0,0,.05],hipRot:[.5,.25,0],chest:[.5,.1,-.1],rh:[.3,.3,-.12],blade:[.6,.5,-.65],lh:[.1,-.1,.4],shield:[-.6,0,.8],homeL:[-.12,.4,0],homeR:[.14,-.4,.2]}),su=Y({hip:[0,-.32,.3],hipRot:[-.6,.4,0],chest:[-.6,.35,.1],rh:[-.3,-.3,.3],blade:[-.7,-.5,.5],lh:[-.15,-.25,0],shield:[-.95,0,.3],homeL:[-.16,.7,-.05],homeR:[.18,-.4,.6]}),cu=Y({hip:[0,-.3,0],hipRot:[-.5,.3,0],chest:[-.5,.3,0],rh:[-.3,-.4,.15],blade:[-.6,-.7,.3],lh:[0,-.2,.2],shield:[-.9,0,.4],homeL:[-.2,.2,-.2],homeR:[.22,-.2,.5]}),lu=Y({hip:[0,-.16,.12],hipRot:[0,.1,0],chest:[.05,.05,0],rh:[.05,-.1,.54],blade:[0,.3,.95],lh:[.05,-.2,.25],homeL:[-.18,.4,-.1]}),uu=Y({hip:[.03,-.04,.16],hipRot:[.5,-.08,0],chest:[.5,-.15,-.05],rh:[.36,.36,.2],blade:[.6,.8,.1],lh:[.12,-.16,.32],rElb:[.9,-.2,-.2],homeL:[-.18,.4,-.1]}),du=Y({hip:[0,-.16,-.1],hipRot:[-.35,.1,0],chest:[-.3,.1,0],lh:[.16,-.05,.12],shield:[-.3,.1,.95],rh:[.2,-.3,-.1],blade:[.3,.5,-.6],homeL:[-.16,.2,-.15],homeR:[.2,-.26,.55]},kl),fu=Y({hip:[0,-.18,.3],hipRot:[.75,.25,0],chest:[.55,.15,0],lh:[.1,.05,.56],shield:[0,.1,1],rh:[.24,-.3,-.2],blade:[.4,.3,-.8],homeL:[-.14,.66,0],homeR:[.2,-.3,.6],lElb:[-.7,-.5,-.3]},kl),pu=Y({hip:[.04,-.2,-.04],hipRot:[.9,.05,0],chest:[.7,0,0],rh:[.4,.05,-.2],blade:[.7,.2,-.7],lh:[.1,-.1,.3],shield:[-.7,0,.7],rElb:[.6,-.2,-.8]}),mu=Y({hip:[0,-.05,.05],hipRot:[.1,.05,0],chest:[-.1,.05,0],rh:[.4,.02,.38],blade:[.75,0,.65],lh:[-.2,-.1,.1],shield:[-1,0,.1],homeL:[-.12,.05,-.1],homeR:[.12,-.05,.2]}),hu=Y({hip:[-.04,-.26,.16],hipRot:[-.6,.2,0],chest:[-.6,.25,.05],rh:[-.36,-.2,.28],blade:[-.9,-.2,.35],lh:[-.1,-.25,.1],shield:[-.9,0,.4],homeL:[-.2,.4,-.1],homeR:[.22,-.24,.5]}),gu=Y({hip:[0,-.12,-.04],hipRot:[.5,.08,0],chest:[.3,.05,0],lh:[.1,.02,.44],shield:[-.6,.1,.8],rh:[.16,.12,-.16],blade:[-.15,.1,1],rElb:[.7,.4,-.8]},kl),_u=Y({hip:[0,-.16,.26],hipRot:[-.4,.22,0],chest:[-.4,.12,0],lh:[.02,-.06,.36],shield:[-.8,.1,.6],rh:[-.04,.2,.52],blade:[0,-.08,1],homeL:[-.15,.56,-.05],homeR:[.18,-.3,.65]},kl),vu=Y({hip:[-.03,-.02,-.12],hipRot:[-.5,-.12,0],chest:[-.6,-.2,.05],head:[0,-.1,0],rh:[-.24,.42,.02],blade:[-.55,.65,-.55],lh:[-.06,-.2,.2],shield:[-.9,0,.4],rElb:[.5,.6,-.3],homeL:[-.16,.16,-.15],homeR:[.2,-.3,.5]}),yu=Y({hip:[0,-.14,.14],hipRot:[.1,.16,0],chest:[0,.2,0],rh:[.04,.16,.52],blade:[-.1,.6,.8],lh:[.02,-.24,.2],shield:[-.8,0,.6],homeL:[-.16,.5,-.1]}),bu=Y({hip:[.04,-.4,.3],hipRot:[.65,.4,.05],chest:[.5,.5,0],head:[0,-.25,0],rh:[.34,-.38,.28],blade:[.5,-.7,.5],lh:[.14,-.2,.3],shield:[-.5,.1,.85],homeL:[-.16,.56,-.1],homeR:[.22,-.34,.6]}),xu=Y({hip:[0,-.26,-.08],hipRot:[-.2,.2,0],chest:[-.2,.2,0],lh:[.14,-.1,.16],shield:[-.2,-.1,.97],rh:[.26,-.3,-.12],blade:[.5,.2,-.8]},kl),Su=Y({hip:[0,-.06,.42],hipRot:[.85,.32,0],chest:[.6,.1,0],head:[0,-.1,0],lh:[.06,.16,.54],shield:[.05,.35,.93],rh:[.3,-.26,-.26],blade:[.5,.1,-.85],homeL:[-.14,.72,0],homeR:[.2,-.2,.6],lElb:[-.7,-.5,-.3]},kl),Cu=Y({hip:[.02,-.16,-.04],hipRot:[.6,.1,0],chest:[.35,.1,0],rh:[.34,-.3,-.1],blade:[.8,-.1,-.6]},kl),wu=Y({hip:[-.02,-.2,.12],hipRot:[-.2,.16,0],chest:[-.4,.16,0],lh:[.16,-.04,.34],shield:[-.7,.1,.7],rh:[-.22,-.3,.42],blade:[-.85,-.15,.5],homeL:[-.16,.4,-.12]},kl),Tu=Y({hip:[0,-.62,-.3],hipRot:[0,-.55,0],chest:[0,-.35,0],head:[0,.3,0],rh:[.4,-.3,-.1],blade:[.9,-.1,.2],lh:[-.35,-.35,-.05],shield:[-.6,.7,.2],homeL:[-.2,.45,-.2],homeR:[.2,.5,.2]}),Eu=Y({hip:[-.02,-.16,.02],hipRot:[-.4,.1,0],chest:[-.2,.1,0],rh:[-.13,-.3,.42],blade:[-.66,-.7,.26]}),Du=Y({hip:[0,-.14,.12],hipRot:[0,.1,0],chest:[0,.12,0],rh:[.02,-.05,.52],blade:[-.35,-.15,.92]}),Ou=Y({hip:[.03,-.08,.14],hipRot:[.45,.05,0],chest:[.45,0,0],rh:[.36,.3,.2],blade:[.6,.75,.2]}),ku=Y({hip:[.02,-.04,0],hipRot:[.6,0,0],chest:[.5,-.1,0],rh:[.2,.34,-.12],blade:[.35,.6,-.7]}),Au=Y({hip:[0,-.12,.14],hipRot:[.1,.1,0],chest:[0,.1,0],rh:[.04,.1,.5],blade:[-.25,.45,.85]}),ju=Y({hip:[-.02,-.22,.22],hipRot:[-.4,.2,0],chest:[-.3,.2,0],rh:[-.13,-.3,.42],blade:[-.45,-.55,.7],homeR:[.18,-.3,.65],homeL:[-.15,.5,-.05]}),Mu=Y({hip:[0,-.1,.14],hipRot:[-.2,.12,0],chest:[-.2,.15,0],rh:[.05,.2,.46],blade:[-.2,.5,.84]}),Nu=Y({hip:[0,-.12,.1],hipRot:[0,.1,0],chest:[.05,.12,0],rh:[-.05,.02,.52],blade:[-.4,-.3,.86]}),Pu=Y({hip:[.02,-.14,-.06],hipRot:[.5,0,0],chest:[.5,-.05,0],rh:[.2,-.28,.1],blade:[-.3,.2,.93]}),Fu=Y({hip:[.02,0,-.04],hipRot:[.5,-.08,0],chest:[.4,-.18,0],head:[0,-.1,0],rh:[.14,.42,-.14],blade:[.1,.55,-.83]}),Iu=Y({hip:[0,-.1,.12],hipRot:[.1,.1,0],chest:[0,.1,0],rh:[.02,.22,.46],blade:[-.1,.6,.8]}),Lu=Y({hip:[0,-.22,.2],hipRot:[-.25,.22,0],chest:[-.3,.3,0],rh:[-.02,-.2,.46],blade:[-.2,-.32,.92],homeR:[.18,-.3,.62],homeL:[-.15,.5,-.05]}),Ru=Y({hip:[.02,-.1,-.04],hipRot:[.7,.05,0],chest:[.6,0,0],rh:[.42,.12,-.08],blade:[.75,.2,-.63]}),zu=Y({hip:[0,-.14,.12],hipRot:[.1,.1,0],chest:[.05,.1,0],rh:[.2,.05,.5],blade:[-.5,.05,.86]}),Bu=Y({hip:[-.02,-.16,.16],hipRot:[-.5,.14,0],chest:[-.5,.12,0],rh:[-.06,-.08,.48],blade:[-.95,-.1,.2],homeR:[.18,-.3,.6],homeL:[-.15,.5,-.05]}),Vu=Y({hip:[-.02,-.08,.02],hipRot:[-.6,.05,0],chest:[-.55,0,0],rh:[-.14,.18,.4],blade:[-.85,.3,-.43]}),Hu=Y({hip:[0,-.14,.14],hipRot:[-.05,.1,0],chest:[-.05,.1,0],rh:[0,.08,.52],blade:[.4,.05,.9]}),Uu=Y({hip:[.02,-.2,.22],hipRot:[.5,.18,0],chest:[.5,.15,0],rh:[.4,-.1,.26],blade:[.9,-.15,.4],homeR:[.18,-.3,.62],homeL:[-.15,.5,-.05]}),Wu=Y({hip:[0,-.06,0],hipRot:[.3,0,0],chest:[.3,-.05,0],rh:[.3,.3,.05],blade:[.25,.9,-.35]}),Gu=Y({hip:[0,-.1,.1],hipRot:[.05,.08,0],chest:[0,.08,0],rh:[.12,.3,.44],blade:[-.05,.75,.66]}),Ku=Y({hip:[0,-.14,.16],hipRot:[-.15,.14,0],chest:[-.2,.15,0],rh:[.06,.12,.5],blade:[-.1,.05,.99]}),qu=Y({hip:[0,.03,-.04],hipRot:[.2,-.08,0],chest:[.15,-.2,0],head:[0,-.1,0],rh:[.2,.46,.02],blade:[.1,.8,-.6]}),Ju=Y({hip:[0,-.1,.12],hipRot:[0,.1,0],chest:[0,.1,0],rh:[.08,.34,.44],blade:[-.05,.7,.7]}),Yu=Y({hip:[0,-.28,.24],hipRot:[-.15,.3,0],chest:[-.2,.38,0],head:[0,-.2,0],rh:[.04,-.2,.48],blade:[-.08,-.4,.91],homeR:[.18,-.3,.64],homeL:[-.15,.5,-.05]}),Xu={sg_pala:{keys:[[0,J],[1,Ru,`out`],[1.5,zu,`in`],[2,Bu,`lin`],[2.4,Bu,`out`],[3,J,`io`]]},sg_pala2:{keys:[[0,Bu],[1,Vu,`out`],[1.5,Hu,`in`],[2,Uu,`lin`],[2.5,Uu,`out`],[3,J,`io`]]},sg_topuz:{keys:[[0,J],[1,Wu,`out`],[1.5,Gu,`in`],[2,Ku,`lin`],[2.3,Ku,`out`],[3,J,`io`]]},sg_topuz2:{keys:[[0,Ku],[1,qu,`out`],[1.5,Ju,`in`],[2,Yu,`lin`],[2.6,Yu,`out`],[3,J,`io`]]},sg_kilic:{keys:[[0,J],[1,Eu,`out`],[1.5,Du,`in`],[2,Ou,`lin`],[2.4,Ou,`out`],[3,J,`io`]]},sg_kilic2:{keys:[[0,Ou],[1,ku,`out`],[1.5,Au,`in`],[2,ju,`lin`],[2.5,ju,`out`],[3,J,`io`]]},sg_nacak:{keys:[[0,J],[1,Mu,`out`],[1.4,Nu,`in`],[2,Pu,`lin`],[2.4,Pu,`out`],[3,J,`io`]]},sg_nacak2:{keys:[[0,Pu],[1,Fu,`out`],[1.5,Iu,`in`],[2,Lu,`lin`],[2.6,Lu,`out`],[3,J,`io`]]},riposte:{keys:[[0,Al],[1,gu,`out`],[1.6,_u,`in`],[2.35,_u,`out`],[3,J,`io`]]},crusher:{keys:[[0,J],[1,vu,`out`],[1.5,yu,`in`],[2,bu,`lin`],[2.6,bu,`out`],[3,J,`io`]]},shove:{keys:[[0,kl],[1,xu,`out`],[1.6,Su,`in`],[2.4,Su,`out`],[3,J,`io`]]},counter:{keys:[[0,kl],[1,Cu,`out`],[2,wu,`in`],[2.4,wu,`out`],[3,J,`io`]]},down:{keys:[[0,Ml],[.2,Tu,`in`],[.6,Tu,`lin`],[.82,Ll,`io`],[1,J,`io`]]},stab:{keys:[[0,J],[1,Xl,`out`],[1.65,Zl,`in`],[2.4,Zl,`out`],[3,J,`io`]]},sweepL:{keys:[[0,J],[1,Ql,`out`],[1.45,$l,`in`],[2,eu,`lin`],[2.4,eu,`out`],[3,J,`io`]]},sweepR:{keys:[[0,J],[1,tu,`out`],[1.45,nu,`in`],[2,ru,`lin`],[2.4,ru,`out`],[3,J,`io`]]},backcut:{keys:[[0,J],[1,iu,`out`],[2,au,`in`],[2.4,au,`out`],[3,J,`io`]]},runcut:{keys:[[0,Ol],[1,ou,`out`],[2,su,`in`],[2.5,su,`out`],[3,J,`io`]]},rollcut:{keys:[[0,Fl],[1,cu,`out`],[1.5,lu,`in`],[2,uu,`lin`],[2.4,uu,`out`],[3,J,`io`]]},bash:{keys:[[0,kl],[1,du,`out`],[1.6,fu,`in`],[2.3,fu,`out`],[3,J,`io`]]},spin:{keys:[[0,J],[.45,Kl,`io`],[1,pu,`out`],[1.2,mu,`out`],[1.75,mu,`lin`],[2,hu,`in`],[2.5,hu,`out`],[3,J,`io`]]},l1:{keys:[[0,J],[.4,Rl,`out`],[1,Rl,`lin`],[1.55,zl,`in`],[2,Bl,`lin`],[2.35,Bl,`out`],[3,J,`io`]]},l2:{keys:[[0,Bl],[1,Vl,`out`],[1.5,Hl,`in`],[2,Ul,`lin`],[2.35,Ul,`out`],[3,J,`io`]]},l3:{keys:[[0,Ul],[1,Wl,`out`],[1.7,Gl,`in`],[2.4,Gl,`out`],[3,J,`io`]]},heavy:{keys:[[0,J],[.22,Kl,`out`],[1,ql,`io`],[1.5,Jl,`in`],[2,Yl,`lin`],[2.6,Yl,`out`],[3,J,`io`]]},hit:{keys:[[0,J],[.28,jl,`out`],[1,J,`io`]]},dodge:{keys:[[0,J],[.12,Nl,`out`],[.3,Pl,`out`],[.58,Pl,`lin`],[.72,Fl,`in`],[1,J,`io`]]},kneel:{keys:[[0,jl],[1,Ll,`io`]]},victory:{keys:[[0,J],[1,Il,`io`]]}},Zu=Y({hip:[.03,-.07,-.12],hipRot:[.1,-.14,-.05],chest:[-.3,-.3,-.16],head:[-.2,-.28,-.12],rh:[.2,-.3,.1],blade:[.2,.8,.4],lh:[.02,-.3,.2],shield:[-.6,.1,.75]}),Qu=Y({hip:[0,-.16,-.24],hipRot:[.25,-.26,.03],chest:[.05,-.5,.08],head:[.05,-.5,.05],rh:[.42,-.12,-.04],blade:[.8,.5,.1],lh:[-.3,-.14,.02],shield:[-.95,.2,.2],homeL:[-.19,.1,-.2],homeR:[.22,-.34,.5]}),$u=Y({hip:[.03,-.05,-.06],hipRot:[.38,-.05,.05],chest:[.24,-.13,.14],head:[.2,-.12,.12],rh:[.34,-.24,.06],blade:[.6,.6,.3],lh:[.02,-.2,.2],shield:[-.5,.1,.8],homeL:[-.15,.22,-.15],homeR:[.27,-.24,.5]}),ed=Y({hip:[-.03,-.05,-.06],hipRot:[.12,-.05,-.05],chest:[-.24,-.13,-.14],head:[-.2,-.12,-.12],rh:[.12,-.3,.14],blade:[-.1,.8,.45],lh:[-.2,-.24,.08],shield:[-.9,.1,.4],homeL:[-.25,.2,-.15],homeR:[.17,-.24,.5]}),td=Y({hip:[0,-.07,-.05],hipRot:[.3,.1,0],chest:[.1,.18,0],head:[0,.26,.06],rh:[.2,-.16,.16],blade:[.3,.75,.5],lh:[.02,-.08,.26],shield:[-.5,.45,.7],homeL:[-.2,.22,-.15],homeR:[.24,-.26,.55]}),nd=Y({hip:[0,-.1,-.22],hipRot:[.3,.2,0],chest:[.05,.3,0],head:[0,-.2,0],rh:[.16,-.22,.24],blade:[.35,.5,.7],lh:[-.02,-.2,.3],shield:[-.6,-.1,.75],homeL:[-.18,.12,-.15],homeR:[.2,-.34,.55]}),rd=Y({hip:[.09,-.14,-.18],hipRot:[.55,-.14,.1],chest:[.42,-.26,.26],head:[.36,-.26,.24],homeL:[-.12,.12,-.2],homeR:[.34,-.3,.5]},Qu),id=Y({hip:[-.09,-.14,-.18],hipRot:[-.05,-.14,-.1],chest:[-.42,-.26,-.26],head:[-.36,-.26,-.24],rh:[.2,-.2,.06],blade:[.1,.8,.3],homeL:[-.32,.1,-.2],homeR:[.14,-.3,.5]},Qu),ad=Y({hip:[0,-.09,-.1],hipRot:[.3,.06,0],chest:[.1,.2,.06],head:[0,.34,.1],rh:[.26,-.1,.12],lh:[-.06,-.04,.2],homeL:[-.22,.14,-.2],homeR:[.26,-.3,.5]},Qu),od=Y({hip:[0,-.18,-.34],hipRot:[.3,.44,0],chest:[.05,.5,0],head:[0,-.3,0],rh:[.2,-.2,.22],blade:[.5,.4,.6],lh:[-.08,-.2,.26],homeL:[-.19,.02,-.2],homeR:[.22,-.42,.5]},Qu),sd=Y({hip:[0,-.04,.05],hipRot:[0,.02,0],chest:[-.25,-.02,0],head:[0,-.08,0],rh:[-.02,.06,.54],blade:[-.05,.12,1],lh:[.12,-.22,.24],shield:[-.7,0,.7]}),cd=Y({hip:[0,.01,0],hipRot:[.15,-.04,0],chest:[.05,-.14,0],head:[0,-.2,0],rh:[.12,.48,.08],blade:[0,1,.1],lh:[.14,-.14,.34],rElb:[.8,-.2,-.3]});Object.assign(Xu,{hitR:{keys:[[0,J],[.28,Zu,`out`],[1,J,`io`]]},hitHard:{keys:[[0,J],[.22,Qu,`out`],[.5,Qu,`lin`],[1,J,`io`]]},hit_left:{keys:[[0,J],[.26,$u,`out`],[1,J,`io`]]},hit_right:{keys:[[0,J],[.26,ed,`out`],[1,J,`io`]]},hit_high:{keys:[[0,J],[.24,td,`out`],[1,J,`io`]]},hit_thrust:{keys:[[0,J],[.26,nd,`out`],[1,J,`io`]]},hitHard_left:{keys:[[0,J],[.22,rd,`out`],[.5,rd,`lin`],[1,J,`io`]]},hitHard_right:{keys:[[0,J],[.22,id,`out`],[.5,id,`lin`],[1,J,`io`]]},hitHard_high:{keys:[[0,J],[.2,ad,`out`],[.5,ad,`lin`],[1,J,`io`]]},hitHard_thrust:{keys:[[0,J],[.22,od,`out`],[.5,od,`lin`],[1,J,`io`]]},dare:{keys:[[0,J],[.22,sd,`io`],[.42,sd,`lin`],[.62,cd,`io`],[.82,cd,`lin`],[1,J,`io`]]},kneel2:{keys:[[0,jl],[.2,Qu,`out`],[.42,Ml,`io`],[.62,Ml,`lin`],[1,Ll,`in`]]}});var ld=Y({hip:[0,-.1,0],hipRot:[.3,.1,0],chest:[.1,.1,0],head:[0,.05,0],rh:[-.04,-.08,.26],blade:[0,1,.15],lh:[.08,-.02,.36],off:[0,1,.15],rElb:[.5,-.8,-.2],lElb:[-.5,-.8,-.2]}),ud=Y({hip:[0,-.16,-.04],chest:[.05,.2,0],head:[0,.25,0],rh:[-.12,.08,.3],lh:[.14,.1,.32]},ld),dd=Y({hip:[0,-.12,-.03],hipRot:[.2,.08,0],chest:[.05,.08,0],head:[0,.08,0],rh:[.02,.02,.42],blade:[-.9,.42,.1],lh:[.02,-.16,.3],shield:[-.7,0,.7],rElb:[.7,-.5,-.3]}),fd=Y({hipRot:[-.1,.08,0],chest:[-.3,.06,0],lh:[.02,-.08,.12],rh:[-.02,-.06,.3]},ld),pd=Y({hip:[0,-.12,.1],hipRot:[.5,.14,0],chest:[.45,.16,0],lh:[.14,.02,.62],rh:[0,-.1,.2],homeL:[-.16,.38,-.1]},ld),md=Y({hipRot:[.5,.06,0],chest:[.35,.04,0],rh:[.1,-.1,.06],lh:[.1,0,.34]},ld),hd=Y({hip:[0,-.12,.12],hipRot:[-.2,.14,0],chest:[-.45,.18,0],rh:[-.12,.02,.62],lh:[.04,-.06,.22],homeL:[-.16,.38,-.1]},ld),gd=Y({hip:[.02,-.14,-.06],hipRot:[.7,0,0],chest:[.6,-.06,0],rh:[.36,-.06,-.12],lh:[.12,0,.36],rElb:[1,-.1,-.4]},ld),_d=Y({hip:[0,-.12,.12],hipRot:[0,.12,0],chest:[-.2,.14,0],rh:[.12,.06,.52],lh:[.06,-.06,.24],homeL:[-.16,.38,-.1]},ld),vd=Y({hip:[-.02,-.14,.14],hipRot:[-.5,.16,0],chest:[-.65,.2,.06],rh:[-.34,.02,.3],lh:[.02,-.1,.18],homeL:[-.16,.38,-.1]},ld),yd=Y({hip:[0,-.5,.08],hipRot:[.1,.5,0],chest:[0,.55,0],head:[0,.2,0],rh:[.02,-.6,.34],blade:[.5,.1,.85],lh:[.04,-.3,.22],shield:[-.8,.2,.5],homeL:[-.14,.32,0],homeR:[.14,-.4,.1]}),bd=Y({hip:[0,-.16,-.08],hipRot:[0,.4,0],chest:[0,.42,0],head:[0,.3,0],rh:[.02,-.5,.16],blade:[.3,-.4,.85],lh:[.02,-.48,.16],shield:[-.9,0,.4],homeL:[-.2,.08,-.2],homeR:[.2,.04,.2]}),xd=Y({hip:[0,-.2,-.1],chest:[0,.56,0],head:[0,.4,0]},bd),Sd=Y({hip:[0,-.74,-.42],hipRot:[0,-1.05,0],chest:[0,-.3,0],head:[0,-.3,.2],rh:[.5,-.1,-.2],blade:[.95,-.2,.1],lh:[-.5,-.12,-.2],shield:[-.4,.9,0],homeL:[-.22,.5,-.25],homeR:[.22,.56,.25]}),Cd=Y({hip:[-.1,-.02,-.1],hipRot:[-.25,-.3,-.15],chest:[.1,-.06,-.1],head:[.2,.25,0],rh:[.4,-.16,-.1],blade:[.55,.7,-.25],homeL:[-.14,.1,-.25],kick:[.46,.8,.25]}),wd=Y({hip:[-.2,-.02,.06],hipRot:[-.5,-.55,-.36],chest:[.2,-.1,-.15],head:[.3,.4,.2],rh:[.46,-.08,-.2],blade:[.75,.55,-.35],lh:[0,-.2,.25],homeL:[-.14,.1,-.3],kick:[.44,1,1]}),Td=Y({hip:[0,-.12,.04],hipRot:[.25,.1,0],chest:[.1,.08,0],rh:[-.04,.1,.48],blade:[-.6,.76,.25],lh:[.2,-.12,.3],rElb:[.7,-.5,-.4],homeL:[-.16,.5,-.1],homeR:[.2,-.3,.6]}),Ed=Y({hip:[0,-.24,-.06],hipRot:[.55,.3,0],chest:[.3,.26,0],head:[-.3,.1,0],lh:[.1,-.2,.18],shield:[-.7,.1,.7],rh:[.2,-.32,-.1],blade:[.3,.4,-.7],homeL:[-.16,.3,-.15],homeR:[.2,-.3,.55]}),Dd=Y({hip:[-.04,-.2,.44],hipRot:[1,.42,-.08],chest:[.42,.3,-.1],head:[-.7,.05,0],lh:[.16,-.22,.1],shield:[-.9,.1,.4],rh:[.26,-.3,-.24],blade:[.4,.2,-.85],homeL:[-.14,.74,0],homeR:[.2,-.3,.6],lElb:[-.8,-.4,.2]}),Od=Y({hip:[0,-.76,-.4],hipRot:[0,-1.12,0],chest:[0,-.22,0],head:[0,.35,0],rh:[.5,-.1,-.2],blade:[.95,-.2,.1],lh:[-.5,-.12,-.2],shield:[-.4,.9,0],homeL:[-.22,.2,-.25],homeR:[.22,.34,.25]}),kd=Y({hip:[0,-.5,.06],hipRot:[0,.72,0],chest:[0,.5,0],head:[0,-.55,0],rh:[.12,-.12,.52],blade:[.5,.05,.86],lh:[-.1,-.12,.52],shield:[-.5,.8,.3],homeL:[-.16,-.46,0],homeR:[.16,-.54,.1],rElb:[.8,-.3,-.4],lElb:[-.8,-.3,-.4]}),Ad=Y({hip:[0,-.34,0],hipRot:[0,.4,0],chest:[0,.34,0],head:[0,.3,0],rh:[.2,-.3,.3],blade:[.5,-.4,.7],lh:[-.2,-.3,.3],shield:[-.7,.4,.5],homeL:[-.16,-.3,0],homeR:[.16,-.4,.1]}),jd=Y({hip:[0,-.3,.06],hipRot:[0,.5,0],chest:[0,.3,0],head:[0,-.35,0],rh:[.14,-.2,.3],blade:[.2,.4,.8],lh:[-.02,-.4,.3],shield:[-.8,.3,.5]},Ll),Md=typeof location>`u`||new URLSearchParams(location.search).get(`kalkis`)!==`0`,Nd=Y({hip:[0,-.62,-.3],hipRot:[0,-.6,0],chest:[0,-.1,0],head:[0,.4,0],kick:[.3,.62,.15]},Od),Pd=Y({hip:[0,-.6,-.24],hipRot:[-.3,-.8,-.2],chest:[0,-.16,0],head:[0,.45,0],kick:[.4,.95,.9]},Od),Fd={on:typeof location>`u`||new URLSearchParams(location.search).get(`tekme`)!==`0`},Id=.45,Ld=.95,Rd=Y({hip:[0,-.05,-.04],hipRot:[-.12,-.22,-.04],chest:[.1,-.06,-.1],head:[.2,.25,0],rh:[.4,-.16,-.1],blade:[.55,.7,-.25],homeL:[-.12,.08,-.05],kick:[.12,.45,Id]}),zd=Y({hip:[-.03,-.04,.1],hipRot:[-.14,-.42,-.06],chest:[.2,-.1,-.15],head:[.3,.4,.2],rh:[.46,-.08,-.2],blade:[.75,.55,-.35],lh:[0,-.2,.25],homeL:[-.12,.08,-.12],kick:[.1,1,Ld]}),Bd=Y({hip:[0,-.62,-.12],hipRot:[0,-.8,0],chest:[0,-.1,0],head:[0,.4,0],kick:[.1,.5,Id]},Od),Vd=Y({hip:[0,-.62,.02],hipRot:[0,-.86,0],chest:[0,-.16,0],head:[0,.45,0],kick:[.1,.65,Ld]},Od);Object.assign(Xu,{kick:Fd.on?{keys:[[0,J],[1,Rd,`out`],[1.3,zd,`in`],[2.5,zd,`lin`],[2.78,Rd,`io`],[3,J,`io`]]}:{keys:[[0,J],[1,Cd,`out`],[1.3,wd,`in`],[2.55,wd,`lin`],[2.8,Cd,`io`],[3,J,`io`]]},bind:{keys:[[0,Td]]},shoulder:{keys:[[0,Ol],[1,Ed,`out`],[1.6,Dd,`in`],[2.4,Dd,`out`],[3,J,`io`]]},gkick:Fd.on?{keys:[[0,Od],[1,Bd,`out`],[1.3,Vd,`in`],[2.25,Vd,`lin`],[2.45,Bd,`io`],[2.7,Ll,`io`],[3,J,`io`]]}:{keys:[[0,Od],[1,Nd,`out`],[1.3,Pd,`in`],[2.3,Pd,`lin`],[2.6,Ll,`io`],[3,J,`io`]]},down:Md?{keys:[[0,Ml],[.1,Tu,`in`],[.2,Od,`out`],[.5,Od,`lin`],[.62,Tu,`io`],[.75,Ll,`io`],[.88,jd,`io`],[1,J,`io`]]}:{keys:[[0,Ml],[.12,Tu,`in`],[.24,Od,`out`],[.58,Od,`lin`],[.72,Tu,`io`],[.86,Ll,`io`],[1,J,`io`]]},downKnee:Md?{keys:[[0,Qu],[.1,Ad,`in`],[.2,kd,`out`],[.5,kd,`lin`],[.7,Ll,`io`],[.86,jd,`io`],[1,J,`io`]]}:{keys:[[0,Qu],[.12,Ad,`in`],[.24,kd,`out`],[.6,kd,`lin`],[.8,Ll,`io`],[1,J,`io`]]}});var Hd=typeof location>`u`||new URLSearchParams(location.search).get(`dusus`)!==`0`,Ud=Y({...Od,rh:[.46,-.06,-.12],blade:[.86,.14,.48],shield:[-.45,.85,.15],...Hd?{homeL:[-.22,.5,-.25],homeR:[.22,.5,.25]}:{}}),Wd=Y({...kd,hip:[0,-.4,.06]}),Gd=Y({...Ll,hip:[0,-.43,-.02],rh:[.16,-.12,.38],blade:[.3,.55,.78],lh:[-.06,-.26,.3],shield:[-.8,.3,.5],head:[0,.2,0]}),Kd=Y({...Qu,hip:[0,-.08,0],chest:[.05,-.28,.08],head:[.05,-.3,.05],homeL:Gd.homeL,homeR:Gd.homeR}),qd=Y({...Gd,hip:[0,-.39,-.02],hipRot:[0,.22,0],chest:[0,.18,0],head:[0,.05,0]}),Jd=Y({...jd,hip:[-.05,-.24,.16],head:[0,-.1,0],homeL:[Gd.homeL[0],.22,Gd.homeL[2]],homeR:[Gd.homeR[0],-.6,Gd.homeR[2]]});Object.assign(Xu,{buckle:{keys:[[0,Kd],[.3,qd,`in`],[.55,qd,`lin`],[.8,Jd,`io`],[1,J,`io`]]}}),Object.assign(Xu,{downM:{keys:[[0,Ml],[.12,Tu,`in`],[.22,Ud,`out`],[.5,Ud,`lin`],[.62,Tu,`io`],[.75,Gd,`io`],[.88,jd,`io`],[1,J,`io`]]},downKneeM:{keys:[[0,Qu],[.12,Ad,`in`],[.22,Wd,`out`],[.5,Wd,`lin`],[.7,Gd,`io`],[.86,jd,`io`],[1,J,`io`]]}});var Yd=Y({hip:Bd.hip,hipRot:Bd.hipRot,chest:Bd.chest,head:Bd.head,kick:Bd.kick},Ud),Xd=Y({hip:Vd.hip,hipRot:Vd.hipRot,chest:Vd.chest,head:Vd.head,kick:Vd.kick},Ud);Object.assign(Xu,{riseM:{keys:[[0,Ud],[.22,Tu,`io`],[.45,Gd,`io`],[.72,jd,`io`],[1,J,`io`]]},gkickM:{keys:[[0,Ud],[1,Yd,`out`],[1.3,Xd,`in`],[2.1,Xd,`lin`],[2.26,Yd,`io`],[2.45,Tu,`io`],[2.66,Gd,`io`],[2.84,jd,`io`],[3,J,`io`]]}});var Zd=(e,t)=>{let n={};for(let r in e)n[`wg_`+r]={keys:[[0,e[r][0]]]},n[`wd_`+r]={keys:[[0,e[r][0]],[.4,e[r][1],`out`],[1,t,`io`]]};return n},Qd=(e,t)=>{let n={};for(let r in e)n[`rp_`+r]=t(e[r][1],r);return n},$d=(e,t,n,r)=>({keys:[[0,e],[1,t,`out`],[1.6,n,`in`],[2.35,n,`out`],[3,r,`io`]]}),ef={high:[Y({rh:[-.02,.36,.34],blade:[-.95,.12,.25],head:[0,-.1,0],rElb:[.9,-.2,-.2]},dd),Y({chest:[.25,.08,0],rh:[.1,.38,.3],blade:[-.8,-.45,.35],rElb:[.9,-.2,-.2]},dd)],left:[Y({chest:[-.25,.08,0],rh:[-.36,-.02,.36],blade:[-.12,.97,.2]},dd),Y({chest:[-.4,.08,0],rh:[-.36,0,.46],blade:[-.3,.85,.43]},dd)],right:[Y({chest:[.15,.08,0],rh:[-.2,-.3,.42],blade:[.12,.97,.18]},dd),Y({chest:[.5,.08,0],rh:[.2,-.02,.36],blade:[.55,.8,.2]},dd)],thrust:[Y({rh:[-.13,-.3,.35],blade:[-.75,-.25,.6]},dd),Y({chest:[-.3,.08,0],rh:[-.25,-.3,.36],blade:[-.92,-.2,.33]},dd)]},tf=Y({hip:[0,-.14,-.04],hipRot:[.2,.1,0],chest:[.08,.08,0],rh:[0,.1,.44],blade:[0,.6,.8],rElb:[.7,-.5,-.4]},dd),nf=Y({hip:[0,-.12,-.04],hipRot:[.5,.08,0],chest:[.3,.05,0],rh:[.16,.12,-.16],blade:[-.15,.1,1],rElb:[.7,.4,-.8]},dd),rf=Y({hip:[0,-.16,.26],hipRot:[-.4,.22,0],chest:[-.4,.12,0],rh:[-.04,.2,.52],blade:[0,-.08,1],homeL:[-.15,.56,-.05],homeR:[.18,-.3,.65]},dd);Object.assign(Xu,{...Zd(ef,dd),...Qd(ef,e=>$d(e,nf,rf,J)),fists:{keys:[[0,ld]]},cover:{keys:[[0,ud]]},wblock:{keys:[[0,dd]]},fbind:{keys:[[0,tf]]},punchL:{keys:[[0,ld],[1,fd,`out`],[1.7,pd,`in`],[2.3,pd,`out`],[3,ld,`io`]]},punchR:{keys:[[0,ld],[1,md,`out`],[1.7,hd,`in`],[2.3,hd,`out`],[3,ld,`io`]]},hook:{keys:[[0,ld],[1,gd,`out`],[1.5,_d,`in`],[2,vd,`lin`],[2.5,vd,`out`],[3,ld,`io`]]},pickup:{keys:[[0,ld],[.45,yd,`io`],[.7,yd,`lin`],[1,J,`io`]]},pant:{keys:[[0,J],[.2,bd,`io`],[.4,xd,`io`],[.6,bd,`io`],[.8,xd,`io`],[1,J,`io`]]},rise:Md?{keys:[[0,Od],[.3,Tu,`io`],[.5,Nl,`io`],[.68,Pl,`out`],[.86,Fl,`in`],[1,J,`io`]]}:{keys:[[0,Tu],[.25,Nl,`io`],[.5,Pl,`out`],[.75,Fl,`in`],[1,J,`io`]]},fall:{keys:[[0,Qu],[.45,Tu,`in`],[1,Sd,`out`]]},finish_shield:{keys:[[0,J],[.2,fu,`out`],[.45,ql,`io`],[.62,Yl,`in`],[.8,Yl,`lin`],[1,Il,`io`]]},finish_pair:{keys:[[0,J],[.18,Ql,`out`],[.36,eu,`in`],[.5,tu,`out`],[.68,ru,`in`],[.82,ru,`lin`],[1,Il,`io`]]},finish_two:{keys:[[0,J],[.22,pu,`out`],[.4,mu,`out`],[.55,vu,`io`],[.7,bu,`in`],[.84,bu,`lin`],[1,Il,`io`]]},finish_pole:{keys:[[0,J],[.2,Xl,`out`],[.36,Zl,`in`],[.5,Wl,`out`],[.66,Gl,`in`],[.82,Gl,`lin`],[1,Il,`io`]]}});var af=e=>[-e[0],e[1],e[2]],of=(e,t=.3)=>({...e,lh:af(e.rh),off:af(e.blade),lElb:af(e.rElb),hipRot:[e.hipRot[0]*t,e.hipRot[1],e.hipRot[2]],chest:[e.chest[0]*t,e.chest[1],e.chest[2]*t]}),sf=e=>({...e,rh:af(e.lh),blade:af(e.off),rElb:af(e.lElb),lh:af(e.rh),off:af(e.blade),lElb:af(e.rElb),hip:[-e.hip[0],e.hip[1],e.hip[2]],hipRot:[.3-(e.hipRot[0]-.3)*.6,e.hipRot[1],-e.hipRot[2]],chest:[-e.chest[0],e.chest[1],-e.chest[2]]});function cf(e,t,n){let r=new Map([[J,e.guard],[Ol,e.run],[kl,e.block],[Al,e.parry]]),i=e=>{let n=r.get(e);return n||r.set(e,n=t(e)),n},a={};for(let e in Xu)a[e]={keys:Xu[e].keys.map(([e,t,n])=>[e,i(t),n])};return{...e,stagger:i(Ml),clips:{...a,...n(i)}}}var lf={lh:[-.1,-.24,.3],off:[-.4,.8,.42],lElb:[-.6,-.6,-.4]},uf=new Set([Ll,Tu,Ml,jl,Zu,Qu,$u,ed,td,nd,rd,id,ad,od,Pl,Nl,Fl,ld,ud,fd,pd,md,hd,gd,_d,vd,yd,bd,xd,Sd,Od,kd,Ad,Nd,Pd,Cd,wd,Rd,zd,Bd,Vd,Ed,Dd]),df=Y({rh:[.12,-.3,.2],blade:[-.02,.86,.5],...lf}),ff=e=>uf.has(e)?{...e,off:e===Ll?[.1,-.9,.4]:[-.5,.6,.6]}:{...e,...lf},pf=Y({lh:[-.14,-.36,.02],off:[-.2,-.5,-.8]},Ol),mf=Y({chest:[-.12,.1,0],rh:[-.15,.04,.38],blade:[-.55,.8,.22],lh:[.15,0,.42],off:[.55,.8,.22],rElb:[.7,-.6,-.3],lElb:[-.7,-.6,-.3]},kl),hf=Y({lh:[.12,.1,.5],off:[.75,.6,.25],rh:[.1,-.24,.12],blade:[-.2,.8,.5]},Al),gf=of(Y({hip:[0,-.1,-.1],hipRot:[.3,-.08,0],chest:[0,-.2,0],rh:[.1,.4,-.06],blade:[.2,.75,-.62],rElb:[.9,-.1,-.3],homeL:[-.15,.3,-.1]}),.5),_f=of(Y({hip:[0,-.12,.12],hipRot:[.1,.12,0],chest:[0,.12,0],rh:[.02,.22,.48],blade:[-.1,.8,.6],homeL:[-.15,.42,-.1]})),vf=of(Y({hip:[0,-.3,.26],hipRot:[.1,.34,0],chest:[0,.48,0],head:[0,-.2,0],rh:[-.02,-.34,.42],blade:[-.12,-.5,.86],homeL:[-.15,.42,-.1]})),yf=of(Il,1),bf=Y({chest:[0,-.1,0],head:[0,-.15,0],rh:[-.12,.34,.3],blade:[-.6,.75,.2],lh:[.12,.34,.3],off:[.6,.75,.2],rElb:[.8,-.3,-.3],lElb:[-.8,-.3,-.3]}),xf=Y({chest:[0,-.16,0],head:[0,-.2,0],rh:[.3,.3,.1],blade:[.5,.85,.1],lh:[-.3,.3,.1],off:[-.5,.85,.1],rElb:[.8,-.3,-.3],lElb:[-.8,-.3,-.3]}),Sf={rh:[.2,-.3,.12],blade:[.05,.35,.94]},Cf={lh:[-.2,-.3,.12],off:[-.05,.35,.94]},wf={cross:[Y({head:[0,-.1,0],rh:[-.12,.34,.34],blade:[-.7,.62,.3],lh:[.12,.34,.34],off:[.7,.62,.3]},mf),Y({rh:[-.02,.3,.3],blade:[-.5,.8,.3],lh:[.02,.3,.3],off:[.5,.8,.3]},mf)],high:[Y({head:[0,-.1,0],rh:[-.02,.36,.34],blade:[-.95,.12,.25],...Cf},mf),Y({rh:[.1,.38,.3],blade:[-.8,-.45,.35],...Cf},mf)],left:[Y({chest:[-.3,.1,0],lh:[-.1,0,.4],off:[-.12,.97,.2],...Sf},mf),Y({chest:[-.4,.1,0],lh:[-.14,.02,.48],off:[-.3,.85,.43],...Sf},mf)],right:[Y({chest:[.15,.1,0],rh:[-.2,-.3,.42],blade:[.12,.97,.18],...Cf},mf),Y({chest:[.5,.1,0],rh:[.2,-.02,.36],blade:[.55,.8,.2],...Cf},mf)],thrust:[Y({lh:[.2,-.28,.42],off:[.3,.7,.65],...Sf},mf),Y({chest:[-.2,.1,0],lh:[-.05,-.2,.46],off:[-.2,.75,.63],...Sf},mf)]},Tf=Y({hip:[0,-.14,-.04],hipRot:[.35,.08,0],chest:[.4,.1,0],rh:[.15,-.3,-.05],blade:[-.68,.05,.73],lh:[-.2,-.1,.3],off:[-.3,.8,.5]},df),Ef=Y({hip:[0,-.2,.24],hipRot:[-.3,.18,0],chest:[-.45,.15,0],rh:[.2,-.12,.45],blade:[.68,-.05,.73],lh:[-.15,-.28,-.05],off:[.5,.1,.86],homeR:[.18,-.3,.62],homeL:[-.15,.5,-.05]},df),Df=Y({hip:[0,-.16,.26],hipRot:[.3,.18,0],chest:[.45,.12,0],lh:[-.3,.05,.4],off:[-.68,0,.73],rh:[.15,-.3,0],blade:[-.6,.15,.78],homeR:[.18,-.3,.62],homeL:[-.15,.5,-.05]},df),Of=Y({hip:[0,-.2,-.12],hipRot:[0,.1,0],chest:[0,.18,0],rh:[.08,-.3,-.02],blade:[-.1,.1,.99],lh:[-.08,-.3,-.02],off:[.1,.1,.99]},df),kf=Y({hip:[0,-.26,.34],hipRot:[0,.3,0],chest:[0,.3,0],head:[0,-.15,0],rh:[-.14,-.02,.5],blade:[-.08,-.1,.99],lh:[.14,-.02,.5],off:[.08,-.1,.99],homeR:[.18,-.3,.66],homeL:[-.15,.5,-.05]},df),Af=Y({hip:[.02,-.08,-.04],hipRot:[.7,.04,0],chest:[.6,0,0],rh:[.4,.1,-.05],blade:[.7,.4,-.6],lh:[.02,-.05,.36],off:[.6,.5,.6]},df),jf=Y({hip:[0,-.14,.12],hipRot:[.1,.1,0],chest:[.05,.1,0],rh:[.22,.02,.5],blade:[-.45,.1,.89],lh:[-.05,-.05,.48],off:[-.5,.2,.84]},df),Mf=Y({hip:[-.02,-.2,.2],hipRot:[-.5,.18,0],chest:[-.5,.15,0],rh:[-.1,-.1,.44],blade:[-.9,-.1,.42],lh:[-.4,-.14,.24],off:[-.9,-.05,-.43],homeR:[.18,-.3,.62],homeL:[-.15,.5,-.05]},df),Nf=Y({hip:[0,.02,-.08],hipRot:[0,-.08,0],chest:[0,-.2,0],head:[0,-.1,0],rh:[.32,.42,0],blade:[.3,.85,-.43],lh:[-.32,.42,0],off:[-.3,.85,-.43],homeL:[-.15,.3,-.1]},df),Pf=Y({hip:[0,-.12,.12],hipRot:[0,.12,0],chest:[0,.12,0],rh:[.2,.3,.4],blade:[0,.6,.8],lh:[-.2,.3,.4],off:[0,.6,.8],homeL:[-.15,.42,-.1]},df),Ff=Y({hip:[0,-.3,.26],hipRot:[0,.34,0],chest:[0,.45,0],head:[0,-.2,0],rh:[.08,-.14,.5],blade:[-.25,-.35,.9],lh:[-.08,-.14,.5],off:[.25,-.35,.9],homeR:[.18,-.3,.62],homeL:[-.15,.46,-.08]},df),If=cf({guard:df,run:pf,block:mf,parry:hf},ff,e=>{let t=e=>({...e,off:[.3,.9,.3]}),n=[e(Rl),e(zl),e(Bl)].map(sf);return{...Zd(wf,mf),...Qd(wf,(e,t)=>{let n=t===`left`||t===`thrust`;return $d(e,n?{...e,rh:[.2,-.24,-.04],blade:[-.1,.2,.97]}:{...e,lh:[-.2,-.24,-.04],off:[.1,.2,.97]},n?{...e,hip:[0,-.16,.26],chest:[-.4,.12,0],rh:[-.04,.2,.52],blade:[0,-.08,1]}:{...e,hip:[0,-.16,.26],chest:[.4,.12,0],lh:[.04,.2,.52],off:[0,-.08,1]},df)}),l2:{keys:[[0,e(Bl)],[1,n[0],`out`],[1.55,n[1],`in`],[2,n[2],`lin`],[2.35,n[2],`out`],[3,df,`io`]]},l3:{keys:[[0,n[2]],[1,gf,`out`],[1.6,_f,`in`],[2,vf,`lin`],[2.4,vf,`out`],[3,df,`io`]]},heavy:{keys:[[0,df],[.45,of(Kl,.6),`io`],[1,gf,`out`],[1.5,_f,`in`],[2,vf,`lin`],[2.6,vf,`out`],[3,df,`io`]]},sg_balta:{keys:[[0,df],[1,Af,`out`],[1.5,jf,`in`],[2,Mf,`lin`],[2.4,Mf,`out`],[3,df,`io`]]},sg_balta2:{keys:[[0,Mf],[1,Nf,`out`],[1.5,Pf,`in`],[2,Ff,`lin`],[2.6,Ff,`out`],[3,df,`io`]]},sg_hancer:{keys:[[0,df],[1,Tf,`out`],[1.6,Ef,`in`],[2.3,Ef,`out`],[3,df,`io`]]},sg_hancer2:{keys:[[0,Ef],[1,Ef,`out`],[1.6,Df,`in`],[2.3,Df,`out`],[3,df,`io`]]},sg_hancer3:{keys:[[0,Df],[1,Of,`out`],[1.6,kf,`in`],[2.5,kf,`out`],[3,df,`io`]]},crusher:{keys:[[0,df],[1,gf,`out`],[1.5,_f,`in`],[2,vf,`lin`],[2.6,vf,`out`],[3,df,`io`]]},bash:{keys:[[0,mf],[1,t(du),`out`],[1.6,t(fu),`in`],[2.3,t(fu),`out`],[3,df,`io`]]},shove:{keys:[[0,mf],[1,t(xu),`out`],[1.6,t(Su),`in`],[2.4,t(Su),`out`],[3,df,`io`]]},victory:{keys:[[0,df],[1,yf,`io`]]},dare:{keys:[[0,df],[.2,xf,`io`],[.36,bf,`in`],[.5,xf,`out`],[.64,bf,`in`],[.8,xf,`out`],[1,df,`io`]]}}}),Lf=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},Rf=(e,t,n={},r=J)=>Y({rh:[e[0]-.23,e[1],e[2]],blade:Lf(t),rElb:[.7,-.6,-.3],lElb:[-.8,-.4,.3],...n},r),zf=e=>({...e,rh:[e.rh[0]*.6-.12,e.rh[1],e.rh[1]<.12?Math.max(e.rh[2],.3):e.rh[2]]}),Bf=Y({rh:[.08,-.3,.2],blade:[-.62,.7,.35],rElb:[.8,-.4,-.5],lElb:[-.7,-.5,.4]}),Vf=Y({rh:[.08,-.3,.22],blade:[-.58,.72,.36],rElb:[.8,-.4,-.5],lElb:[-.7,-.5,.4]},Ol),Hf=Y({rh:[.02,-.2,.36],blade:[-.7,.68,.2]},kl),Uf=Y({rh:[-.2,-.08,.36],blade:[-.38,.9,.16]},kl),Wf=Y({rh:[-.1,0,.46],blade:[-.7,.68,.1]},Al),Gf=Y({hip:[0,-.2,-.1],hipRot:[0,.16,0],chest:[0,.14,0],rh:[.02,-.12,.14],blade:[-.95,.3,.05]},kl),Kf=Y({hip:[0,-.12,.34],hipRot:[.2,.26,0],chest:[.1,.12,0],rh:[-.02,.02,.5],blade:[-.95,.3,.1],homeL:[-.14,.68,0],homeR:[.2,-.26,.6]},kl),qf=Y({rh:[-.02,.22,.42],blade:[-1,.1,0],rElb:[.8,-.5,.2],lElb:[-.8,-.5,.2]},Il),Jf=Y({hip:[0,-.06,.04],chest:[-.1,0,0],rh:[-.02,-.1,.34],blade:[-1,.1,0]}),Yf={homeL:[-.15,.3,-.1]},Xf={homeL:[-.15,.46,-.08],homeR:[.19,-.26,.58]},Zf=e=>({right:t=>[Rf(e?[.06-.06*t,.02,.38]:[.05-.08*t,-.24,.4],e?[.3+.4*t,.94-.3*t,-.1]:[.25+.12*t,.92-.2*t,-.12],{hip:[.02,-.1,-.14],hipRot:[.6,-.06,0],chest:[.45,-.08,0],...Yf}),Rf(e?[.04,-.08,.42]:[.27,-.24,.22],[-.6,(e?.5:.45)-.4*t,.6],{hip:[0,-.12,.12],hipRot:[.5,.08,0],chest:[.45,.08,0],...Xf}),Rf(e?[0,-.22,.4]:[.24,-.3,.16],e?[-.85,-.3+.22*t,.45]:[-.82,-.12+.15*t,.55],{hip:[0,-.2+.08*t,.22],hipRot:[.4,.15,0],chest:[.5,.15,0],head:[0,-.1,0],...Xf})],left:t=>[Rf(e?[0,.02,.4]:[.02,-.1,.4],e?[-.4-.3*t,.9-.4*t,-.05]:[-.45-.3*t,.85-.45*t,0],{hip:[-.02,-.1,-.1],hipRot:[.1,-.04,0],chest:[-.2,-.06,0],...Yf}),Rf(e?[0,-.1,.42]:[.27,-.26,.22],[-.75,.25-.2*t,e?.6:.58],{hip:[0,-.12,.12],hipRot:[.5,.08,0],chest:[.4,.08,0],...Xf}),Rf(e?[0,-.2,.42]:[.24,-.3,.16],e?[-.88,-.3+.25*t,.4]:[-.72,-.12+.15*t,.6],{hip:[.02,-.2+.08*t,.2],hipRot:e?[.6,.15,0]:[.7,.15,0],chest:e?[.5,.15,0]:[.6,.15,0],head:[-.5,-.1,0],...Xf})]}),Qf=Zf(!1),$f=Zf(!0),ep=Rf([.06,-.24,.42],[.25,.93,.05],{hip:[0,-.06,-.06],hipRot:[.4,-.04,0],chest:[.3,-.08,0]}),[,tp,np]=Qf.right(0),rp=Qf.right(.25)[0],[ip,ap,op]=Qf.right(.25),[sp,cp,lp]=Qf.left(.35),[up,dp,fp]=Qf.right(.6),[pp,mp,hp]=Qf.left(1),gp=Rf([.22,-.26,.22],[-.85,.06,.5],{hip:[0,-.06,.05],hipRot:[.5,.05,0],chest:[.45,.04,0],homeL:[-.12,.05,-.1],homeR:[.12,-.05,.2]}),_p={high:[Rf([.2,.36,.3],[-1,.08,.05],{head:[0,-.1,0]},Hf),Rf([.22,.3,.3],[-.85,-.45,.25],{},Hf)],left:[Rf([0,-.2,.4],[-.4,.9,-.15],{chest:[-.2,.08,0]},Hf),Rf([-.06,-.2,.4],[-.65,.75,-.1],{chest:[-.4,.08,0]},Hf)],right:[Rf([.08,-.3,.42],[-.45,.89,-.1],{chest:[.3,.08,0]},Hf),Rf([.2,-.34,.4],[-.2,.97,-.12],{chest:[.6,.08,0]},Hf)],thrust:[Rf([.2,-.32,.32],[-.82,-.14,.55],{},Hf),Rf([.2,-.3,.32],[-.95,-.12,.28],{chest:[-.25,.08,0]},Hf)]},vp={high:[Rf([-.04,.2,.38],[.95,.25,.15],{head:[0,-.1,0]},Uf),Rf([-.04,.16,.4],[.8,-.5,.3],{},Uf)],left:[Rf([-.06,-.04,.4],[-.15,.97,.15],{chest:[-.3,.08,0]},Uf),Rf([-.06,-.02,.48],[-.3,.85,.43],{chest:[-.4,.08,0]},Uf)],right:[Rf([.05,-.22,.42],[-.35,-.85,.4],{chest:[.2,.08,0]},Uf),Rf([.1,-.22,.42],[.1,-.92,.38],{chest:[.55,.08,0]},Uf)],thrust:[Rf([.02,-.2,.44],[-.4,-.82,.4],{},Uf),Rf([.01,-.2,.44],[-.62,-.71,.33],{chest:[-.25,.08,0]},Uf)]},yp={rh:[0,-.14,.36],blade:[-.9,.35,.1]},bp=(e,t,n=yp)=>cf(e,e=>uf.has(e)&&e!==Tu?{...e,...n}:zf(e),n=>({heavy:{keys:[[0,e.guard],[.45,ep,`io`],[1,rp,`out`],[1.5,tp,`in`],[2,np,`lin`],[2.6,np,`out`],[3,e.guard,`io`]]},crusher:{keys:[[0,e.guard],[1,rp,`out`],[1.5,tp,`in`],[2,np,`lin`],[2.6,np,`out`],[3,e.guard,`io`]]},sweepL:{keys:[[0,e.guard],[1,up,`out`],[1.45,dp,`in`],[2,fp,`lin`],[2.4,fp,`out`],[3,e.guard,`io`]]},sweepR:{keys:[[0,e.guard],[1,pp,`out`],[1.45,mp,`in`],[2,hp,`lin`],[2.4,hp,`out`],[3,e.guard,`io`]]},spin:{keys:[[0,e.guard],[.45,ep,`io`],[1,up,`out`],[1.2,gp,`out`],[1.75,gp,`lin`],[2,fp,`in`],[2.5,fp,`out`],[3,e.guard,`io`]]},bash:{keys:[[0,e.block],[1,Gf,`out`],[1.6,Kf,`in`],[2.3,Kf,`out`],[3,e.guard,`io`]]},shove:{keys:[[0,e.block],[1,Gf,`out`],[1.6,Kf,`in`],[2.4,Kf,`out`],[3,e.guard,`io`]]},victory:{keys:[[0,e.guard],[1,qf,`io`]]},dare:{keys:[[0,e.guard],[.22,Jf,`io`],[.42,Jf,`lin`],[.62,qf,`io`],[.82,qf,`lin`],[1,e.guard,`io`]]},...Zd(_p,e.block),...Qd(_p,t=>jp(Tp,Ep,t,e.guard)),...t(n)})),xp=Y({hipRot:[.55,.06,0],chest:[.5,0,0],rh:[-.03,-.33,.24],blade:[-.85,.1,.5],rElb:[.6,-.5,-.6],lElb:[-.8,-.5,-.2]}),Sp=Y({rh:[.04,-.04,.3],blade:[-.9,.42,.1]},kl),Cp=Y({rh:[0,.06,.4],blade:[-.8,.6,0]},Al),wp=(e,t,n,r,i=J)=>Y({hipRot:[.55,.06,0],chest:[.5,0,0],rh:[-.03-.87*e,-.33+t+.1*e,.24+.5*e],blade:[-.87,.1+n,.5],rElb:[.6,-.5,-.6],lElb:[-.8,-.5,-.2],...r},i),Tp=wp(-.2,0,0,{hip:[.02,-.12,-.1],homeL:[-.15,.3,-.1]}),Ep=wp(.25,0,0,{hip:[-.02,-.16,.2],hipRot:[.45,.2,0],homeL:[-.15,.48,-.05],homeR:[.18,-.26,.6]}),Dp=wp(-.2,.1,.08,{hip:[.02,-.1,-.12],homeL:[-.15,.3,-.1]}),Op=wp(.25,.1,.12,{hip:[-.02,-.18,.22],hipRot:[.45,.22,0],homeL:[-.15,.5,-.05],homeR:[.18,-.28,.62]}),kp=wp(-.22,0,0,{},Xl),Ap=wp(.25,.04,0,{},Zl),jp=(e,t,n=xp,r=xp)=>({keys:[[0,n],[1,e,`out`],[1.6,t,`in`],[2.35,t,`out`],[3,r,`io`]]}),Mp=wp(-.1,.12,.06,{hip:[.01,-.06,-.04]}),Np=wp(-.3,-.02,.04,{hip:[.03,-.24,-.2],hipRot:[.7,.05,0],homeL:[-.16,.28,-.12],homeR:[.2,-.32,.55]},Xl),Pp=wp(.28,.12,.1,{hip:[-.03,-.26,.42],hipRot:[.35,.22,0],chest:[.4,.02,0],homeL:[-.15,.7,-.05],homeR:[.18,-.4,.75]},Zl),Fp=wp(-.1,.14,-.12,{hip:[.01,-.04,-.04]}),Ip=wp(-.28,.06,-.14,{hip:[.03,-.14,-.18],hipRot:[.7,.05,0],homeL:[-.16,.28,-.12],homeR:[.2,-.32,.55]},Xl),Lp=wp(.26,-.02,-.24,{hip:[-.03,-.34,.38],hipRot:[.35,.3,0],chest:[.4,.14,0],homeL:[-.15,.68,-.05],homeR:[.18,-.4,.74]},Zl),Rp=wp(.12,.14,.22,{hip:[-.02,-.16,.26],hipRot:[.45,.1,0],chest:[.45,-.05,0],homeL:[-.15,.6,-.05],homeR:[.18,-.36,.7]},Zl),zp=bp({guard:xp,run:Vf,block:Sp,parry:Cp},()=>({l1:{keys:[[0,xp],[1,Tp,`out`],[1.6,Ep,`in`],[2.35,Ep,`out`],[3,xp,`io`]]},l2:{keys:[[0,Ep],[1,Dp,`out`],[1.6,Op,`in`],[2.35,Op,`out`],[3,xp,`io`]]},l3:{keys:[[0,Op],[1,kp,`out`],[1.65,Ap,`in`],[2.4,Ap,`out`],[3,xp,`io`]]},stab:jp(kp,Ap),riposte:jp(Tp,Ep),counter:jp(Dp,Op),sg_yaba:{keys:[[0,xp],[.55,Fp,`io`],[1,Ip,`out`],[1.6,Lp,`in`],[2,Lp,`lin`],[2.5,Rp,`out`],[3,xp,`io`]]},sg_mizrak:{keys:[[0,xp],[.6,Mp,`io`],[1,Np,`out`],[1.65,Pp,`in`],[2.5,Pp,`out`],[3,xp,`io`]]},runcut:jp(kp,Ap),rollcut:jp(Tp,Ep),backcut:jp(Dp,Op)})),Bp=(e,[t,n,r],i)=>({keys:[[0,e],[1,t,`out`],[1.5,n,`in`],[2,r,`lin`],[2.4,r,`out`],[3,i,`io`]]}),Vp=(e,[t,n,r],i)=>({keys:[[0,e],[.4,t,`out`],[1,t,`lin`],[1.5,n,`in`],[2,r,`lin`],[2.4,r,`out`],[3,i,`io`]]}),Hp=up,Up=Rf([.03,-.22,.42],[.28,.9,-.1],{hip:[.02,.02,-.14],hipRot:[.6,-.06,0],chest:[.45,-.08,0],head:[0,-.12,0],...Yf}),Wp=tp,Gp=Rf([.2,-.38,.3],[-.72,-.5,.48],{hip:[0,-.36,.24],hipRot:[.4,.1,0],chest:[.5,.1,0],head:[0,-.12,0],...Xf}),Kp=ip,qp=Rf([.24,-.3,.16],[-.8,-.16,.58],{hip:[0,-.26,.3],hipRot:[.4,.15,0],chest:[.5,.15,0],head:[0,-.1,0],...Xf}),Jp=Rf([.24,-.3,.16],[-.82,-.06,.55],{hip:[.02,-.2,0],hipRot:[.4,.15,0],chest:[.5,.15,0],head:[0,-.1,0],...Xf}),Yp=bp({guard:Bf,run:Vf,block:Hf,parry:Wf},()=>({l1:Vp(Bf,[ip,ap,op],Bf),l2:Bp(op,[sp,cp,lp],Bf),l3:jp(kp,Ap,lp,Bf),sg_teber:{keys:[[0,Bf],[1,Kp,`out`],[1.5,qp,`in`],[2,Jp,`lin`],[2.5,Jp,`out`],[3,Bf,`io`]]},sg_cekic:{keys:[[0,Bf],[.45,Hp,`io`],[1,Up,`out`],[1.45,Wp,`in`],[2,Gp,`lin`],[2.6,Gp,`out`],[3,Bf,`io`]]},stab:jp(kp,Ap,Bf,Bf),riposte:jp(Dp,Op,Wf,Bf),...Qd(_p,e=>jp(Dp,Op,e,Bf)),counter:Bp(Hf,[ip,ap,op],Bf),backcut:jp(Dp,Op,Bf,Bf),runcut:Bp(Bf,[ip,ap,op],Bf),rollcut:Bp(op,[sp,cp,lp],Bf)})),Xp=Y({rh:[-.14,.01,.37],blade:[-.08,.96,.26],rElb:[.7,-.6,-.3],lElb:[-.8,-.4,.3]}),Zp=Y({rh:[-.1,.18,.34],blade:[.15,.95,-.2],rElb:[.7,-.6,-.3],lElb:[-.8,-.4,.3]},Ol),Qp=Y({rh:[-.2,.02,.4],blade:[.3,.92,.2]},Al),$p=Y({rh:[-.1,.18,.38],blade:[0,1,.1],rElb:[.8,-.3,.3],lElb:[-.8,-.3,.3]},Il),em=[Rf([.2,.06,.3],[.78,.36,-.5],{hip:[.03,-.16,-.16],hipRot:[.85,.02,0],chest:[.6,0,0],...Yf}),$f.right(.25)[1],$f.right(.25)[2]],tm=$f.left(.35),nm=$f.right(.6),rm=$f.left(1),im=$f.left(.6),am=Rf([.06,-.1,.38],[-.15,.85,.5],{},Wl),om=Rf([.02,0,.47],[.7,.08,.7],{},Gl),sm=Rf([.06,-.1,.38],[-.15,.85,.5],{},Xl),cm=Rf([-.04,0,.44],[.87,.05,.5],{},Zl),lm=Rf([.04,.2,.36],[.12,.98,-.12],{hip:[0,0,-.06],hipRot:[.3,-.06,0],chest:[.2,-.12,0]}),um=$f.right(0),dm=Y({rh:[-.18,.08,.38],blade:Lf([.42,.86,-.1])},um[0]),fm=Y({rh:[-.18,.26,.3],blade:Lf([.2,.82,-.54]),hip:[.02,-.04,-.14]},um[0]),pm=Y({rh:[.02-.23,-.12,.42],blade:Lf([-.85,.05,.5])},gp),mm=Rf([.06,-.04,.34],[-.25,.95,-.15],{},xu),hm=Rf([.02,0,.5],[-.25,.95,-.15],{},Su),gm=Y({rh:[.02-.23,-.1,.44],blade:Lf([-.85,.15,.5])},gp),_m=Y({rh:[.02-.23,-.04,.43],blade:Lf([-.75,.4,.5])},gp),vm=Y({rh:[.08-.23,.14,.36],blade:Lf([.5,.85,-.15]),hip:[.02,.02,-.12]},um[0]),ym=Y({hip:[0,-.26,.24],head:[0,-.15,0]},um[2]),bm=bp({guard:Xp,run:Zp,block:Uf,parry:Qp},()=>({...Zd(vp,Uf),...Qd(vp,e=>jp(am,om,e,Xp)),l1:Vp(Xp,em,Xp),l2:Bp(em[2],tm,Xp),l3:jp(am,om,tm[2],Xp),stab:jp(sm,cm,Xp,Xp),riposte:jp(am,om,Qp,Xp),sweepL:Bp(Xp,nm,Xp),sweepR:Bp(Xp,rm,Xp),counter:Bp(Xp,em,Xp),runcut:Bp(Zp,em,Xp),backcut:Bp(Xp,em,Xp),rollcut:Bp(em[2],im,Xp),heavy:{keys:[[0,Xp],[.3,lm,`out`],[1,fm,`io`],[1.5,um[1],`in`],[2,um[2],`lin`],[2.6,um[2],`out`],[3,Xp,`io`]]},crusher:{keys:[[0,Xp],[1,dm,`out`],[1.5,um[1],`in`],[2,um[2],`lin`],[2.6,um[2],`out`],[3,Xp,`io`]]},spin:{keys:[[0,Xp],[.45,lm,`io`],[1,nm[0],`out`],[1.2,pm,`out`],[1.75,pm,`lin`],[2,nm[2],`in`],[2.5,nm[2],`out`],[3,Xp,`io`]]},bash:{keys:[[0,Uf],[1,mm,`out`],[1.6,hm,`in`],[2.3,hm,`out`],[3,Xp,`io`]]},shove:{keys:[[0,Uf],[1,mm,`out`],[1.6,hm,`in`],[2.4,hm,`out`],[3,Xp,`io`]]},sg_agirkilic:{keys:[[0,Xp],[.45,lm,`io`],[1,nm[0],`out`],[1.2,gm,`out`],[1.75,_m,`lin`],[2.1,fm,`in`],[2.5,fm,`out`],[3,Xp,`io`]]},sg_agirkilic2:{keys:[[0,fm],[1,vm,`out`],[1.5,um[1],`in`],[2,ym,`lin`],[2.6,ym,`out`],[3,Xp,`io`]]},victory:{keys:[[0,Xp],[1,$p,`io`]]},dare:{keys:[[0,Xp],[.22,$p,`io`],[.42,Xp,`io`],[.62,$p,`io`],[.82,$p,`lin`],[1,Xp,`io`]]}}),{rh:[-.14,.01,.37],blade:[.2,.95,.2]}),xm={shield:{guard:J,run:Ol,block:kl,parry:Al,stagger:Ml,clips:Xu},pair:If,two:Yp,pole:zp};function Sm(e){let t={};for(let n of Tl)t[n]=[e[n][0],e[n][1],e[n][2]];return t}function Cm(e,t){for(let n of Tl)e[n][0]=t[n][0],e[n][1]=t[n][1],e[n][2]=t[n][2]}var wm=e=>Math.hypot(e[0],e[1],e[2])||1e-6;function Tm(e,t,n,r){for(let i of Tl){let a=t[i],o=n[i],s=e[i];if(El.includes(i)||Dl.includes(i)){let e=wm(a),t=wm(o),n=a[0]/e+(o[0]/t-a[0]/e)*r,c=a[1]/e+(o[1]/t-a[1]/e)*r,l=a[2]/e+(o[2]/t-a[2]/e)*r,u=Math.hypot(n,c,l)||1e-6,d=El.includes(i)?e+(t-e)*r:1;s[0]=n/u*d,s[1]=c/u*d,s[2]=l/u*d}else s[0]=a[0]+(o[0]-a[0])*r,s[1]=a[1]+(o[1]-a[1])*r,s[2]=a[2]+(o[2]-a[2])*r}}var Em=e=>e*e*(3-2*e);function Dm(e,t){return t===`lin`?e:t===`in`?e*e:t===`out`?1-(1-e)*(1-e):Em(e)}function Om(e,t,n){let r=e.keys,i=r.length;if(t<=r[0][0]){Cm(n,r[0][1]);return}if(t>=r[i-1][0]){Cm(n,r[i-1][1]);return}let a=0;for(;r[a+1][0]<t;)a++;Tm(n,r[a][1],r[a+1][1],Dm((t-r[a][0])/(r[a+1][0]-r[a][0]),r[a+1][2]??`io`))}var km={...xm,great:bm};function Am(e){let t=new Map,n=new Map,r=e.clone();return jm(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function jm(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)jm(e.children[r],t.children[r],n)}var Mm=class extends Te{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new zm(e)}),this.register(function(e){return new Bm(e)}),this.register(function(e){return new Ym(e)}),this.register(function(e){return new Xm(e)}),this.register(function(e){return new Zm(e)}),this.register(function(e){return new Hm(e)}),this.register(function(e){return new Um(e)}),this.register(function(e){return new Wm(e)}),this.register(function(e){return new Gm(e)}),this.register(function(e){return new Rm(e)}),this.register(function(e){return new Km(e)}),this.register(function(e){return new Vm(e)}),this.register(function(e){return new Jm(e)}),this.register(function(e){return new qm(e)}),this.register(function(e){return new Im(e)}),this.register(function(e){return new Qm(e,Fm.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Qm(e,Fm.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new $m(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=d.extractUrlBase(e);a=d.resolveURL(t,this.path)}else a=d.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new j(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===eh){try{a[Fm.KHR_BINARY_GLTF]=new rh(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Fm.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new kh(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Fm.KHR_MATERIALS_UNLIT:a[t]=new Lm;break;case Fm.KHR_DRACO_MESH_COMPRESSION:a[t]=new ih(i,this.dracoLoader);break;case Fm.KHR_TEXTURE_TRANSFORM:a[t]=new ah;break;case Fm.KHR_MESH_QUANTIZATION:a[t]=new oh;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Nm(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Pm(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Fm={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Im=class{constructor(e){this.parser=e,this.name=Fm.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new P(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Xe);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Me(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Lt(s),o.distance=c;break;case`spot`:o=new Ge(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),xh(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Lm=class{constructor(){this.name=Fm.KHR_MATERIALS_UNLIT}getMaterialType(){return vt}extendParams(e,t,n){let r=[];e.color=new P(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Xe),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ee))}return Promise.all(r)}},Rm=class{constructor(e){this.parser=e,this.name=Fm.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},zm=class{constructor(e){this.parser=e,this.name=Fm.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pm(this.parser,e,this.name)===null?null:b}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qt(e,e)}return Promise.all(r)}},Bm=class{constructor(e){this.parser=e,this.name=Fm.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pm(this.parser,e,this.name)===null?null:b}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Vm=class{constructor(e){this.parser=e,this.name=Fm.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pm(this.parser,e,this.name)===null?null:b}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Hm=class{constructor(e){this.parser=e,this.name=Fm.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pm(this.parser,e,this.name)===null?null:b}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new P(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Xe)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ee)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Um=class{constructor(e){this.parser=e,this.name=Fm.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pm(this.parser,e,this.name)===null?null:b}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Wm=class{constructor(e){this.parser=e,this.name=Fm.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pm(this.parser,e,this.name)===null?null:b}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new P().setRGB(i[0],i[1],i[2],Xe),Promise.all(r)}},Gm=class{constructor(e){this.parser=e,this.name=Fm.KHR_MATERIALS_IOR}getMaterialType(e){return Pm(this.parser,e,this.name)===null?null:b}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);return n===null?Promise.resolve():(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3),Promise.resolve())}},Km=class{constructor(e){this.parser=e,this.name=Fm.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pm(this.parser,e,this.name)===null?null:b}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new P().setRGB(i[0],i[1],i[2],Xe),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ee)),Promise.all(r)}},qm=class{constructor(e){this.parser=e,this.name=Fm.EXT_MATERIALS_BUMP}getMaterialType(e){return Pm(this.parser,e,this.name)===null?null:b}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Jm=class{constructor(e){this.parser=e,this.name=Fm.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pm(this.parser,e,this.name)===null?null:b}extendMaterialParams(e,t){let n=Pm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Ym=class{constructor(e){this.parser=e,this.name=Fm.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Xm=class{constructor(e){this.parser=e,this.name=Fm.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Zm=class{constructor(e){this.parser=e,this.name=Fm.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Qm=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},$m=class{constructor(e){this.name=Fm.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==uh.TRIANGLES&&e.mode!==uh.TRIANGLE_STRIP&&e.mode!==uh.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new H,n=new I,a=new B,s=new I(1,1,1),c=new ht(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Bt(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new nn,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Bt(t.array,t.itemSize,t.normalized))}T.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},eh=`glTF`,th=12,nh={JSON:1313821514,BIN:5130562},rh=class{constructor(e){this.name=Fm.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,th),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==eh)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-th,i=new DataView(e,th),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===nh.JSON){let r=new Uint8Array(e,th+a,t);this.content=n.decode(r)}else if(r===nh.BIN){let n=th+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},ih=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Fm.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=hh[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=hh[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=dh[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Xe,n)})})}},ah=class{constructor(){this.name=Fm.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},oh=class{constructor(){this.name=Fm.KHR_MESH_QUANTIZATION}},sh=class extends et{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},ch=new B,lh=class extends sh{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return ch.fromArray(i).normalize().toArray(i),i}},uh={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},dh={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fh={9728:Ce,9729:We,9984:s,9985:on,9986:un,9987:Zt},ph={33071:p,33648:ae,10497:je},mh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hh={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},gh={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},_h={CUBICSPLINE:void 0,LINEAR:Jt,STEP:wt},vh={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function yh(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new k({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function bh(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function xh(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Sh(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Ch(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function wh(e){let t,n=e.extensions&&e.extensions[Fm.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Th(n.attributes):e.indices+`:`+Th(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Th(e.targets[n]);return t}function Th(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Eh(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Dh(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Oh=new H,kh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Nm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new St(this.options.manager):new At(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new j(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return bh(i,a,r),xh(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Fm.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(d.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=mh[r.type],t=dh[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ye(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=mh[r.type],o=dh[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Mt(f,u/s),t.cache.add(n,c)),p=new Ut(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ye(f,a,d);if(r.sparse!==void 0){let t=mh.SCALAR,n=dh[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ye(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=fh[n.magFilter]||1006,t.minFilter=fh[n.minFilter]||1008,t.wrapS=ph[n.wrapS]||1e3,t.wrapT=ph[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new $e(e);t.needsUpdate=!0,n(t)}),t.load(d.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),xh(e,a),e.userData.mimeType=a.mimeType||Dh(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Fm.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Fm.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Fm.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new z,g.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Dt,g.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return k}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Fm.KHR_MATERIALS_UNLIT]){let e=r[Fm.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new P(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Xe),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ee)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||vh.OPAQUE;if(l===vh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===vh.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==vt&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new Qt(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==vt&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==vt){let e=i.emissiveFactor;o.emissive=new P().setRGB(e[0],e[1],e[2],Xe)}return i.emissiveTexture!==void 0&&a!==vt&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ee)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),xh(n,i),t.associations.set(n,{materials:e}),i.extensions&&bh(r,n,i),n})}createUniqueName(e){let t=Re.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Fm.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return jh(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=wh(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Fm.KHR_DRACO_MESH_COMPRESSION]?i(o):jh(new nn,o,t),o.mode===uh.TRIANGLE_STRIP?e=e.then(e=>at(e,1)):o.mode===uh.TRIANGLE_FAN&&(e=e.then(e=>at(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,a=n.meshes[e],o=a.primitives,s=[];for(let e=0,t=o.length;e<t;e++){let t=o[e].material===void 0?yh(this.cache):this.getDependency(`material`,o[e].material);s.push(t)}return s.push(t.loadGeometries(o)),Promise.all(s).then(async function(n){let s=n.slice(0,n.length-1),c=n[n.length-1],l=[];for(let n=0,u=c.length;n<u;n++){let u=c[n],d=o[n],f,p=s[n];if(d.mode===uh.TRIANGLES||d.mode===uh.TRIANGLE_STRIP||d.mode===uh.TRIANGLE_FAN||d.mode===void 0){let e=a.isSkinnedMesh===!0,t=u.hasAttribute(`skinIndex`)&&u.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),f=e&&t?new kt(u,p):new r(u,p),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(d.mode===uh.LINES)f=new lt(u,p);else if(d.mode===uh.LINE_STRIP)f=new Ft(u,p);else if(d.mode===uh.LINE_LOOP)f=new ft(u,p);else if(d.mode===uh.POINTS)f=new A(u,p);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+d.mode);Object.keys(f.geometry.morphAttributes).length>0&&Ch(f,a),f.name=t.createUniqueName(a.name||`mesh_`+e),xh(f,a),d.extensions&&bh(i,f,d),t.assignFinalMaterial(f),l.push(f)}for(let n=0,r=l.length;n<r;n++)t.associations.set(l[n],{meshes:e,primitives:n});if(l.length===1)return a.extensions&&bh(i,l[0],a),l[0];let u=new _e;a.extensions&&bh(i,u,a),t.associations.set(u,{meshes:e});for(let e=0,t=l.length;e<t;e++)u.add(l[e]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new L(m.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new ke(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xh(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new H;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Wt(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Et(i,void 0,l);return xh(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Oh)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new I().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Ue:t.length>1?new _e:t.length===1?t[0]:new T,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),xh(o,i),i.extensions&&bh(n,o,i),i.matrix!==void 0){let e=new H;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new _e;n.name&&(i.name=r.createUniqueName(n.name)),xh(i,n),n.extensions&&bh(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Am(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof g||e instanceof $e)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}gh[i.path]===gh.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(gh[i.path]){case gh.weights:l=Ne;break;case gh.rotation:l=ve;break;case gh.translation:case gh.scale:l=f;break;default:switch(n.itemSize){case 1:l=Ne;break;default:l=f}}let u=r.interpolation===void 0?Jt:_h[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+gh[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Eh(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ve?lh:sh)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ah(e,t,n){let r=t.attributes,i=new Xt;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new I(t[0],t[1],t[2]),new I(a[0],a[1],a[2])),e.normalized){let t=Eh(dh[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new I,t=new I;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Eh(dh[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new zt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function jh(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=hh[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return xt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),xh(e,t),Ah(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Sh(e,t.targets,n)})}function Mh(e,t){let n=e.index?e.toNonIndexed():e;return t&&n.computeVertexNormals(),n.setAttribute(`uv`,new Ye(new Float32Array(n.attributes.position.count*2),2)),n}var Nh=(e,t,n,r=10)=>Mh(new ge(e,e,n-t,r).translate(0,(t+n)/2,0),!1),Ph=(e,t,n,r,i=1,a=1,o=1)=>Mh(new pt(e,12,8).scale(i,a,o).translate(t,n,r),!1),Fh=(e,t,n)=>Mh(new Kt(e,t,6,12).rotateX(Math.PI/2).translate(0,n,0),!1),Ih=(e,t,n,r,i,a,o=0)=>Mh(new an(e,t,n).translate(r,i,a).rotateY(o),!0);function Lh(e,t,r,i,a,o=[0,1,0],s=8){let c=new n(e,t,s).translate(0,t/2,0);return c.applyQuaternion(new B().setFromUnitVectors(new I(0,1,0),new I(...o).normalize())),Mh(c.translate(r,i,a),!0)}function Rh(e){let t=[],n=new I,r=new I,i=new I,a=new I,o=new I,s=([e,t,n,r])=>[new I(t,e,0),new I((t+n)/2,e,r),new I(n,e,0),new I((t+n)/2,e,-r)],c=(e,o,s,c)=>{a.crossVectors(n.copy(o).sub(e),r.copy(s).sub(e));let l=a.dot(i.copy(e).add(o).add(s).multiplyScalar(1/3).sub(c))<0;for(let n of l?[e,s,o]:[e,o,s])t.push(n.x,n.y,n.z)},l=e.map(s);for(let t=0;t+1<l.length;t++){let n=l[t],r=l[t+1];o.set((e[t][1]+e[t][2]+e[t+1][1]+e[t+1][2])/4,(e[t][0]+e[t+1][0])/2,0);for(let e=0;e<4;e++){let t=(e+1)%4;c(n[e],n[t],r[t],o),c(n[e],r[t],r[e],o)}}for(let[t,n]of[[0,1],[l.length-1,l.length-2]]){let r=l[t];o.set((e[n][1]+e[n][2])/2,e[n][0],0),c(r[0],r[1],r[2],o),c(r[0],r[2],r[3],o)}let u=new nn;return u.setAttribute(`position`,new Ye(new Float32Array(t),3)),Mh(u,!0)}var zh=e=>Mh(Rh(e.map(([e,t,n,r])=>[e,-n,-t,r])).rotateZ(-Math.PI/2),!0),Bh={topuz:()=>({wood:[Nh(.018,-.13,.48)],iron:[Ph(.056,0,.57,0,1,1.15,1),Nh(.027,.44,.5,8),Ph(.025,0,-.135,0),...[0,1,2,3,4,5].map(e=>Ih(.05,.13,.016,.068,.57,0,e*Math.PI/3)),Lh(.02,.08,0,.63,0)],leather:[Fh(.02,.006,-.075),Fh(.02,.006,.075)]}),cekic:()=>({wood:[Nh(.021,-.5,1.02)],iron:[Ih(.2,.11,.11,.03,.99,0),Ih(.035,.15,.15,.145,.99,0),Nh(.03,.9,1.06,8),Lh(.042,.17,-.07,.99,0,[-1,-.25,0],4),Lh(.022,.12,0,1.04,0),Ph(.028,0,-.5,0),Ih(.012,.26,.05,0,.8,0)],leather:[Fh(.023,.006,-.08),Fh(.023,.006,.08),Fh(.023,.006,.28),Fh(.023,.006,.44)]}),agirkilic:()=>({blade:[Rh([[.1,-.05,.05,.011],[1.05,-.044,.044,.01],[1.2,-.03,.03,.007],[1.32,-.004,.004,.002]])],iron:[Ih(.016,.62,.024,0,.45,0)],gold:[Ih(.38,.032,.036,0,.085,0),Ph(.026,-.19,.085,0),Ph(.026,.19,.085,0),Ph(.036,0,-.335,0),Fh(.021,.007,-.1)],dark:[Nh(.02,-.31,.07)]}),hancer:()=>({blade:[Rh([[.07,-.032,.032,.008],[.33,-.026,.026,.007],[.46,-.003,.003,.002]])],gold:[Ih(.12,.02,.028,0,.062,0),Ph(.022,0,-.084,0)],dark:[Nh(.017,-.072,.055)]}),yaba:()=>({wood:[Nh(.019,-.72,1.12)],iron:[Nh(.027,1.05,1.17,8),Ih(.26,.034,.032,0,1.18,0),Lh(.026,.09,0,-.72,0,[0,-1,0])],blade:[Rh([[1.18,-.016,.016,.012],[1.44,-.02,.02,.011],[1.48,-.04,.04,.01],[1.6,-.003,.003,.002]]),...[-.112,.112].map(e=>Rh([[1.18,e-.013,e+.013,.011],[1.36,e-.016,e+.016,.01],[1.39,e-.034,e+.034,.009],[1.49,e-.003,e+.003,.002]]))],leather:[Fh(.021,.006,-.09),Fh(.021,.006,.09),Fh(.021,.006,.26),Fh(.021,.006,.42)]}),teber:()=>({wood:[Nh(.02,-.75,1.28)],blade:[zh([[.012,1.06,1.24,.016],[.08,1.03,1.27,.013],[.16,.97,1.34,.008],[.21,.94,1.37,.0015]]),Rh([[1.27,-.022,.022,.013],[1.35,-.032,.032,.012],[1.62,-.003,.003,.002]])],iron:[Nh(.028,1,1.29,8),zh([[-.19,1.085,1.1,.002],[-.11,1.12,1.17,.008],[-.012,1.11,1.2,.012]]),Lh(.026,.09,0,-.75,0,[0,-1,0]),Ih(.012,.3,.052,0,.86,0)],leather:[Fh(.022,.006,-.09),Fh(.022,.006,.09),Fh(.022,.006,.3),Fh(.022,.006,.46)]})};function Vh(e){let t=[];for(let[n,r]of Object.entries(Bh))for(let[i,a]of Object.entries(r())){let r=nt(a);r.setAttribute(`_ao`,new Ye(new Float32Array(r.attributes.position.count).fill(1),1)),t.push({attach:`sword`,kind:i,tag:n,geo:r,mat:i}),e.includes(n)&&t.push({attach:`offhand`,kind:i,tag:n,geo:r,mat:i})}return t}var Hh={on:new URLSearchParams(location.search).get(`sallanma`)!==`0`},Uh={back:.2,side:.07,up:.08,flare:.07},Wh=55,Gh=80,Kh=7,qh=new I(0,.02,.2),Jh=.45;function Yh(){return{back:{value:new h},skirt:{value:new h},p:new I,v:new I,init:!1,t:0,phase:Math.random()*6.28,s:[0,0,0],sv:[0,0,0],hips:new I,yaw:0,skirtOn:!1,ph:0,most:0,inward:0,bad:!1}}var Xh=new B,Zh=new B,Qh=new I,$h=new I,eg=new I,tg=new I,ng=new I,rg=new I;function ig(e,t){let n=e.sway;if(!n||!Hh.on||!n.init)return;e.cuirass.getWorldQuaternion(Xh);let r=Math.random()<.5?-1:1;n.v.addScaledVector(eg.set(r*.7,.5,1.1).applyQuaternion(Xh),t*1.4),n.sv[0]+=r*t*.5,n.sv[2]+=t*.9}function ag(e,t,n=!1){let r=e.sway;if(!r||!Hh.on||t<=0)return;if(t=Math.min(t,.1),r.t+=t,og(e,r,t),n){r.back.value.set(0,0,0,0),r.init=!1;return}e.cuirass.updateWorldMatrix(!0,!1),e.cuirass.getWorldQuaternion(Xh),Zh.copy(Xh).invert(),tg.set(0,-1,0).applyQuaternion(Zh),$h.copy(qh).addScaledVector(tg.add(ng.set(0,1,0)),Jh),$h.x+=.012*Math.sin(r.t*1.3+r.phase),$h.z+=.008*(1+Math.sin(r.t*.9+r.phase*2)),e.cuirass.localToWorld(Qh.copy($h)),(!r.init||r.p.distanceToSquared(Qh)>1)&&(r.p.copy(Qh),r.v.set(0,0,0),r.init=!0);let i=Math.ceil(t/(1/120)),a=t/i;for(let e=0;e<i;e++)eg.copy(Qh).sub(r.p).multiplyScalar(Wh).addScaledVector(r.v,-3.2),r.v.addScaledVector(eg,a),r.p.addScaledVector(r.v,a);e.cuirass.localToWorld(ng.copy(qh)),eg.copy(r.p).sub(ng).applyQuaternion(Zh),Number.isFinite(eg.x+eg.y+eg.z)||(r.bad=!0,eg.set(0,0,0),r.v.set(0,0,0)),r.inward=Math.max(r.inward,-eg.z);let o=rg.copy(eg);if(eg.z=Math.min(Uh.back,Math.max(0,eg.z)),eg.x=Math.max(-Uh.side,Math.min(Uh.side,eg.x)),eg.y=Math.max(-.03,Math.min(Uh.up,eg.y)),eg.z!==o.z||eg.x!==o.x||eg.y!==o.y){let e=tg.copy(r.v).applyQuaternion(Zh);eg.z!==o.z&&(e.z=0),eg.x!==o.x&&(e.x*=.3),eg.y!==o.y&&(e.y=0),r.v.copy(e.applyQuaternion(Xh)),r.p.copy(ng).add(tg.copy(eg).applyQuaternion(Xh))}let s=(eg.z*eg.z+eg.x*eg.x)/(2*Jh);r.ph+=t*(1.5+25*Math.min(1,r.v.length())),r.back.value.set(eg.x,Math.min(Uh.up,eg.y+s),eg.z+.5*Math.abs(eg.x),r.ph%6283.185),r.most=Math.max(r.most,Math.hypot(r.back.value.x,r.back.value.y,r.back.value.z))}function og(e,t,n){e.hips.updateWorldMatrix(!0,!1),e.hips.getWorldPosition(Qh),(!t.skirtOn||t.hips.distanceToSquared(Qh)>1)&&(t.hips.copy(Qh),t.yaw=sg(e),t.skirtOn=!0);let r=sg(e),i=r-t.yaw;i=Math.atan2(Math.sin(i),Math.cos(i)),eg.copy(Qh).sub(t.hips).divideScalar(n),t.hips.copy(Qh),t.yaw=r,e.hips.getWorldQuaternion(Xh),eg.applyQuaternion(Xh.invert());let a=Math.hypot(eg.x,eg.z),o=[-eg.x*.02,-eg.z*.02,Math.min(.03,Math.abs(i/n)*.006+a*.004)];for(let e=0;e<3;e++){let r=(Math.max(-.06,Math.min(.06,o[e]))-t.s[e])*Gh-t.sv[e]*Kh;t.sv[e]+=r*n,t.s[e]+=t.sv[e]*n,Number.isFinite(t.s[e])||(t.bad=!0,t.s[e]=0,t.sv[e]=0)}let s=Math.hypot(t.s[0],t.s[1]),c=s>Uh.flare?Uh.flare/s:1;t.skirt.value.set(t.s[0]*c,t.s[1]*c,Math.max(0,Math.min(Uh.flare*.6,t.s[2])),0)}function sg(e){return e.hips.getWorldQuaternion(Xh),ng.set(0,0,-1).applyQuaternion(Xh),Math.atan2(ng.x,-ng.z)}var cg=35*Math.PI/180,lg=8*Math.PI/180,ug=V.hipY+V.waist,dg=ug+V.neck+.125,fg=.9,pg=null,mg=[],hg=!1,gg=new Map,_g={x:.108,y:-.03,z:-.162,yaw:-.421},vg=e=>new H().makeRotationY(e*_g.yaw).setPosition(e*_g.x,ug+_g.y,_g.z);function yg(){let e=(e,t,n,r=0)=>new H().makeRotationZ(r).setPosition(e,t,n),t=new H;gg.set(`hips`,e(0,V.hipY,0)).set(`chest`,e(0,ug,0)).set(`cuirass`,e(0,ug,0)),gg.set(`rimL`,vg(-1)).set(`rimR`,vg(1)),gg.set(`head`,e(0,dg,0)).set(`helmet`,e(0,dg,0));for(let[n,r]of[[-1,`L`],[1,`R`]]){let i=n*V.shoulderX,a=ug+V.shoulderY,o=n*Math.sin(cg),s=-Math.cos(cg);gg.set(`upper`+r,e(i,a,0,n*cg)).set(`fore`+r,e(i+o*V.upper,a+s*V.upper,0,n*cg)),gg.set(`pauldron`+r,e(n*(V.shoulderX+.012),a+.03,0));let c=n*V.hipX,l=V.hipY-V.hipDrop,u=n*Math.sin(lg),d=-Math.cos(lg),f=V.thigh+V.shin;gg.set(`thigh`+r,e(c,l,0,n*lg)).set(`shin`+r,e(c+u*V.thigh,l+d*V.thigh,0,n*lg)),gg.set(`foot`+r,e(c+u*f,l+d*f-V.ankleUp,-V.ankleBack)),gg.set(`hand`+r,t)}gg.set(`sword`,t).set(`offhand`,t).set(`shield`,t).set(`body`,t)}var bg=new URLSearchParams(location.search).get(`govde`),xg=bg===`v3`,Sg=bg===`v2`||xg,Cg=xg?`v3`:`v2b`,wg=null,Tg=null,Eg=Number(new URLSearchParams(location.search).get(`dolgu`)??.42),Dg=e=>`./`+e+({"feats/blood-a.jpg":`c3beac0473`,"feats/blood-b.jpg":`35424c0c0b`,"feats/cry-a.jpg":`2ed018de6b`,"feats/cry-b.jpg":`e9d4a39a43`,"feats/dare-a.jpg":`429c94fa29`,"feats/dare-b.jpg":`f7f81005aa`,"feats/firm-a.jpg":`f400b32da9`,"feats/firm-b.jpg":`c89b7cda45`,"feats/fourth-a.jpg":`73308b8931`,"feats/fourth-b.jpg":`2b51ac1b4a`,"feats/quake-a.jpg":`8a8e32aeb3`,"feats/quake-b.jpg":`06f318a462`,"feats/roll-a.jpg":`47e8273d6d`,"feats/roll-b.jpg":`f3e0f997be`,"feats/split-a.jpg":`c50d06fbc8`,"feats/split-b.jpg":`400d1d501f`,"feats/stance-a.jpg":`aef018f95e`,"feats/stance-b.jpg":`9f69e1d368`,"feats/verdict-a.jpg":`b543052254`,"feats/verdict-b.jpg":`d80053505f`,"feats/wall-a.jpg":`1739f6c3a5`,"feats/wall-b.jpg":`33d5071b51`,"feats/wind-a.jpg":`071ea4ff1c`,"feats/wind-b.jpg":`0dadeb92cd`,"models/fighter-v2-rakip.webp":`577d66b266`,"models/fighter-v2.glb":`594f56dc37`,"models/fighter-v3-rakip.png":`0cfbe0c226`,"models/fighter-v3.glb":`960b3cdf98`,"models/fighter.glb":`219f4274b2`,"sfx/bank.m4a":`01a2a703be`,"sfx/bank.ogg":`95015ea907`,"sfx/kalabalik.m4a":`f1cf95dd81`,"sfx/kalabalik.ogg":`4761c9335d`,"sfx/muzik-dovus.m4a":`5769daa954`,"sfx/muzik-dovus.ogg":`c90e88f986`,"sfx/muzik-gorkem.m4a":`e41bab6d73`,"sfx/muzik-gorkem.ogg":`f69e48274c`,"sfx/muzik-menu.m4a":`b267928d55`,"sfx/muzik-menu.ogg":`19caa3ec61`,"sfx/muzik-yenilgi.m4a":`fa9a851d05`,"sfx/muzik-yenilgi.ogg":`51228f895c`,"sfx/muzik-zafer.m4a":`4dc9aa6331`,"sfx/muzik-zafer.ogg":`0455c1de10`,"sfx/yeni.m4a":`86fd458ec8`,"sfx/yeni.ogg":`d094a332c1`}[e]?`?v=`+{"feats/blood-a.jpg":`c3beac0473`,"feats/blood-b.jpg":`35424c0c0b`,"feats/cry-a.jpg":`2ed018de6b`,"feats/cry-b.jpg":`e9d4a39a43`,"feats/dare-a.jpg":`429c94fa29`,"feats/dare-b.jpg":`f7f81005aa`,"feats/firm-a.jpg":`f400b32da9`,"feats/firm-b.jpg":`c89b7cda45`,"feats/fourth-a.jpg":`73308b8931`,"feats/fourth-b.jpg":`2b51ac1b4a`,"feats/quake-a.jpg":`8a8e32aeb3`,"feats/quake-b.jpg":`06f318a462`,"feats/roll-a.jpg":`47e8273d6d`,"feats/roll-b.jpg":`f3e0f997be`,"feats/split-a.jpg":`c50d06fbc8`,"feats/split-b.jpg":`400d1d501f`,"feats/stance-a.jpg":`aef018f95e`,"feats/stance-b.jpg":`9f69e1d368`,"feats/verdict-a.jpg":`b543052254`,"feats/verdict-b.jpg":`d80053505f`,"feats/wall-a.jpg":`1739f6c3a5`,"feats/wall-b.jpg":`33d5071b51`,"feats/wind-a.jpg":`071ea4ff1c`,"feats/wind-b.jpg":`0dadeb92cd`,"models/fighter-v2-rakip.webp":`577d66b266`,"models/fighter-v2.glb":`594f56dc37`,"models/fighter-v3-rakip.png":`0cfbe0c226`,"models/fighter-v3.glb":`960b3cdf98`,"models/fighter.glb":`219f4274b2`,"sfx/bank.m4a":`01a2a703be`,"sfx/bank.ogg":`95015ea907`,"sfx/kalabalik.m4a":`f1cf95dd81`,"sfx/kalabalik.ogg":`4761c9335d`,"sfx/muzik-dovus.m4a":`5769daa954`,"sfx/muzik-dovus.ogg":`c90e88f986`,"sfx/muzik-gorkem.m4a":`e41bab6d73`,"sfx/muzik-gorkem.ogg":`f69e48274c`,"sfx/muzik-menu.m4a":`b267928d55`,"sfx/muzik-menu.ogg":`19caa3ec61`,"sfx/muzik-yenilgi.m4a":`fa9a851d05`,"sfx/muzik-yenilgi.ogg":`51228f895c`,"sfx/muzik-zafer.m4a":`4dc9aa6331`,"sfx/muzik-zafer.ogg":`0455c1de10`,"sfx/yeni.m4a":`86fd458ec8`,"sfx/yeni.ogg":`d094a332c1`}[e]:``);async function Og(){try{let e=await new Mm().loadAsync(Dg(`models/fighter-${bg}.glb`));e.scene.updateMatrixWorld(!0);let t=[],n=new H;if(e.scene.traverse(e=>{let r=e;if(!r.isMesh)return;let i=e;for(;i&&!i.name.includes(`__`);)i=i.parent;let[a=``,o=``]=i?.name.split(`__`)??[],s=gg.get(a);if(!s)return;let c=r.material;c.name===`v2b`&&(c.alphaTest=.5,c.transparent=!1,c.depthWrite=!0,c.side=2),xg&&(c.flatShading=!0,c.needsUpdate=!0,c.map&&(c.map.magFilter=c.map.minFilter=Ce,c.map.generateMipmaps=!1,c.map.needsUpdate=!0),c.map&&(c.emissiveMap=c.map,c.emissive.setScalar(Eg))),r.isSkinnedMesh||r.geometry.applyMatrix4(n.copy(s).invert().multiply(r.matrixWorld)),t.push({attach:a,kind:o,geo:r.geometry,mat:c,joints:r.isSkinnedMesh?r.skeleton.bones.map(e=>e.name):null})}),!t.some(e=>e.joints))throw Error(`no skinned body in fighter-v2.glb`);let r=t.find(e=>e.mat.name===Cg)?.mat;if(r?.map)try{let e=await new St().loadAsync(Dg(`models/fighter-${bg}-rakip.${xg?`png`:`webp`}`));e.flipY=!1,e.colorSpace=ee,e.wrapS=r.map.wrapS,e.wrapT=r.map.wrapT,xg&&(e.magFilter=e.minFilter=Ce,e.generateMipmaps=!1),Tg=r.clone(),Tg.map=e,xg&&(Tg.emissiveMap=e)}catch{Tg=null}wg=t}catch(e){console.warn(`fighter-v2 not loaded, using the first body`,e)}}async function kg(e=Dg(`models/fighter.glb`)){if(pg)return!0;try{let t=await new Mm().loadAsync(e);yg(),t.scene.updateMatrixWorld(!0);let n=[],r=new H;if(t.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let i=e;for(;i&&!i.name.includes(`__`);)i=i.parent;if(!i)return;let[a,o=``,s=``]=i.name.split(`__`),c=gg.get(a);if(!c)return;let l=t.geometry;t.isSkinnedMesh?mg=t.skeleton.bones.map(e=>e.name):(l.applyMatrix4(r.copy(c).invert().multiply(t.matrixWorld)),(a===`head`||a===`helmet`)&&l.scale(fg,fg,fg));let u=l.getAttribute(`_sway`),d;if(u){let e=0;for(let t=0;t<u.count;t++)e=Math.max(e,u.getX(t));e>.001?d=t.isSkinnedMesh?`skirt`:`back`:l.deleteAttribute(`_sway`)}n.push({attach:a,kind:o,tag:s,geo:l,mat:t.material.name,skinned:!!t.isSkinnedMesh,sway:d})}),!n.some(e=>e.skinned))throw Error(`no skinned body in `+e);for(let e of Vh(en.filter(e=>qe[e].pair)))n.push({...e,skinned:!1});return hg=n.every(e=>e.geo.hasAttribute(`_ao`)),pg=n,Sg&&await Og(),!0}catch(e){return console.warn(`fighter model not loaded, using the built-in one`,e),!1}}var Ag=new WeakMap,jg=(e,t,n)=>n?.[t.mat]??e.mats[t.mat]??e.mats.steel;function Mg(e,t,n){[`steel`,`steel2`,`trim`].forEach((r,i)=>{let[a,o,s]=t[r];e[r].setGrain(t.grain[i]),e[r].color.setHex(a).multiplyScalar(r===`trim`?1:n),e[r].roughness=o,e[r].metalness=s,e[r].setShine(s>.5?1.3:1)})}var Ng=new Set([`sleeves`,`sleeveCuff`,`tights`]),Pg=new Set([`arms`,`legs`,`shirtHem`]),Fg=new Set([`boots`,`laces`,`sole`]),Ig=new Set([`tights`,`legs`,`shortsLegs`,`loin`]),Lg=new Set([`shorts`,`shortsLegs`]),Rg=new Set([`shirt`,`shirtMarks`,`shirtSkin`]),zg=new Set([`shirtFit`]),Bg=new P,Vg=[0,.4,1],Hg=.85,Ug=new Set([`plume`,`crimson`,`royal`]);function Wg(e){let t=new _e,n=(e,n,i,a,o,s=0)=>{let c=new r(e,n);c.position.set(i,a,o),c.rotation.z=s,c.castShadow=!0,t.add(c)};return n(new ge(.036,.036,.008,16).rotateX(Math.PI/2),e.gold,0,0,0),n(new pt(.011,10,8).scale(1,1,.6),e.crimson,0,0,-.006),n(new an(.016,.05,.004),e.crimson,-.012,-.045,.001,-.25),n(new an(.016,.05,.004),e.crimson,.012,-.045,.001,.25),t}var Gg=new xe,Kg=new I,qg=new I;function Jg(e,t,n){e.root.updateMatrixWorld(!0);let r=.095,i=.3;e.chest.localToWorld(Kg.set(r,i,-.7)),e.chest.localToWorld(qg.set(r,i,0)).sub(Kg).normalize(),Gg.set(Kg,qg);let a=Gg.intersectObjects(t.on.filter(e=>{let t=e.userData.part;return t.attach===`cuirass`&&!t.skinned}),!1)[0];a?(e.cuirass.add(n),e.cuirass.worldToLocal(n.position.copy(a.point))):(e.chest.add(n),n.position.set(r,i,-.2)),n.position.z-=.005}var Yg=(e,t,n)=>[t??e[0],n?.62:e[1],n?0:e[2]],Xg=(e,t,n)=>Bg.setHex(e).lerp(new P(t),n).getHex();function Zg(e,t,n,r){let i=t.uuid+n,a=e.swayed.get(i);return a?a.copy(t):(a=t.clone(),e.swayed.set(i,a)),a.asSway(n,n===`back`?r.back:r.skirt)}function Qg(e,t){let n=Ag.get(e);if(!n||!pg)return;for(let e of n.on)e.removeFromParent();n.on.length=0;let i=Nt[t.set],a=qe[t.weapon],o=n.rival?.8:1;Mg(n.mats,i,o);let s=pe(t),c=e=>e in Nt,l=t.kit,u=(e,r)=>{let i=l?.parts?.[r],a=!i||!i.nick&&!i.dent&&!i.tint;if(a&&e===t.set)return;let s=a?e:e+`|`+i.nick+`|`+ +!!i.dent+`|`+(i.tint?.id??``),c=n.other.get(s);c||(c={steel:n.mats.steel.clone(),steel2:n.mats.steel2.clone(),trim:n.mats.trim.clone()},n.other.set(s,c));let u=Nt[e],d=i?.tint;Mg(c,d?{...u,steel:Yg(u.steel,d.steel,d.stone===`steel`),steel2:Yg(u.steel2,d.steel2,d.stone===`steel2`),trim:Yg(u.trim,d.trim,d.stone===`trim`)}:u,o);for(let e of[`steel`,`steel2`,`trim`])c[e].nick=Vg[i?.nick??0]??0,c[e].wear=i?.dent?Hg:0;return c};l?.plume!==void 0&&(n.mats.crest??=n.mats.plume.clone()).color.setHex(l.plume),n.mats.shieldA.color.setHex(l?.arms?.[0]??n.shieldA),n.mats.shieldB.color.setHex(l?.arms?.[1]??n.shieldB);for(let i of pg){if(c(i.tag)?s[se(i.attach)]!==i.tag:i.tag!==(a.model??t.weapon)&&i.tag!==t.shield)continue;let o=c(i.tag)?u(i.tag,se(i.attach)):void 0,d=l?.plume!==void 0&&i.attach===`helmet`&&Ug.has(i.mat)?n.mats.crest:void 0;if(i.attach===`offhand`&&!a.pair||wg&&c(i.tag))continue;let f=n.made.get(i);if(!f){if(i.skinned){let e=new kt(i.geo,jg(n,i,o));e.bind(n.skeleton,new H),e.frustumCulled=!1,f=e}else f=new r(i.geo,d??jg(n,i,o));f.castShadow=f.receiveShadow=!0,f.userData.part=i,n.made.set(i,f)}f.material=d??jg(n,i,o),i.sway&&e.sway&&Hh.on&&(f.material=Zg(n,f.material,i.sway,e.sway)),f.visible=!0,(i.skinned?n.root:n.groups[i.attach]).add(f),n.on.push(f)}n.mats.jacket&&n.mats.jacket.color.setHex(i.sleeve??n.cloth).multiplyScalar(i.sleeve===void 0?1:o),n.mats.shirt.color.setHex(i.under).multiplyScalar(n.rival?.85:1),l?.tunic!==void 0&&(n.mats.shirt.color.setHex(l.tunic),n.mats.jacket?.color.setHex(l.tunic)),n.badge?.removeFromParent(),l?.badge&&Jg(e,n,n.badge??=Wg(n.mats));let d=Nt[s.legs],f=Nt[s.pauldrons];e.bareHead=s.helmet===tt;for(let e of n.tunic){let t=e.userData.part.kind,n=Ig.has(t)?!!d.padded:!!i.padded;e.visible=Lg.has(t)?s.legs===tt:t===`loin`?!n&&s.legs!==`kole`:Ng.has(t)?n:Pg.has(t)?!n:Fg.has(t)?!d.sandals:t===`sandal`?!!d.sandals:Rg.has(t)?!!i.openChest:!zg.has(t)||!i.openChest}if(n.on.some(e=>e.userData.part.kind===`chausses`))for(let e of n.tunic)e.userData.part.kind===`tights`&&(e.visible=!1);if(e.shirt&&(e.shirt.open=!!i.openChest),n.left.fist&&n.left.open){let e=a.grip!==`shield`;n.left.fist.visible=e,n.left.open.visible=!e}n.mats.boots?.color.setHex(d.boots??n.boots).multiplyScalar(d.boots===void 0?1:o),n.mats.hand.color.setHex(f.gloves?n.leather:n.skin),n.mats.hand.setGrain(f.gloves?`leather`:`skin`);let p=0,m=a.to;for(let e of n.on)e.userData.part.attach===`sword`&&(e.geometry.computeBoundingBox(),p=Math.min(p,e.geometry.boundingBox.min.y),m=Math.max(m,e.geometry.boundingBox.max.y));e.hold={grip:a.grip,book:a.book,at:a.at,lo:p,hi:m},e.bladeBase.position.set(0,a.from,0),e.bladeTip.position.set(0,a.to,0),e.glint.position.set(0,a.to-.09,0),xg&&(e.sword.position.y=a_[1]+(t.weapon===`pala`?.005:0))}function $g(e,t,n){let r=Ag.get(e);r&&(r.mats.shirt?.color.setHex(t),n!==void 0&&r.mats.shorts?.color.setHex(n))}function e_(e,t){let n=Ag.get(e);if(!n||!pg||wg)return;n.skin=He[t.skin]??He[0];let i=Qe[t.colour]??Qe[0];for(let e of[`skin`,`torso`])n.mats[e].color.setHex(n.skin);n.mats.lip.color.setHex(n.skin).multiply(t_),n.mats.hair.color.setHex(i),n.mats.beard.color.setHex(i),n.mats.beard.u.uFadeTo.value.setHex(n.skin),n.mats.hand.grain===`skin`&&n.mats.hand.color.setHex(n.skin);for(let[e,i,a]of[[n.hair,`hair`,t.hair],[n.beard,`beard`,t.beard]]){e.clear();for(let t of pg){if(t.attach!==`head`||t.kind!==i||t.tag!==a)continue;let o=new r(t.geo,i===`beard`&&t.geo.hasAttribute(`_fade`)?n.mats.beard:n.mats[t.mat]??n.mats.hair);o.castShadow=o.receiveShadow=!0,o.userData.part=t,o.userData.base=!0,e.add(o)}}}var t_=new P(14461598);function n_(e,t=Vt,n=e.rival?yt(1):Gt){let i=(e,t,n=0,r=0)=>new il({color:e,roughness:t,metalness:n,side:r}).useAo(hg),a={cloth:i(e.cloth,.82),cloth2:i(e.cloth2,.86),trim:i(e.trim,.3,.9),steel:i(e.steel,.3,.85),steel2:i(e.steel2,.36,.85),shirt:i(Xg(e.cloth,e.rival?8409151:10988198,.34),.9),shorts:i(Xg(e.cloth,e.rival?2760220:11051150,e.rival?.65:.88),.9),leather:i(e.leather,.7),skin:i(e.skin,.62),hair:i(e.hair,.8),pants:i(e.pants,.85),boots:i(e.boots,.66),dark:i(1907228,.5),lip:i(e.skin,.55),white:i(16777215,.3),eye:i(14998992,.35),iris:i(5979428,.3),hand:i(e.skin,.62),plume:i(e.plume,.75,0,2),blade:i(15659768,.22,.9),iron:i(9212054,.38,.85,2),gold:i(13608008,.32,.9),crimson:i(8268322,.78,0,2),royal:i(6561052,.74,0,2),bone:i(14472123,.7,0,2),rust:i(10112810,.78,.45,2),wood:i(7031342,.85,0,2),shieldA:i(e.shieldA,.6,.05,2),shieldB:i(e.shieldB,.6,.05,2)};for(let e in a)a[e].setGrain(r_[e]??`none`,e===`pants`||e===`iron`?.7:1);a.torso=a.skin.clone().asTorso(),a.blade.setShine(1.5),a.beard=a.hair.clone().asFade({value:new P(e.skin)});let o=(e,t=0,n=0,r=0)=>{let i=new _e;return i.position.set(t,n,r),e.add(i),i},s=new _e,c=o(s,0,V.hipY,0),l=o(c,0,V.waist,0),u=o(l,0,V.neck+.125,0);for(let e of[c,l,u])e.rotation.order=`YXZ`;let d=()=>[o(s),o(s)],f=d(),p=d(),m=d(),h=d(),g=d(),_=d(),v=d();for(let e of _)e.rotation.order=`YXZ`;let y=[o(c),o(c)],b=o(c),x=o(c),S=o(u),C=o(l),w=o(s),E=o(m[1]),D=o(m[0]),O=[-1,1].map(e=>{let t=o(C,e*_g.x,_g.y,_g.z);return t.rotation.order=`YXZ`,t.rotation.y=e*_g.yaw,t});D.rotation.set(i_[0],i_[1],i_[2]),xg&&(E.position.set(a_[0],a_[1],a_[2]),D.position.set(a_[1],-a_[0],-a_[2]));let k={hips:c,chest:l,head:u,helmet:S,cuirass:C,rimL:O[0],rimR:O[1],shield:w,sword:E,offhand:D,upperL:f[0],upperR:f[1],foreL:p[0],foreR:p[1],handL:m[0],handR:m[1],thighL:h[0],thighR:h[1],shinL:g[0],shinR:g[1],footL:_[0],footR:_[1],pauldronL:v[0],pauldronR:v[1]},ee=mg.map(e=>k[e]??s),te=new Wt(ee,mg.map(e=>(gg.get(e)??new H).clone().invert())),A=[],j=new Map,M={};for(let t of wg??[]){if(t.kind===(e.rival?`hair`:`hairR`))continue;let n=e.rival&&Tg&&t.mat.name===Cg?Tg:t.mat,i;if(t.joints){let e=t.joints.join(),r=j.get(e);r||j.set(e,r=new Wt(t.joints.map(e=>k[e]??s),t.joints.map(e=>(gg.get(e)??new H).clone().invert())));let a=new kt(t.geo,n);a.bind(r,new H),a.frustumCulled=!1,s.add(a),i=a}else i=new r(t.geo,n),k[t.attach].add(i);i.castShadow=i.receiveShadow=!0,i.userData.part={attach:t.attach,kind:`v2`,tag:``,geo:t.geo,mat:t.mat.name,skinned:!!t.joints},i.userData.base=!0,t.attach===`handL`&&(t.kind===`fist`||t.kind===`open`)&&(M[t.kind]=i)}for(let e of pg){if(e.tag||wg)continue;let t=e.kind===`sleeves`?a.jacket??=a.cloth.clone():a[e.mat]??a.steel,n;if(e.skinned){let r=new kt(e.geo,t);r.bind(te,new H),r.frustumCulled=!1,s.add(r),n=r}else n=new r(e.geo,t),k[e.attach].add(n);n.castShadow=!0,n.receiveShadow=!0,n.userData.part=e,n.userData.base=!0,A.push(n)}let ne=new _e,re=new _e;u.add(ne,re);let ie=sl();ie.scale.set(1.25,1,1.05),ie.position.y=.015,s.add(ie);let ae=new T,oe=new T;E.add(ae,oe);let se=new jt(new Ht({map:c_(),blending:2,depthWrite:!1,depthTest:!1,transparent:!0,opacity:0}));se.scale.setScalar(.01),E.add(se);let ce=e=>e.userData.part.kind,N={root:s,hips:c,chest:l,head:u,upper:f,fore:p,hand:m,thigh:h,shin:g,foot:_,flap:y,tabF:b,tabB:x,pauldron:v,shield:w,sword:E,helmet:S,cuirass:C,bladeBase:ae,bladeTip:oe,glint:se,hair:ne,shirt:{loose:A.filter(e=>Rg.has(ce(e))),fit:A.filter(e=>zg.has(ce(e))),open:!1},offhand:D,sway:Yh(),rim:O};return Ag.set(N,{rival:e.rival,mats:a,groups:k,on:[],made:new Map,root:s,skeleton:te,cloth:e.cloth,other:new Map,tunic:A,hair:ne,beard:re,leather:e.leather,skin:e.skin,boots:e.boots,left:M,plume:e.plume,shieldA:e.shieldA,shieldB:e.shieldB,swayed:new Map}),Qg(N,t),e_(N,n),N}var r_={cloth:`cloth`,cloth2:`cloth`,shirt:`cloth`,shorts:`cloth`,pants:`cloth`,crimson:`cloth`,royal:`cloth`,leather:`leather`,boots:`leather`,skin:`skin`,hand:`skin`,lip:`skin`,hair:`hair`,plume:`hair`,trim:`steel`,steel:`plate`,steel2:`plate`,blade:`steel`,gold:`steel`,iron:`rough`,rust:`rough`,bone:`bone`,wood:`wood`,shieldA:`paint`,shieldB:`paint`},i_=[0,0,-Math.PI/2],a_=[.0768,.012,-.0113];function o_(e,t=!1,n=Vt,r){return pg&&!t?n_(e,n,r):Ct(e)}var s_=null;function c_(){if(s_)return s_;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(255,240,200,0.55)`),n.addColorStop(1,`rgba(255,220,160,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),t.globalCompositeOperation=`lighter`,t.fillStyle=`rgba(255,255,255,0.9)`,t.beginPath(),t.ellipse(32,32,31,2.2,0,0,7),t.fill(),t.beginPath(),t.ellipse(32,32,2.2,31,0,0,7),t.fill(),s_=new u(e),s_.colorSpace=ee,s_}var l_=[`hip`,`hipRot`,`chest`,`head`,`rh`,`blade`,`lh`,`shield`,`off`,`homeL`,`homeR`,`rElb`,`lElb`,`kick`],u_=e=>{let t={};return l_.forEach((n,r)=>{t[n]=[e[1+r*3],e[2+r*3],e[3+r*3]]}),t},d_=u_([0,0,-.153,0,.952,.16,-.018,-.11,.155,.024,-.126,.098,-.153,.268,-.278,.275,-.481,.876,.03,.01,-.151,.504,-.911,.165,.377,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.113,-.558,-.822,-.668,-.654,-.354,0,0,0]);function f_(e,t,n){let r=[];t!==void 0&&r.push([t,d_]);for(let t of e)r.push([t[0],u_(t),`lin`]);return n!==void 0&&r.push([n,d_,`io`]),{keys:r}}var p_=1.6,m_=1.85,h_=3.6,g_={mc_idle:f_([[0,0,-.153,0,.952,.16,-.018,-.11,.155,.024,-.126,.098,-.153,.268,-.278,.275,-.481,.876,.03,.01,-.151,.504,-.911,.165,.377,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.113,-.558,-.822,-.668,-.654,-.354,0,0,0],[.028,0,-.155,-.004,.952,.155,-.017,-.11,.163,.029,-.126,.063,-.156,.278,-.277,.275,-.406,.902,.147,.024,-.147,.519,-.895,.177,.409,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.115,-.559,-.821,-.702,-.641,-.312,0,0,0],[.056,-.004,-.157,-.007,.952,.152,-.005,-.11,.183,.036,-.126,.008,-.228,.311,-.277,.213,-.27,.92,.282,.085,-.137,.527,-.843,.213,.494,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.006,-.552,-.834,-.736,-.65,-.189,0,0,0],[.083,-.009,-.157,-.006,.952,.148,0,-.11,.186,.038,-.126,.056,-.251,.342,-.28,.133,-.13,.917,.378,.135,-.152,.513,-.769,.243,.591,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.136,-.525,-.84,-.779,-.617,-.113,0,0,0],[.111,-.012,-.154,-.004,.952,.143,.002,-.11,.186,.036,-.126,.078,-.257,.351,-.262,.131,-.176,.916,.36,.145,-.169,.505,-.749,.259,.609,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.139,-.553,-.822,-.786,-.607,-.118,0,0,0],[.139,-.014,-.151,-.002,.952,.141,.004,-.11,.183,.034,-.126,.098,-.256,.346,-.244,.149,-.258,.909,.328,.139,-.189,.499,-.762,.257,.595,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.115,-.586,-.802,-.762,-.623,-.18,0,0,0],[.167,-.014,-.15,-.002,.952,.14,.005,-.11,.182,.034,-.126,.123,-.255,.337,-.238,.166,-.313,.902,.297,.125,-.208,.495,-.788,.24,.567,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.097,-.603,-.792,-.723,-.639,-.262,0,0,0],[.194,-.014,-.15,-.003,.952,.14,.007,-.11,.181,.033,-.126,.151,-.251,.327,-.234,.18,-.357,.895,.267,.108,-.218,.471,-.816,.211,.538,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.087,-.618,-.782,-.679,-.649,-.343,0,0,0],[.222,-.013,-.152,-.006,.952,.14,.008,-.11,.181,.034,-.126,.178,-.244,.322,-.238,.193,-.375,.887,.271,.095,-.221,.461,-.839,.17,.517,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.067,-.614,-.786,-.656,-.65,-.384,0,0,0],[.25,-.012,-.153,-.008,.952,.138,.008,-.11,.181,.035,-.126,.204,-.233,.319,-.241,.205,-.391,.875,.287,.086,-.222,.46,-.858,.131,.496,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.044,-.608,-.793,-.638,-.654,-.406,0,0,0],[.278,-.012,-.154,-.01,.952,.134,.01,-.11,.181,.036,-.126,.22,-.225,.315,-.243,.223,-.418,.852,.316,.066,-.224,.456,-.874,.117,.471,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.01,-.606,-.796,-.637,-.637,-.434,0,0,0],[.306,-.011,-.155,-.009,.952,.129,.007,-.11,.177,.035,-.126,.182,-.212,.303,-.248,.261,-.46,.822,.334,.031,-.222,.442,-.902,.1,.421,.28,.8,.52,-.17,.24,-.151,.2,-.22,.55,.048,-.612,-.789,-.622,-.612,-.488,0,0,0],[.333,-.011,-.157,-.006,.952,.125,.001,-.11,.168,.03,-.126,.071,-.18,.283,-.254,.309,-.529,.783,.329,-.015,-.219,.419,-.937,.084,.34,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.114,-.626,-.772,-.586,-.581,-.565,0,0,0],[.361,-.012,-.158,-.001,.952,.123,-.006,-.11,.161,.021,-.126,-.022,-.092,.256,-.261,.349,-.63,.728,.271,-.073,-.228,.379,-.972,.086,.22,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.163,-.641,-.75,-.523,-.514,-.68,0,0,0],[.389,-.015,-.157,.006,.952,.126,-.014,-.11,.152,.012,-.126,-.002,-.025,.239,-.27,.364,-.682,.703,.203,-.113,-.229,.352,-.985,.11,.133,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.199,-.63,-.751,-.474,-.469,-.745,0,0,0],[.417,-.02,-.153,.013,.952,.125,-.026,-.11,.145,.013,-.126,.035,.023,.253,-.293,.337,-.671,.697,.254,-.12,-.207,.385,-.982,.146,.117,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.202,-.566,-.799,-.499,-.518,-.695,0,0,0],[.444,-.025,-.15,.021,.952,.124,-.033,-.11,.135,.017,-.126,.054,.037,.278,-.321,.284,-.584,.695,.419,-.11,-.182,.42,-.972,.187,.142,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.174,-.476,-.862,-.547,-.563,-.62,0,0,0],[.472,-.03,-.146,.031,.952,.119,-.035,-.11,.13,.019,-.126,.064,.04,.292,-.347,.227,-.432,.7,.569,-.095,-.165,.439,-.967,.177,.185,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.133,-.388,-.912,-.584,-.584,-.564,0,0,0],[.5,-.035,-.144,.039,.952,.117,-.032,-.11,.125,.018,-.126,.072,.042,.289,-.368,.185,-.337,.712,.616,-.087,-.155,.455,-.963,.178,.203,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.109,-.322,-.94,-.608,-.593,-.528,0,0,0],[.528,-.039,-.143,.045,.952,.116,-.034,-.11,.123,.023,-.126,.094,.042,.279,-.379,.166,-.298,.74,.603,-.075,-.152,.469,-.959,.17,.225,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.095,-.295,-.951,-.622,-.604,-.498,0,0,0],[.556,-.042,-.143,.05,.952,.117,-.038,-.11,.123,.027,-.126,.113,.039,.269,-.387,.157,-.242,.772,.588,-.063,-.153,.477,-.956,.162,.246,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.083,-.285,-.955,-.629,-.614,-.478,0,0,0],[.583,-.043,-.143,.053,.952,.113,-.043,-.11,.125,.032,-.126,.123,.036,.262,-.389,.159,-.162,.812,.56,-.054,-.157,.477,-.949,.169,.264,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.078,-.29,-.954,-.633,-.612,-.474,0,0,0],[.611,-.045,-.146,.056,.952,.115,-.05,-.11,.125,.035,-.126,.13,.043,.257,-.388,.166,-.068,.844,.531,-.042,-.162,.481,-.945,.164,.285,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.081,-.301,-.95,-.634,-.619,-.464,0,0,0],[.639,-.049,-.148,.059,.952,.12,-.059,-.11,.13,.032,-.126,.139,.047,.252,-.388,.171,.031,.866,.499,-.013,-.164,.493,-.927,.164,.337,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.069,-.317,-.946,-.653,-.632,-.418,0,0,0],[.667,-.053,-.151,.06,.952,.125,-.069,-.11,.136,.026,-.126,.147,.052,.249,-.39,.175,.133,.878,.46,.025,-.162,.507,-.899,.171,.403,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.05,-.334,-.941,-.676,-.647,-.353,0,0,0],[.694,-.052,-.152,.058,.952,.13,-.068,-.11,.142,.021,-.126,.101,.011,.254,-.389,.165,.185,.879,.439,.037,-.161,.508,-.89,.171,.424,.28,.8,.52,-.17,.239,-.149,.199,-.219,.547,.024,-.332,-.943,-.677,-.655,-.334,0,0,0],[.722,-.05,-.153,.055,.952,.131,-.062,-.11,.149,.015,-.126,.049,-.075,.264,-.386,.149,.21,.879,.428,.036,-.16,.502,-.891,.169,.421,.28,.8,.52,-.17,.239,-.149,.199,-.219,.547,-.004,-.323,-.947,-.669,-.661,-.34,0,0,0],[.75,-.047,-.154,.051,.952,.132,-.056,-.11,.158,.011,-.126,.037,-.182,.273,-.382,.131,.232,.879,.415,.034,-.159,.497,-.893,.165,.419,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.031,-.313,-.949,-.661,-.667,-.345,0,0,0],[.778,-.042,-.153,.045,.952,.132,-.042,-.11,.163,.009,-.126,.069,-.232,.297,-.373,.121,.09,.887,.453,.024,-.168,.488,-.904,.154,.399,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.065,-.329,-.942,-.646,-.66,-.382,0,0,0],[.806,-.034,-.152,.037,.952,.13,-.031,-.11,.163,.007,-.126,.097,-.245,.308,-.363,.117,0,.889,.459,.022,-.179,.486,-.909,.145,.39,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.09,-.351,-.932,-.637,-.656,-.404,0,0,0],[.833,-.025,-.149,.027,.952,.127,-.023,-.11,.161,.011,-.126,.109,-.242,.308,-.353,.114,-.057,.893,.446,.022,-.188,.49,-.917,.141,.374,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.102,-.361,-.927,-.626,-.658,-.418,0,0,0],[.861,-.016,-.148,.015,.952,.128,-.018,-.11,.162,.012,-.126,.108,-.234,.304,-.345,.117,-.106,.897,.429,.022,-.188,.496,-.919,.155,.363,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.102,-.372,-.923,-.621,-.666,-.414,0,0,0],[.889,-.008,-.148,.003,.952,.136,-.017,-.11,.157,.021,-.126,.112,-.221,.297,-.333,.134,-.17,.907,.385,.026,-.186,.505,-.923,.148,.354,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.08,-.396,-.915,-.612,-.681,-.402,0,0,0],[.917,0,-.148,-.008,.952,.142,-.015,-.11,.151,.026,-.126,.116,-.204,.287,-.319,.158,-.237,.917,.322,.027,-.183,.514,-.93,.129,.344,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.048,-.426,-.903,-.602,-.695,-.393,0,0,0],[.944,.006,-.148,-.013,.952,.146,-.011,-.11,.15,.029,-.126,.122,-.184,.277,-.305,.188,-.307,.922,.236,.023,-.18,.518,-.936,.105,.336,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.008,-.465,-.885,-.597,-.7,-.391,0,0,0],[.972,.007,-.149,-.011,.952,.149,-.012,-.11,.148,.03,-.126,.111,-.167,.271,-.293,.22,-.38,.913,.151,.018,-.175,.516,-.934,.104,.342,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.039,-.503,-.864,-.611,-.69,-.387,0,0,0],[1,0,-.153,0,.952,.16,-.018,-.11,.155,.024,-.126,.098,-.153,.268,-.278,.275,-.481,.876,.03,.01,-.151,.504,-.911,.165,.377,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.113,-.558,-.822,-.668,-.654,-.354,0,0,0]]),mc_slash:f_([[.1,-.008,-.158,.011,1.034,.219,.106,.121,.136,.009,.188,.031,-.249,.194,.054,.391,-.692,.708,-.14,-.462,-.17,.248,-.534,.346,-.772,.28,.8,.52,-.194,.258,.002,.219,-.244,.54,.781,-.43,-.453,-.164,-.52,-.838,0,0,0],[.183,-.008,-.163,.018,1.057,.241,.118,.167,.112,.012,.206,.006,-.281,.205,.138,.305,-.808,.544,-.227,-.49,-.203,.153,-.409,.314,-.857,.28,.8,.52,-.221,.274,.043,.218,-.261,.541,.801,-.449,-.396,-.09,-.325,-.941,0,0,0],[.267,-.007,-.169,.026,1.078,.268,.116,.207,.086,.017,.224,-.018,-.315,.203,.221,.208,-.896,.348,-.277,-.498,-.23,.058,-.275,.351,-.895,.28,.8,.52,-.276,.302,-.198,.216,-.279,.546,.83,-.44,-.344,-.09,-.325,-.941,0,0,0],[.35,-.007,-.176,.034,1.07,.293,.112,.235,.059,.023,.221,-.05,-.345,.189,.279,.131,-.954,.115,-.276,-.492,-.249,-.02,-.188,.405,-.895,.28,.8,.52,-.302,.338,-.331,.215,-.301,.599,.841,-.4,-.363,-.09,-.325,-.941,0,0,0],[.433,-.009,-.183,.042,1.028,.311,.103,.247,.029,.027,.193,-.094,-.366,.183,.309,.057,-.964,-.098,-.247,-.479,-.263,-.079,-.163,.453,-.877,.28,.8,.52,-.298,.371,-.384,.218,-.322,.663,.82,-.41,-.398,-.09,-.325,-.941,0,0,0],[.517,-.011,-.185,.052,.969,.309,.079,.215,.027,.025,.177,-.149,-.357,.214,.312,.001,-.941,-.223,-.256,-.477,-.269,-.061,-.323,.42,-.848,.28,.8,.52,-.286,.361,-.359,.223,-.341,.82,.74,-.504,-.445,.095,.072,-.993,0,0,0],[.6,-.013,-.184,.063,.883,.296,.04,.139,.03,.026,.125,-.183,-.31,.252,.299,-.041,-.884,-.352,-.309,-.47,-.275,.008,-.524,.362,-.771,.28,.8,.52,-.282,.336,-.359,.227,-.358,1.018,.642,-.605,-.471,.059,-.072,-.996,0,0,0],[.7,-.014,-.183,.075,.762,.282,-.01,.025,.042,.034,.067,-.187,-.239,.287,.278,-.081,-.824,-.485,-.292,-.426,-.274,.118,-.72,.311,-.62,.28,.8,.52,-.279,.307,-.359,.228,-.376,1.309,.637,-.729,-.25,-.065,-.186,-.98,0,0,0],[.8,-.015,-.191,.089,.567,.266,-.039,-.085,.074,.036,-.015,-.207,-.166,.303,.254,-.14,-.77,-.607,-.197,-.358,-.276,.246,-.859,.298,-.416,.28,.8,.52,-.277,.275,-.359,.225,-.395,1.558,.667,-.738,.106,-.216,-.318,-.923,0,0,0],[.9,-.017,-.207,.101,.352,.252,-.042,-.161,.122,.014,-.045,-.219,-.08,.359,.216,-.122,-.729,-.59,-.348,-.275,-.238,.341,-.92,.333,-.206,.28,.8,.52,-.273,.246,-.359,.236,-.395,1.565,.568,-.708,.419,-.362,-.45,-.816,0,0,0],[1,-.018,-.227,.109,.165,.243,-.004,-.201,.197,-.038,-.004,-.202,.019,.391,.217,-.067,-.558,-.554,-.618,-.236,-.21,.362,-.91,.364,-.198,.28,.8,.52,-.27,.226,-.359,.246,-.38,1.468,.475,-.685,.552,-.337,-.586,-.737,0,0,0],[1.113,-.019,-.247,.116,-.001,.232,.046,-.231,.278,-.099,.058,-.166,.12,.43,.208,.109,-.043,-.203,-.978,-.225,-.2,.355,-.891,.362,-.274,.28,.8,.52,-.268,.21,-.359,.253,-.36,1.323,.266,-.812,.519,-.242,-.681,-.691,0,0,0],[1.225,-.019,-.26,.123,-.133,.243,.078,-.293,.343,-.14,.1,-.111,.208,.285,.162,.444,.844,.382,-.377,-.218,-.224,.34,-.888,.357,-.291,.28,.8,.52,-.268,.195,-.359,.253,-.339,1.152,.389,-.917,.087,-.176,-.688,-.704,0,0,0],[1.338,-.019,-.267,.129,-.233,.275,.095,-.388,.392,-.164,.105,-.039,.276,-.006,.032,.551,.735,.484,.474,-.206,-.279,.317,-.905,.346,-.247,.28,.8,.52,-.269,.181,-.359,.248,-.321,.989,.441,-.897,.025,-.134,-.623,-.771,0,0,0],[1.45,-.018,-.27,.134,-.308,.318,.106,-.461,.434,-.192,.083,.035,.302,-.15,-.054,.528,.458,.47,.754,-.188,-.348,.281,-.929,.327,-.171,.28,.8,.52,-.27,.169,-.359,.243,-.311,.909,.281,-.957,-.067,-.115,-.51,-.853,0,0,0],[1.588,-.017,-.271,.138,-.356,.37,.114,-.489,.465,-.231,.043,.087,.278,-.211,-.074,.504,-.307,.461,.833,-.174,-.401,.232,-.948,.3,-.106,.28,.8,.52,-.272,.161,-.359,.241,-.318,1.042,.397,-.917,-.033,-.115,-.391,-.913,0,0,0],[1.725,-.016,-.27,.14,-.386,.429,.119,-.494,.49,-.276,.051,.137,.256,-.25,-.075,.486,-.769,.255,.586,-.173,-.422,.191,-.953,.292,-.075,.28,.8,.52,-.275,.154,-.359,.239,-.323,1.203,.641,-.752,.153,-.119,-.312,-.942,0,0,0],[1.863,-.015,-.269,.142,-.406,.487,.12,-.488,.508,-.321,.075,.175,.234,-.279,-.085,.468,-.925,.019,.379,-.183,-.421,.189,-.943,.327,-.066,.28,.8,.52,-.277,.15,-.359,.237,-.327,1.32,.828,-.417,.376,-.121,-.311,-.943,0,0,0],[2,-.014,-.268,.145,-.425,.543,.122,-.481,.525,-.368,.098,.214,.21,-.292,-.107,.456,-.953,-.245,.181,-.194,-.42,.186,-.931,.36,-.057,.28,.8,.52,-.28,.145,-.359,.235,-.33,1.425,.851,-.068,.52,-.122,-.31,-.943,0,0,0],[2.1,-.013,-.266,.147,-.445,.6,.126,-.472,.543,-.415,.123,.254,.188,-.293,-.12,.452,-.904,-.427,.024,-.204,-.418,.184,-.918,.394,-.048,.28,.8,.52,-.282,.14,-.359,.232,-.333,1.518,.795,.17,.582,-.123,-.308,-.943,0,0,0],[2.2,-.013,-.264,.146,-.408,.624,.1,-.435,.528,-.445,.161,.226,.149,-.277,-.129,.459,-.862,-.505,-.042,-.21,-.427,.188,-.915,.397,-.072,.28,.8,.52,-.283,.142,-.359,.232,-.33,1.539,.766,.29,.574,-.087,-.323,-.942,0,0,0],[2.3,-.013,-.261,.144,-.351,.638,.062,-.391,.504,-.467,.188,.176,.1,-.262,-.128,.468,-.837,-.54,-.092,-.209,-.426,.232,-.919,.383,-.098,.28,.8,.52,-.282,.145,-.359,.232,-.326,1.551,.783,.302,.544,-.098,-.376,-.921,0,0,0],[2.4,-.013,-.259,.142,-.291,.648,.024,-.348,.476,-.489,.212,.125,.047,-.25,-.119,.477,-.842,-.528,-.113,-.206,-.423,.272,-.923,.365,-.119,.28,.8,.52,-.282,.15,-.359,.232,-.322,1.562,.826,.252,.504,-.107,-.427,-.898,0,0,0],[2.45,-.014,-.256,.139,-.188,.634,-.029,-.3,.432,-.483,.153,.047,-.041,-.234,-.107,.488,-.851,-.508,-.135,-.178,-.387,.346,-.946,.302,-.115,.28,.8,.52,-.28,.158,-.358,.233,-.313,1.538,.877,.172,.448,-.2,-.509,-.837,0,0,0],[2.5,-.014,-.253,.135,-.085,.616,-.077,-.251,.388,-.476,.086,-.02,-.136,-.216,-.092,.499,-.87,-.472,-.14,-.144,-.346,.405,-.969,.23,-.087,.28,.8,.52,-.278,.167,-.359,.236,-.306,1.501,.923,.061,.379,-.282,-.583,-.762,0,0,0],[2.55,-.016,-.253,.129,.074,.562,-.128,-.206,.34,-.435,.032,-.086,-.23,-.188,-.08,.512,-.921,-.368,-.127,-.135,-.259,.456,-.972,.23,-.046,.28,.8,.52,-.275,.181,-.359,.238,-.294,1.501,.955,-.059,.29,-.394,-.662,-.638,0,0,0],[2.6,-.016,-.253,.122,.271,.473,-.196,-.166,.308,-.4,.024,-.141,-.325,-.165,-.069,.522,-.96,-.266,-.09,-.137,-.152,.471,-.982,.187,-.017,.28,.8,.52,-.275,.196,-.359,.238,-.28,1.501,.96,-.176,.218,-.488,-.718,-.496,0,0,0],[2.65,-.015,-.243,.113,.415,.401,-.206,-.124,.276,-.376,.049,-.171,-.362,-.143,-.061,.529,-.981,-.193,-.03,-.171,-.119,.448,-.967,.249,-.058,.28,.8,.52,-.275,.213,-.355,.236,-.27,1.501,.948,-.28,.154,-.522,-.689,-.502,0,0,0],[2.7,-.014,-.233,.104,.555,.328,-.205,-.081,.244,-.351,.075,-.194,-.384,-.122,-.056,.535,-.993,-.115,.013,-.199,-.086,.421,-.944,.314,-.099,.28,.8,.52,-.277,.234,-.355,.232,-.265,.855,.927,-.363,.094,-.552,-.656,-.514,0,0,0],[2.75,-.013,-.223,.094,.691,.255,-.193,-.038,.212,-.325,.102,-.211,-.395,-.101,-.057,.539,-.999,-.028,.041,-.221,-.054,.391,-.914,.382,-.139,.28,.8,.52,-.281,.262,-.359,.227,-.265,.9,.898,-.438,.035,-.578,-.621,-.53,0,0,0],[2.8,-.012,-.211,.082,.743,.247,-.157,-.016,.177,-.305,.096,-.186,-.374,-.06,-.063,.545,-.996,.07,.051,-.231,-.057,.393,-.9,.413,-.14,.28,.8,.52,-.285,.291,-.359,.229,-.29,.886,.887,-.457,-.057,-.593,-.579,-.559,0,0,0],[2.85,-.01,-.199,.069,.786,.242,-.12,.006,.139,-.286,.103,-.149,-.345,-.008,-.07,.529,-.974,.222,.055,-.237,-.059,.397,-.889,.436,-.136,.28,.8,.52,-.289,.322,-.359,.225,-.32,.94,.879,-.449,-.162,-.609,-.544,-.577,0,0,0],[2.9,-.008,-.187,.055,.823,.239,-.085,.02,.108,-.266,.113,-.103,-.313,.045,-.08,.508,-.91,.407,.076,-.232,-.064,.404,-.882,.458,-.113,.28,.8,.52,-.293,.353,-.388,.22,-.332,.855,.86,-.43,-.275,-.626,-.52,-.581,0,0,0]],0,3),mc_l2:f_([[.05,-.012,-.16,.043,.393,.114,.017,-.097,.159,.075,.057,.045,-.043,-.057,-.091,.506,-.086,.875,-.477,-.232,-.151,.477,-.948,-.222,-.228,.28,.8,.52,-.231,.153,-1.054,.222,-.322,1.137,.491,-.849,-.197,-.58,-.547,-.603,0,0,0],[.121,-.013,-.15,.052,.228,.084,.055,-.048,.229,.028,.098,.014,-.001,-.109,-.036,.514,-.019,.796,-.605,-.199,-.128,.498,-.983,-.073,-.166,.28,.8,.52,-.228,.132,-1.062,.212,-.331,1.505,.447,-.894,-.026,-.72,-.431,-.544,0,0,0],[.193,-.013,-.143,.059,.068,.082,.068,.015,.27,-.012,.11,-.023,.01,-.177,.031,.506,.082,.685,-.724,-.166,-.101,.516,-.994,.066,-.093,.28,.8,.52,-.228,.116,-1.054,.212,-.269,1.243,.444,-.875,.192,-.826,-.314,-.467,0,0,0],[.264,-.012,-.137,.065,-.097,.107,.06,.077,.273,-.017,.107,-.064,.015,-.239,.093,.46,.175,.576,-.799,-.136,-.089,.527,-.986,.159,-.05,.28,.8,.52,-.231,.102,-1.054,.165,-.107,1.243,.427,-.811,.401,-.905,-.156,-.396,0,0,0],[.336,-.011,-.135,.073,-.256,.124,.056,.073,.27,-.001,.108,-.089,.014,-.269,.145,.394,.191,.475,-.859,-.085,-.1,.536,-.99,.14,.013,.28,.8,.52,-.233,.084,-1.054,.082,.068,1.243,.455,-.676,.579,-.918,-.236,-.32,0,0,0],[.407,-.01,-.138,.082,-.375,.124,.038,-.023,.277,.043,.107,-.139,.024,-.293,.175,.343,.178,.409,-.895,-.046,-.155,.527,-.999,0,.034,.28,.8,.52,-.236,.063,-1.054,.082,.267,-1.181,.476,-.538,.695,-.816,-.464,-.344,0,0,0],[.479,-.007,-.142,.091,-.492,.13,.024,-.131,.279,.068,.052,-.182,.047,-.335,.177,.305,.218,.425,-.879,-.009,-.236,.498,-.992,-.115,.058,.28,.8,.52,-.242,.042,-1.054,.139,.427,-1.007,.458,-.436,.775,-.721,-.543,-.432,0,0,0],[.55,-.004,-.146,.1,-.636,.147,.017,-.221,.277,.079,-.008,-.201,.062,-.399,.154,.285,.262,.403,-.877,-.001,-.335,.438,-.99,-.054,.129,.28,.8,.52,-.249,.02,-1.054,.199,.583,-1.021,.433,-.349,.831,-.804,-.362,-.472,0,0,0],[.625,0,-.149,.108,-.801,.169,.028,-.332,.268,.079,.017,-.181,.079,-.451,.096,.303,.061,.413,-.908,-.037,-.405,.372,-.944,.109,.311,.28,.8,.52,-.258,.001,-1.054,.214,.606,-1.122,.455,-.323,.83,-.781,-.243,-.575,0,0,0],[.7,.005,-.152,.116,-.925,.196,.054,-.484,.268,.043,.077,-.156,.116,-.418,.036,.358,-.262,.373,-.89,-.023,-.421,.356,-.837,.205,.508,.28,.8,.52,-.269,-.017,-1.054,.215,.629,-1.189,.613,-.24,.753,-.813,-.21,-.543,0,0,0],[.775,.011,-.151,.123,-.938,.203,.052,-.603,.309,.008,.148,-.106,.138,-.369,.01,.41,-.559,.219,-.8,.039,-.401,.348,-.644,.21,.735,.28,.8,.52,-.283,-.033,-1.054,.209,.637,-1.201,.747,-.077,.66,-.902,-.211,-.377,0,0,0],[.85,.017,-.143,.128,-.867,.188,.007,-.6,.343,-.007,.196,-.065,.085,-.33,-.037,.441,-.709,-.034,-.704,.037,-.37,.314,-.603,.243,.76,.28,.8,.52,-.297,-.046,-1.054,.197,.626,-1.201,.811,-.048,.583,-.881,-.234,-.412,0,0,0],[.925,.022,-.125,.134,-.683,.134,-.084,-.578,.373,-.009,.187,-.021,-.015,-.305,-.084,.452,-.684,-.306,-.662,.006,-.354,.274,-.772,.201,.603,.28,.8,.52,-.31,-.059,-1.054,.181,.579,-1.201,.842,-.057,.537,-.721,-.287,-.631,0,0,0],[1,.027,-.106,.139,-.487,.053,-.164,-.549,.399,-.008,.17,.021,-.107,-.28,-.103,.464,-.727,-.311,-.613,-.023,-.372,.239,-.976,-.005,.218,.28,.8,.52,-.321,-.07,-1.054,.169,.512,-1.201,.865,.02,.502,-.378,-.328,-.866,0,0,0],[1.14,.03,-.091,.142,-.342,-.026,-.202,-.496,.413,-.008,.133,.05,-.158,-.229,-.105,.491,-.921,-.072,-.382,-.087,-.411,.211,-1,.002,-.022,.28,.8,.52,-.328,-.077,-1.054,.164,.451,-1.201,.865,.02,.502,-.22,-.277,-.935,0,0,0],[1.28,.031,-.082,.143,-.268,-.061,-.206,-.418,.401,-.023,.108,.071,-.175,-.131,-.076,.53,-.983,-.086,.163,-.17,-.425,.173,-.975,.206,-.085,.28,.8,.52,-.331,-.079,-1.048,.162,.418,-1.201,-.015,-.983,-.18,-.151,-.232,-.961,0,0,0],[1.42,.032,-.075,.144,-.212,-.08,-.204,-.339,.382,-.043,.089,.088,-.177,.079,-.026,.545,-.573,-.129,.809,-.269,-.427,.146,-.887,.451,-.096,.28,.8,.52,-.333,-.081,-1.044,.161,.389,-1.201,-.145,-.989,-.022,-.09,-.216,-.972,0,0,0],[1.613,.033,-.069,.144,-.159,-.096,-.199,-.26,.36,-.062,.072,.099,-.169,.334,.03,.438,.215,.124,.969,-.342,-.408,.143,-.794,.598,-.108,.28,.8,.52,-.322,-.071,-1.047,.161,.367,-1.201,-.145,-.989,-.022,-.04,-.244,-.969,0,0,0],[1.807,.033,-.064,.143,-.122,-.093,-.19,-.18,.328,-.083,.062,.103,-.155,.477,.085,.263,.579,.358,.732,-.375,-.384,.126,-.756,.635,-.16,.28,.8,.52,-.312,-.061,-1.046,.161,.362,-1.201,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2,.033,-.06,.142,-.093,-.079,-.18,-.106,.291,-.098,.059,.096,-.14,.532,.104,.103,.761,.372,.531,-.411,-.346,.124,-.697,.647,-.31,.28,.8,.52,-.304,-.052,-1.047,.161,.357,-1.201,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2.1,.032,-.056,.14,-.055,-.061,-.169,-.042,.256,-.104,.057,.084,-.127,.541,.109,-.01,.824,.4,.402,-.46,-.275,.131,-.561,.706,-.432,.28,.8,.52,-.297,-.042,-1.054,.161,.349,-1.157,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2.2,.031,-.051,.137,-.015,-.04,-.159,.017,.221,-.104,.06,.069,-.116,.534,.118,-.071,.775,.554,.305,-.498,-.199,.131,-.418,.681,-.601,.28,.8,.52,-.288,-.031,-1.054,.162,.34,-1.088,-.145,-.989,-.022,-.101,-.164,-.981,0,0,0],[2.3,.029,-.046,.133,.038,-.021,-.15,.07,.192,-.098,.063,.048,-.111,.524,.128,-.116,.671,.723,.165,-.52,-.122,.136,-.325,.578,-.748,.28,.8,.52,-.277,-.018,-1.054,.164,.329,-.976,-.145,-.989,-.022,-.008,-.636,-.771,0,0,0],[2.361,.027,-.038,.126,.156,-.015,-.139,.081,.192,-.073,.056,.029,-.124,.516,.146,-.129,.52,.854,.012,-.516,-.042,.191,-.346,.517,-.783,.28,.8,.52,-.255,.006,-.992,.167,.307,-.816,-.145,-.989,-.022,-.188,-.574,-.797,0,0,0],[2.422,.022,-.033,.116,.305,-.018,-.119,.057,.21,-.055,.05,.021,-.149,.513,.169,-.111,.374,.923,-.095,-.486,.033,.259,-.418,.532,-.736,.28,.8,.52,-.237,.027,-.825,.175,.278,-.626,-.033,-.445,-.895,-.373,-.443,-.815,0,0,0],[2.483,.018,-.037,.107,.423,-.013,-.094,.031,.215,-.047,.053,.027,-.163,.51,.192,-.084,.241,.954,-.179,-.444,.08,.317,-.587,.457,-.668,.28,.8,.52,-.241,.028,-.638,.191,.248,-.411,.08,-.557,-.826,-.508,-.393,-.766,0,0,0],[2.544,.015,-.047,.098,.514,-.001,-.076,.015,.21,-.041,.063,.033,-.168,.495,.203,-.047,.114,.967,-.226,-.373,.103,.365,-.773,.376,-.511,.28,.8,.52,-.239,.033,-.484,.226,.209,-.152,.17,-.588,-.791,-.634,-.388,-.669,0,0,0],[2.606,.012,-.057,.089,.599,.013,-.061,0,.204,-.034,.074,.039,-.174,.467,.182,.015,-.023,.982,-.19,-.307,.101,.416,-.89,.31,-.334,.28,.8,.52,-.216,.047,-.317,.227,.093,.138,.252,-.569,-.783,-.722,-.416,-.553,0,0,0],[2.667,.008,-.068,.08,.679,.029,-.047,-.013,.196,-.028,.084,.045,-.179,.426,.167,.082,-.134,.978,-.158,-.259,.094,.45,-.93,.304,-.208,.28,.8,.52,-.196,.058,-.171,.215,-.049,.57,.356,-.532,-.768,-.771,-.425,-.474,0,0,0],[2.728,.006,-.082,.071,.745,.048,-.037,-.022,.191,-.024,.096,.047,-.184,.377,.16,.148,-.239,.965,-.108,-.213,.083,.487,-.947,.307,-.097,.28,.8,.52,-.183,.075,-.15,.215,-.151,.832,.48,-.484,-.732,-.813,-.414,-.409,0,0,0],[2.789,.004,-.1,.061,.781,.07,-.034,-.024,.189,-.021,.105,.038,-.186,.329,.128,.205,-.315,.945,-.09,-.151,.073,.525,-.967,.251,.035,.28,.8,.52,-.178,.098,-.15,.207,-.232,.869,.565,-.439,-.698,-.832,-.478,-.281,0,0,0],[2.85,.002,-.123,.05,.799,.094,-.032,-.019,.186,-.022,.114,.02,-.183,.287,.047,.272,-.321,.947,-.013,-.08,.034,.545,-.97,.187,.153,.28,.8,.52,-.176,.124,-.15,.198,-.3,1.036,.6,-.401,-.692,-.812,-.554,-.186,0,0,0]],0,3),mc_l3:f_([[.1,-.004,-.167,-.011,1.083,.102,.036,.086,.155,-.031,.152,.063,-.233,.111,.187,.347,-.867,.493,-.073,-.418,-.206,.273,-.286,.956,.065,.28,.8,.52,-.17,.284,-.142,.211,-.196,.55,.928,-.354,-.119,-.3,-.305,-.904,0,0,0],[.225,-.003,-.169,-.009,1.06,.109,.01,.105,.138,-.009,.202,-.072,-.272,.197,.241,.294,-.928,.366,-.065,-.453,-.261,.118,-.4,.909,.119,.28,.8,.52,-.171,.3,-.122,.208,-.201,.55,.882,-.372,-.288,-.075,-.172,-.982,0,0,0],[.35,-.001,-.169,-.006,.981,.109,-.029,.09,.11,.008,.232,-.217,-.289,.352,.194,.211,-.893,.449,-.032,-.406,-.302,.019,-.548,.836,-.034,.28,.8,.52,-.172,.317,-.099,.202,-.208,.55,.625,-.49,-.608,.117,-.151,-.982,0,0,0],[.475,.001,-.169,-.002,.859,.11,-.066,.056,.082,.011,.245,-.336,-.262,.434,.083,.143,-.711,.619,-.334,-.342,-.3,.036,-.634,.733,-.247,.28,.8,.52,-.173,.327,-.085,.198,-.216,.55,.333,-.629,-.702,.181,-.229,-.956,0,0,0],[.6,.001,-.168,0,.654,.108,-.09,-.01,.067,-.023,.318,-.34,-.101,.418,.045,.107,-.402,.379,-.833,-.303,-.266,.135,-.709,.625,-.326,.28,.8,.52,-.173,.322,-.084,.201,-.225,.478,.203,-.877,-.435,.067,-.344,-.937,0,0,0],[.733,0,-.167,.002,.436,.111,-.105,-.111,.084,-.068,.318,-.185,.034,.41,.021,-.014,-.319,-.008,-.948,-.269,-.24,.282,-.8,.546,-.249,.28,.8,.52,-.172,.318,-.081,.208,-.239,.336,.054,-.992,-.115,-.184,-.466,-.866,0,0,0],[.867,-.001,-.167,.003,.232,.117,-.113,-.233,.126,-.091,.203,.041,.068,.412,.025,-.158,-.347,-.233,-.908,-.199,-.186,.441,-.837,.526,-.153,.28,.8,.52,-.169,.315,-.076,.214,-.258,.149,.051,-.998,-.045,-.409,-.64,-.651,0,0,0],[1,-.002,-.167,.004,.064,.127,-.119,-.329,.166,-.084,.066,.23,.029,.448,.137,-.131,-.303,-.33,-.894,-.093,-.081,.53,-.855,.504,-.119,.28,.8,.52,-.167,.313,-.075,.219,-.277,-.044,.25,-.95,-.188,-.504,-.801,-.323,0,0,0],[1.217,-.003,-.167,.006,.001,.137,-.125,-.368,.185,-.066,.027,.335,-.021,.454,.272,.073,-.255,-.115,-.96,-.01,.01,.535,-.881,.467,-.069,.28,.8,.52,-.165,.309,-.07,.222,-.289,-.165,.521,-.775,-.358,-.532,-.845,-.056,0,0,0],[1.433,-.003,-.168,.007,.037,.146,-.137,-.366,.187,-.052,.066,.366,-.043,.328,.303,.319,-.134,.281,-.95,.018,.06,.512,-.895,.445,-.016,.28,.8,.52,-.164,.306,-.067,.222,-.292,-.157,.797,-.487,-.356,-.556,-.827,.079,0,0,0],[1.65,-.003,-.168,.009,.121,.15,-.152,-.371,.177,-.049,.085,.35,-.041,.163,.271,.423,-.066,.518,-.853,.024,.083,.498,-.899,.436,.038,.28,.8,.52,-.164,.301,-.064,.222,-.29,-.073,.924,-.362,-.123,-.587,-.799,.135,0,0,0],[1.825,-.003,-.168,.012,.254,.149,-.168,-.381,.163,-.055,.069,.306,-.04,.064,.262,.373,.025,.511,-.859,.027,.089,.493,-.899,.424,.112,.28,.8,.52,-.163,.294,-.061,.222,-.286,.07,.947,-.317,.06,-.627,-.765,.148,0,0,0],[2,-.004,-.169,.016,.428,.14,-.177,-.357,.15,-.062,.062,.235,-.065,.028,.253,.284,.166,.465,-.87,.002,.091,.47,-.899,.41,.153,.28,.8,.52,-.163,.285,-.064,.221,-.284,.221,.963,-.242,.119,-.675,-.729,.113,0,0,0],[2.1,-.004,-.172,.02,.605,.127,-.173,-.269,.136,-.065,.106,.155,-.107,.043,.234,.236,.231,.396,-.889,-.064,.09,.416,-.902,.426,.074,.28,.8,.52,-.163,.276,-.066,.218,-.283,.357,.962,-.261,.083,-.711,-.703,0,0,0,0],[2.2,-.004,-.173,.022,.756,.113,-.159,-.157,.123,-.063,.186,.093,-.143,.093,.201,.24,.178,.286,-.942,-.133,.073,.356,-.879,.466,-.096,.28,.8,.52,-.163,.269,-.068,.214,-.282,.467,.915,-.403,-.023,-.696,-.694,-.187,0,0,0],[2.3,-.004,-.167,.023,.883,.096,-.131,-.081,.117,-.056,.274,.068,-.155,.135,.14,.293,.061,.231,-.971,-.178,.032,.334,-.851,.482,-.209,.28,.8,.52,-.163,.268,-.075,.211,-.278,.536,.825,-.542,-.163,-.616,-.697,-.366,0,0,0],[2.4,-.004,-.157,.021,.982,.087,-.091,-.071,.118,-.048,.32,.072,-.162,.144,.07,.355,-.009,.254,-.967,-.19,-.03,.355,-.868,.461,-.185,.28,.8,.52,-.162,.269,-.099,.21,-.27,.553,.76,-.582,-.29,-.543,-.691,-.478,0,0,0],[2.471,-.004,-.149,.016,1.047,.1,-.052,-.09,.117,-.038,.317,.074,-.184,.13,.015,.379,-.004,.345,-.939,-.171,-.094,.394,-.901,.426,-.076,.28,.8,.52,-.16,.268,-.124,.21,-.258,.55,.745,-.563,-.358,-.53,-.656,-.537,0,0,0],[2.543,-.004,-.146,.01,1.072,.137,-.02,-.1,.116,-.029,.285,.068,-.215,.115,-.028,.378,-.025,.491,-.871,-.149,-.137,.416,-.922,.387,.023,.28,.8,.52,-.16,.266,-.143,.21,-.246,.55,.724,-.562,-.399,-.55,-.614,-.567,0,0,0],[2.614,-.004,-.147,.006,1.067,.172,.002,-.092,.115,-.017,.25,.056,-.237,.123,-.077,.367,-.128,.657,-.743,-.132,-.158,.426,-.934,.346,.087,.28,.8,.52,-.161,.256,-.165,.209,-.236,.55,.652,-.575,-.494,-.571,-.588,-.573,0,0,0],[2.686,-.003,-.148,.004,1.051,.17,-.001,-.083,.124,-.005,.237,.061,-.225,.149,-.116,.357,-.227,.734,-.64,-.101,-.162,.443,-.936,.313,.16,.28,.8,.52,-.163,.25,-.153,.208,-.231,.55,.562,-.583,-.587,-.601,-.594,-.535,0,0,0],[2.757,-.002,-.149,.003,1.035,.167,-.004,-.076,.134,.008,.223,.066,-.213,.178,-.166,.342,-.294,.827,-.479,-.068,-.166,.459,-.931,.281,.233,.28,.8,.52,-.165,.244,-.148,.206,-.228,.55,.457,-.57,-.683,-.63,-.6,-.494,0,0,0],[2.829,-.002,-.151,.001,1.019,.165,-.006,-.067,.144,.019,.21,.072,-.202,.201,-.216,.319,-.325,.896,-.302,-.035,-.17,.471,-.919,.248,.305,.28,.8,.52,-.166,.237,-.149,.204,-.224,.55,.342,-.55,-.762,-.656,-.606,-.45,0,0,0],[2.9,-.002,-.151,.001,1.019,.165,-.006,-.067,.144,.019,.21,.072,-.202,.22,-.241,.312,-.411,.892,-.188,-.035,-.17,.471,-.919,.248,.305,.28,.8,.52,-.166,.237,-.149,.204,-.224,.55,.317,-.514,-.797,-.656,-.606,-.45,0,0,0]],0,3),mc_heavy:f_([[.08,0,.023,0,.012,.292,.037,-.108,.117,-.027,-.043,.041,-.003,-.045,-.181,.519,-.337,.941,.029,.05,-.21,.502,-.906,.36,.224,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.744,-.611,-.27,-.44,-.781,-.442,0,0,0],[.127,0,-.013,0,.007,.353,.032,-.06,.056,-.038,-.095,-.035,-.034,-.113,-.134,.523,-.291,.957,.001,.102,-.184,.51,-.834,.425,.353,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.782,-.617,-.09,-.58,-.756,-.304,0,0,0],[.173,0,-.065,0,-.004,.409,.02,-.036,.062,-.056,-.086,-.139,-.028,-.149,-.07,.527,-.216,.971,-.104,.155,-.152,.507,-.749,.476,.461,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.802,-.594,.059,-.688,-.714,-.129,0,0,0],[.22,0,-.115,0,-.017,.406,-.005,-.054,.133,-.056,-.015,-.277,.013,-.146,-.01,.532,-.144,.962,-.23,.207,-.114,.498,-.685,.484,.545,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.83,-.542,.133,-.732,-.68,.053,0,0,0],[.267,0,-.155,0,-.022,.329,-.033,-.115,.22,-.038,.049,-.409,.076,-.123,.049,.535,-.096,.927,-.362,.266,-.07,.478,-.662,.401,.633,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.865,-.475,.16,-.68,-.701,.216,0,0,0],[.313,0,-.178,0,-.019,.201,-.058,-.207,.283,-.004,.048,-.446,.128,-.072,.111,.512,-.101,.861,-.499,.318,-.014,.451,-.654,.168,.738,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.907,-.391,.158,-.553,-.753,.358,0,0,0],[.36,0,-.168,0,-.009,.078,-.081,-.297,.268,.034,-.006,-.345,.145,-.029,.169,.434,-.175,.753,-.634,.351,.033,.424,-.595,.243,.766,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.949,-.278,.148,-.607,-.55,.573,0,0,0],[.407,0,-.102,0,-.002,.008,-.083,-.314,.207,.05,-.061,-.284,.106,-.025,.225,.366,-.283,.579,-.765,.355,.12,.404,-.594,.32,.738,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.974,-.156,.161,-.528,-.531,.663,0,0,0],[.453,0,-.015,0,.011,-.033,-.073,-.3,.14,.057,-.084,-.225,.071,-.047,.282,.326,-.328,.348,-.878,.301,.228,.353,-.69,.371,.621,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.972,-.089,.216,-.347,-.624,.701,0,0,0],[.5,0,.03,0,.021,-.056,-.066,-.278,.07,.068,-.097,-.158,.037,-.075,.332,.286,-.313,.109,-.943,.258,.31,.324,-.742,.393,.544,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.952,-.045,.303,-.369,-.507,.779,0,0,0],[.529,0,.03,0,.028,-.066,-.06,-.252,.003,.078,-.096,-.094,.009,-.103,.371,.246,-.255,-.098,-.962,.237,.358,.321,-.802,.336,.494,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.912,-.019,.41,-.394,-.455,.799,0,0,0],[.558,0,.03,0,.035,-.067,-.055,-.233,-.058,.084,-.087,-.041,-.016,-.126,.398,.213,-.179,-.26,-.949,.218,.372,.318,-.826,.354,.439,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.859,-.002,.512,-.446,-.416,.792,0,0,0],[.588,0,.03,0,.041,-.063,-.048,-.222,-.109,.082,-.072,-.005,-.033,-.139,.41,.192,-.115,-.39,-.913,.193,.391,.321,-.861,.339,.378,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.812,.003,.583,-.513,-.379,.77,0,0,0],[.617,0,.03,0,.046,-.053,-.043,-.221,-.153,.064,-.047,-.001,-.037,-.139,.411,.177,-.085,-.488,-.869,.178,.418,.296,-.891,.35,.291,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.769,-.016,.64,-.485,-.359,.797,0,0,0],[.646,0,.03,0,.051,-.043,-.037,-.22,-.197,.045,-.021,0,-.042,-.139,.411,.164,-.062,-.58,-.812,.166,.446,.265,-.913,.352,.204,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.723,-.031,.69,-.44,-.332,.834,0,0,0],[.675,0,.03,0,.052,-.024,-.028,-.23,-.218,.027,.003,.004,-.04,-.142,.413,.148,-.06,-.632,-.772,.155,.467,.229,-.912,.33,.243,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.688,-.023,.725,-.425,-.281,.861,0,0,0],[.704,0,.03,0,.054,-.004,-.02,-.241,-.239,.008,.027,.008,-.043,-.146,.413,.134,-.058,-.681,-.73,.141,.487,.192,-.907,.307,.289,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.653,-.014,.757,-.407,-.232,.883,0,0,0],[.733,0,.03,0,.063,.016,-.009,-.251,-.231,.002,.046,.026,-.045,-.154,.423,.121,-.077,-.689,-.721,.127,.503,.164,-.9,.288,.328,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.634,.009,.773,-.447,-.173,.878,0,0,0],[.763,0,.03,0,.077,.034,.002,-.265,-.206,.002,.06,.055,-.05,-.165,.438,.095,-.086,-.665,-.742,.111,.523,.127,-.92,.257,.296,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.607,.056,.792,-.446,-.12,.887,0,0,0],[.792,0,.03,0,.09,.052,.014,-.28,-.171,.01,.071,.09,-.052,-.18,.456,.06,-.094,-.639,-.764,.094,.535,.093,-.941,.237,.24,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.601,.133,.788,-.45,-.077,.89,0,0,0],[.821,0,.03,0,.104,.07,.026,-.297,-.127,.023,.078,.13,-.052,-.192,.465,.029,-.105,-.596,-.796,.082,.537,.066,-.954,.25,.165,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.595,.197,.779,-.436,-.044,.899,0,0,0],[.85,0,.03,0,.12,.088,.038,-.312,-.076,.039,.086,.172,-.052,-.194,.461,.014,-.109,-.533,-.839,.082,.528,.069,-.959,.264,.099,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.54,.201,.817,-.38,-.061,.923,0,0,0],[.9,0,.03,0,.136,.105,.05,-.327,-.027,.056,.091,.213,-.054,-.192,.457,-.001,-.119,-.471,-.874,.086,.517,.07,-.961,.275,.021,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.483,.204,.852,-.345,-.069,.936,0,0,0],[.95,0,.03,0,.159,.121,.059,-.333,.025,.072,.077,.23,-.043,-.173,.43,.015,-.132,-.364,-.922,.113,.488,.127,-.95,.313,.004,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.433,.143,.89,-.282,-.18,.942,0,0,0],[1,0,.03,0,.183,.137,.065,-.328,.076,.088,.042,.22,-.024,-.15,.407,.077,-.114,-.198,-.974,.125,.45,.188,-.947,.319,.031,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.46,.002,.888,-.214,-.326,.921,0,0,0],[1.1,0,.03,0,.212,.149,.061,-.309,.12,.102,0,.186,-.008,-.125,.379,.172,-.085,.03,-.996,.132,.407,.289,-.955,.282,.09,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.5,-.217,.839,-.15,-.54,.828,0,0,0],[1.2,0,.03,0,.25,.16,.048,-.277,.157,.112,-.04,.145,-.005,-.11,.336,.266,-.079,.294,-.953,.135,.343,.389,-.963,.232,.139,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.549,-.401,.734,-.1,-.729,.677,0,0,0],[1.3,0,.03,0,.305,.167,.027,-.225,.187,.108,-.069,.109,-.023,-.113,.253,.377,-.132,.669,-.731,.136,.209,.492,-.964,.132,.232,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.593,-.575,.564,-.148,-.894,.424,0,0,0],[1.4,0,.03,0,.397,.162,-.008,-.119,.198,.083,-.066,.107,-.077,-.2,.098,.505,-.19,.981,-.033,.163,.05,.525,-.948,-.095,.304,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.626,-.686,.372,-.154,-.978,.14,0,0,0],[1.5,0,.03,0,.483,.154,-.049,-.002,.206,.042,-.028,.121,-.123,-.229,-.046,.499,-.321,.776,.542,.17,-.057,.522,-.895,-.362,.261,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.825,-.5,.264,-.122,-.987,-.101,0,0,0],[1.6,0,-.125,0,.476,.166,-.08,.062,.241,-.025,.041,.043,-.133,-.169,-.113,.513,-.24,.585,.775,.123,-.098,.529,-.971,-.194,.143,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,-.187,-.965,-.185,0,0,0],[1.733,0,-.264,0,.383,.205,-.103,.071,.325,-.108,.159,-.105,-.093,-.027,-.159,.527,.005,.322,.947,-.117,-.138,.521,-.887,.374,-.27,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,-.14,-.933,-.331,0,0,0],[1.867,0,-.34,0,.229,.259,-.109,.079,.444,-.143,.203,-.183,-.043,.144,-.229,.481,.435,.116,.893,-.326,-.182,.406,-.53,.793,-.3,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,-.133,-.829,-.542,0,0,0],[2,0,-.34,0,.048,.301,-.087,.105,.56,-.125,.082,-.14,-.07,.27,-.297,.378,.764,.021,.645,-.398,-.213,.316,-.38,.913,-.148,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.012,-.807,-.59,0,0,0],[2.044,0,-.34,0,-.112,.297,-.058,.124,.633,-.094,-.004,.001,-.076,.32,-.366,.262,.908,-.084,.411,-.433,-.247,.237,-.338,.941,.007,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.222,-.83,-.512,0,0,0],[2.089,0,-.34,0,-.244,.261,-.038,.127,.671,-.061,.032,.118,-.013,.332,-.42,.133,.949,-.214,.231,-.438,-.284,.177,-.377,.918,.12,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.449,-.843,-.295,0,0,0],[2.133,0,-.34,0,-.358,.214,-.025,.121,.695,-.028,.117,.196,.076,.313,-.454,-.001,.938,-.338,.078,-.422,-.324,.145,-.455,.872,.181,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.954,-.252,.162,.609,-.791,-.057,0,0,0],[2.178,0,-.34,0,-.444,.163,-.018,.108,.714,-.002,.183,.262,.148,.267,-.469,-.115,.891,-.453,-.042,-.392,-.357,.152,-.533,.823,.199,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.565,.461,-.684,.681,-.732,-.027,0,0,0],[2.222,0,-.34,0,-.485,.116,-.021,.091,.726,.011,.204,.303,.168,.213,-.475,-.183,.82,-.56,-.115,-.362,-.382,.164,-.594,.777,.209,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.5,.452,-.739,.737,-.676,.002,0,0,0],[2.267,0,-.34,0,-.483,.086,-.028,.074,.728,.008,.194,.307,.155,.181,-.476,-.212,.782,-.608,-.137,-.343,-.395,.175,-.629,.746,.218,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.769,-.639,.024,0,0,0],[2.311,0,-.34,0,-.449,.079,-.033,.052,.718,-.012,.186,.288,.149,.172,-.475,-.221,.788,-.605,-.114,-.341,-.388,.194,-.622,.753,.217,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.767,-.641,.034,0,0,0],[2.356,0,-.34,0,-.416,.071,-.037,.034,.705,-.032,.179,.266,.142,.164,-.474,-.23,.793,-.603,-.088,-.339,-.381,.211,-.615,.759,.214,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.765,-.643,.043,0,0,0],[2.4,0,-.34,0,-.382,.063,-.042,.013,.695,-.05,.171,.247,.135,.155,-.473,-.238,.797,-.601,-.062,-.336,-.373,.229,-.608,.765,.213,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.764,-.644,.053,0,0,0],[2.438,0,-.34,0,-.329,.06,-.032,-.012,.694,-.082,.198,.218,.142,.157,-.472,-.238,.829,-.558,.034,-.336,-.355,.256,-.589,.787,.184,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.75,-.659,.062,0,0,0],[2.475,0,-.34,0,-.276,.057,-.022,-.037,.695,-.116,.223,.19,.148,.159,-.472,-.237,.849,-.511,.133,-.334,-.336,.283,-.571,.807,.154,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.736,-.673,.073,0,0,0],[2.513,0,-.34,0,-.224,.054,-.012,-.063,.696,-.147,.249,.161,.156,.161,-.471,-.237,.855,-.463,.233,-.331,-.316,.308,-.553,.824,.123,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.724,-.685,.084,0,0,0],[2.55,0,-.34,0,-.17,.063,-.004,-.065,.675,-.152,.28,.086,.153,.179,-.473,-.22,.86,-.312,.404,-.326,-.295,.332,-.547,.833,.077,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.616,-.78,-.113,0,0,0],[2.588,0,-.34,0,-.117,.072,.004,-.066,.652,-.158,.308,.009,.149,.197,-.475,-.201,.819,-.146,.555,-.321,-.274,.355,-.542,.84,.031,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.501,.45,-.739,.457,-.84,-.294,0,0,0],[2.625,0,-.34,0,-.067,.078,-.009,-.037,.628,-.135,.305,-.05,.125,.262,-.469,-.125,.697,.082,.712,-.309,-.248,.384,-.551,.834,-.032,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.193,.098,-.976,.072,-.812,-.579,0,0,0],[2.663,0,-.34,0,.008,.093,-.024,.005,.592,-.112,.275,-.095,.055,.326,-.445,-.012,.47,.318,.823,-.299,-.222,.407,-.567,.818,-.093,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.109,-.041,-.993,-.171,-.734,-.657,0,0,0],[2.7,0,-.34,0,.138,.112,-.034,.031,.548,-.101,.231,-.111,-.051,.358,-.397,.135,.159,.502,.85,-.281,-.189,.436,-.584,.798,-.148,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.099,-.144,-.985,-.328,-.694,-.641,0,0,0],[2.738,0,-.34,0,.326,.122,-.04,0,.508,-.102,.188,-.091,-.148,.338,-.347,.263,-.154,.58,.8,-.264,-.16,.457,-.609,.771,-.186,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.337,-.184,-.923,-.423,-.676,-.604,0,0,0],[2.775,0,-.34,0,.481,.15,-.038,-.024,.47,-.096,.151,-.089,-.22,.307,-.311,.337,-.376,.593,.712,-.244,-.138,.475,-.64,.743,-.196,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.495,-.195,-.847,-.49,-.663,-.566,0,0,0],[2.813,0,-.302,0,.637,.177,-.041,-.048,.431,-.091,.118,-.074,-.297,.264,-.275,.398,-.576,.577,.579,-.223,-.115,.491,-.671,.713,-.201,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.64,-.186,-.746,-.542,-.66,-.52,0,0,0],[2.85,0,-.258,0,.794,.204,-.047,-.072,.394,-.088,.093,-.046,-.372,.213,-.244,.447,-.74,.532,.411,-.203,-.09,.505,-.701,.684,-.2,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.765,-.16,-.624,-.584,-.663,-.469,0,0,0]],0,3),mc_block:f_([[0,0,-.173,.011,1.154,.161,-.013,-.291,.201,.101,.072,.092,-.192,.258,-.25,.35,-.613,.783,.107,-.035,-.175,.433,-.935,-.145,.325,.28,.8,.52,-.156,.222,-.126,.19,-.247,.575,.478,-.373,-.795,-.552,-.66,-.51,0,0,0],[.077,0,-.176,.017,1.169,.162,-.011,-.284,.197,.064,.017,.075,-.229,.252,-.265,.364,-.677,.714,.177,-.063,-.153,.411,-.902,-.217,.373,.28,.8,.52,-.157,.211,-.142,.19,-.256,.575,.559,-.292,-.776,-.635,-.58,-.51,0,0,0],[.154,0,-.18,.023,1.178,.164,-.011,-.242,.196,.03,.002,.07,-.248,.268,-.286,.346,-.703,.662,.259,-.083,-.114,.42,-.865,-.255,.433,.28,.8,.52,-.146,.216,-.074,.189,-.269,.575,.545,-.25,-.8,-.753,-.47,-.46,0,0,0],[.231,.001,-.184,.031,1.183,.167,-.012,-.176,.201,.002,.013,.078,-.258,.293,-.311,.3,-.691,.616,.379,-.098,-.066,.446,-.865,-.203,.459,.28,.8,.52,-.116,.25,.103,.187,-.283,.575,.472,-.224,-.853,-.852,-.33,-.406,0,0,0],[.308,.002,-.188,.039,1.186,.17,-.014,-.115,.204,-.026,.026,.094,-.266,.32,-.329,.244,-.65,.546,.529,-.099,-.012,.478,-.882,-.077,.464,.28,.8,.52,-.08,.296,.287,.186,-.298,.575,.373,-.204,-.905,-.916,-.19,-.353,0,0,0],[.385,.003,-.195,.047,1.187,.174,-.016,-.095,.2,-.046,.015,.101,-.279,.344,-.352,.18,-.605,.392,.693,-.079,.043,.502,-.874,.059,.482,.28,.8,.52,-.051,.332,.424,.183,-.313,.576,.264,-.175,-.949,-.955,-.074,-.288,0,0,0],[.462,.005,-.204,.055,1.185,.178,-.017,-.087,.204,-.055,0,.075,-.311,.361,-.372,.118,-.507,.268,.819,-.049,.081,.491,-.835,.18,.52,.28,.8,.52,-.045,.335,.489,.178,-.33,.571,.174,-.135,-.976,-.977,-.016,-.213,0,0,0],[.538,.007,-.217,.063,1.185,.182,-.02,-.098,.214,-.063,-.019,.069,-.316,.37,-.389,.077,-.406,.22,.887,-.045,.104,.473,-.826,.252,.505,.28,.8,.52,-.049,.321,.489,.173,-.346,.553,.136,-.08,-.988,-.982,-.017,-.19,0,0,0],[.615,.008,-.229,.069,1.185,.185,-.021,-.097,.223,-.073,-.022,.051,-.323,.37,-.4,.075,-.338,.212,.917,-.052,.117,.458,-.829,.297,.475,.28,.8,.52,-.051,.309,.489,.17,-.358,.564,.116,-.088,-.989,-.981,-.035,-.189,0,0,0],[.692,.009,-.242,.076,1.184,.188,-.023,-.096,.231,-.082,-.025,.035,-.332,.364,-.408,.072,-.268,.202,.942,-.059,.131,.442,-.832,.339,.44,.28,.8,.52,-.053,.297,.489,.168,-.37,.575,.103,-.089,-.991,-.981,-.053,-.188,0,0,0],[.769,.01,-.254,.082,1.183,.19,-.024,-.094,.24,-.092,-.028,.019,-.339,.355,-.416,.07,-.199,.189,.962,-.066,.145,.425,-.835,.378,.4,.28,.8,.52,-.055,.286,.489,.166,-.381,.585,.101,-.079,-.992,-.98,-.072,-.188,0,0,0],[.846,.011,-.259,.084,1.18,.194,-.025,-.087,.246,-.103,-.029,.012,-.348,.348,-.422,.07,-.141,.167,.976,-.069,.148,.422,-.838,.383,.388,.28,.8,.52,-.055,.282,.489,.166,-.385,.606,.084,-.09,-.992,-.979,-.076,-.191,0,0,0],[.923,.011,-.264,.085,1.178,.196,-.025,-.08,.253,-.114,-.027,.006,-.356,.339,-.429,.07,-.084,.142,.986,-.072,.151,.42,-.842,.388,.375,.28,.8,.52,-.055,.279,.489,.166,-.387,.627,.074,-.094,-.993,-.978,-.081,-.194,0,0,0],[1,.011,-.268,.087,1.176,.198,-.027,-.074,.26,-.126,-.026,0,-.364,.33,-.436,.07,-.028,.114,.993,-.076,.153,.417,-.846,.392,.363,.28,.8,.52,-.055,.276,.489,.166,-.39,.648,.08,-.087,-.993,-.977,-.086,-.196,0,0,0]]),mc_hitA:f_([[.07,.003,-.167,.032,.916,.035,.077,-.034,.641,.069,.177,.015,-.274,.314,-.197,.225,-.628,.72,.296,-.072,-.121,.484,-.952,.281,.119,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.094,-.605,-.791,-.558,-.709,-.43,0,0,0],[.106,.023,-.17,.045,.906,-.121,.116,-.048,.539,.172,.412,.373,-.155,.334,-.175,.188,-.587,.651,.481,-.083,-.222,.474,-.987,.159,.028,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.082,-.585,-.807,-.392,-.695,-.603,0,0,0],[.141,.04,-.169,.033,.921,-.249,.148,.03,.33,.252,.956,.413,-.103,.357,-.182,.153,-.511,.536,.672,-.118,-.33,.391,-.986,.067,-.152,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.039,-.547,-.836,-.165,-.567,-.807,0,0,0],[.177,.062,-.16,.013,.959,-.333,.184,.055,.11,.317,1.594,-.155,.287,.373,-.189,.101,-.432,.34,.835,-.14,-.381,.308,-.939,.036,-.343,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.041,-.521,-.853,.073,-.47,-.879,0,0,0],[.213,.092,-.147,-.01,1.01,-.347,.221,.015,.069,.368,2.043,-.557,1.016,.374,-.158,.048,-.356,.224,.907,-.149,-.362,.292,-.876,-.047,-.479,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.08,-.509,-.857,.221,-.509,-.832,0,0,0],[.249,.116,-.128,-.039,1.052,-.333,.253,-.023,-.022,.358,2.154,-.821,1.379,.366,-.116,.032,-.34,.248,.907,-.167,-.31,.323,-.853,-.073,-.518,.28,.8,.52,-.172,.234,-.129,.2,-.22,.55,-.039,-.49,-.871,.245,-.634,-.733,0,0,0],[.284,.132,-.11,-.064,1.076,-.318,.272,-.033,-.07,.305,2.048,-1.06,1.407,.354,-.088,.061,-.392,.381,.838,-.193,-.247,.364,-.896,.017,-.443,.28,.8,.52,-.175,.227,-.109,.2,-.22,.55,.044,-.514,-.857,.073,-.73,-.68,0,0,0],[.32,.136,-.103,-.085,1.047,-.31,.257,-.001,-.051,.252,1.697,-1.262,1.154,.338,-.07,.094,-.421,.557,.715,-.226,-.186,.407,-.933,.128,-.336,.28,.8,.52,-.177,.222,-.059,.2,-.22,.55,.136,-.525,-.84,-.195,-.728,-.657,0,0,0],[.378,.132,-.103,-.094,.964,-.29,.224,.03,-.005,.212,1.067,-1.321,.657,.329,-.053,.097,-.409,.702,.582,-.228,-.137,.449,-.968,.169,-.184,.28,.8,.52,-.175,.218,-.027,.2,-.22,.55,.207,-.445,-.871,-.456,-.622,-.637,0,0,0],[.436,.124,-.105,-.099,.926,-.244,.218,.008,.031,.172,.467,-1.22,.196,.339,-.041,.094,-.394,.781,.485,-.227,-.132,.461,-.971,.214,-.106,.28,.8,.52,-.17,.22,-.009,.2,-.22,.55,.239,-.34,-.909,-.57,-.506,-.648,0,0,0],[.494,.114,-.111,-.106,.954,-.167,.219,-.053,.046,.117,.132,-1.089,-.07,.367,-.046,.116,-.413,.816,.405,-.23,-.153,.473,-.927,.352,-.127,.28,.8,.52,-.165,.225,-.013,.2,-.22,.55,.257,-.305,-.917,-.561,-.51,-.652,0,0,0],[.552,.098,-.119,-.108,1.01,-.077,.202,-.098,.032,.058,.112,-.961,-.168,.386,-.063,.149,-.451,.835,.317,-.234,-.186,.464,-.903,.399,-.163,.28,.8,.52,-.162,.231,-.041,.2,-.22,.55,.274,-.348,-.897,-.506,-.533,-.678,0,0,0],[.61,.078,-.13,-.101,1.046,-.002,.159,-.088,.011,.027,.176,-.824,-.229,.395,-.091,.194,-.485,.843,.232,-.241,-.221,.445,-.858,.484,-.171,.28,.8,.52,-.165,.239,-.134,.2,-.22,.55,.281,-.439,-.853,-.431,-.547,-.718,0,0,0],[.668,.06,-.139,-.09,1.017,.028,.11,-.049,.002,.027,.219,-.663,-.247,.395,-.129,.224,-.499,.847,.184,-.217,-.242,.446,-.852,.508,-.126,.28,.8,.52,-.168,.24,-.143,.2,-.22,.55,.235,-.536,-.811,-.403,-.566,-.72,0,0,0],[.726,.045,-.146,-.08,.954,.051,.077,-.038,-.031,.016,.221,-.456,-.239,.387,-.174,.229,-.483,.862,.154,-.166,-.245,.466,-.89,.454,-.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.126,-.621,-.774,-.45,-.579,-.679,0,0,0],[.784,.034,-.154,-.067,.915,.106,.068,-.071,-.087,-.018,.194,-.233,-.232,.361,-.213,.23,-.46,.878,.131,-.111,-.234,.487,-.923,.383,.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.029,-.661,-.749,-.507,-.605,-.614,0,0,0],[.842,.026,-.154,-.05,.925,.119,.046,-.08,-.027,-.007,.18,-.151,-.212,.339,-.23,.244,-.472,.874,.112,-.08,-.217,.501,-.94,.32,.117,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.047,-.635,-.771,-.563,-.613,-.555,0,0,0],[.9,.017,-.153,-.033,.933,.133,.025,-.09,.034,.003,.163,-.068,-.192,.316,-.247,.256,-.48,.873,.088,-.048,-.198,.512,-.944,.262,.2,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.067,-.609,-.79,-.608,-.625,-.49,0,0,0]],0,1),mc_hitB:f_([[.07,.02,-.132,-.034,.88,.255,-.052,-.1,.276,0,.172,-.311,-.384,.323,-.216,.142,-.39,.79,.474,.054,-.042,.41,-.663,.315,.679,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.165,-.338,-.926,-.828,-.557,-.069,0,0,0],[.101,.02,-.117,-.055,.808,.339,-.062,-.071,.331,-.001,.194,-.337,-.409,.336,-.187,.1,-.352,.771,.53,.102,.012,.381,-.379,.482,.79,.28,.8,.52,-.168,.233,-.135,.201,-.22,.555,.177,-.256,-.95,-.906,-.369,.208,0,0,0],[.133,.017,-.099,-.071,.8,.41,-.085,-.057,.375,.006,.403,-.165,-.209,.347,-.161,.122,-.395,.808,.437,.118,.042,.365,-.218,.566,.795,.28,.8,.52,-.157,.194,-.046,.201,-.22,.58,.253,-.206,-.945,-.943,-.148,.298,0,0,0],[.164,.013,-.088,-.077,.889,.419,-.128,-.06,.412,.014,.723,.188,.031,.344,-.139,.215,-.482,.839,.251,.118,.053,.384,-.254,.587,.769,.28,.8,.52,-.155,.167,-.014,.2,-.22,.6,.41,-.185,-.893,-.969,-.018,.248,0,0,0],[.195,.011,-.09,-.074,.996,.372,-.165,-.068,.445,.024,.9,.48,.054,.306,-.138,.321,-.503,.853,.138,.092,.055,.42,-.394,.601,.695,.28,.8,.52,-.163,.156,-.075,.2,-.22,.606,.587,-.181,-.789,-.989,-.03,.144,0,0,0],[.226,.012,-.102,-.067,1.084,.322,-.187,-.079,.475,.033,.97,.625,.026,.25,-.154,.406,-.482,.872,.081,.055,.049,.452,-.537,.608,.585,.28,.8,.52,-.167,.154,-.11,.2,-.22,.601,.711,-.22,-.668,-.989,-.139,.048,0,0,0],[.258,.01,-.116,-.06,1.138,.307,-.206,-.085,.506,.039,1.051,.653,.036,.206,-.175,.454,-.458,.887,.054,.034,.038,.481,-.626,.593,.506,.28,.8,.52,-.171,.151,-.16,.2,-.22,.586,.719,-.342,-.605,-.976,-.219,-.007,0,0,0],[.289,.007,-.132,-.056,1.158,.305,-.214,-.082,.531,.029,1.141,.603,.054,.171,-.198,.478,-.427,.903,.039,.022,.031,.499,-.675,.586,.449,.28,.8,.52,-.174,.149,-.187,.2,-.22,.558,.659,-.478,-.58,-.961,-.274,-.035,0,0,0],[.32,.004,-.147,-.053,1.135,.308,-.199,-.08,.559,.015,1.186,.507,.104,.148,-.217,.482,-.383,.923,.032,.026,.029,.511,-.694,.588,.417,.28,.8,.52,-.175,.15,-.196,.2,-.22,.55,.568,-.584,-.58,-.945,-.327,-.024,0,0,0],[.356,0,-.158,-.054,1.093,.331,-.171,-.088,.589,-.017,1.206,.418,.188,.136,-.234,.472,-.359,.933,.035,.05,.025,.522,-.69,.596,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.492,-.633,-.598,-.923,-.383,.025,0,0,0],[.393,-.002,-.162,-.057,1.067,.349,-.152,-.093,.606,-.043,1.178,.39,.205,.127,-.245,.467,-.337,.94,.053,.071,.016,.526,-.682,.615,.396,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.452,-.653,-.607,-.897,-.439,.057,0,0,0],[.429,-.003,-.161,-.06,1.055,.35,-.142,-.092,.606,-.062,1.104,.399,.148,.119,-.251,.467,-.318,.945,.074,.07,-.009,.533,-.696,.609,.38,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.431,-.665,-.61,-.875,-.484,.026,0,0,0],[.465,-.005,-.16,-.064,1.041,.35,-.132,-.092,.605,-.083,1.031,.41,.09,.111,-.256,.467,-.299,.95,.095,.072,-.033,.538,-.707,.605,.367,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.409,-.677,-.612,-.85,-.526,-.007,0,0,0],[.501,-.006,-.16,-.068,1.029,.351,-.122,-.091,.605,-.101,.961,.427,.033,.103,-.262,.466,-.28,.953,.116,.076,-.058,.542,-.714,.603,.357,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.387,-.687,-.615,-.824,-.565,-.042,0,0,0],[.538,-.007,-.157,-.07,1.019,.345,-.11,-.089,.591,-.111,.878,.458,-.027,.097,-.269,.469,-.268,.955,.128,.066,-.082,.538,-.743,.545,.389,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.368,-.694,-.619,-.813,-.575,-.095,0,0,0],[.574,-.008,-.154,-.072,1.01,.338,-.098,-.084,.574,-.122,.8,.493,-.086,.09,-.274,.47,-.255,.957,.139,.056,-.105,.532,-.772,.483,.414,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.349,-.699,-.624,-.799,-.582,-.15,0,0,0],[.61,-.008,-.148,-.068,1.001,.322,-.08,-.08,.533,-.109,.701,.516,-.104,.095,-.279,.466,-.259,.958,.126,.044,-.121,.524,-.817,.397,.418,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.331,-.699,-.634,-.764,-.611,-.206,0,0,0],[.646,-.008,-.146,-.061,.994,.304,-.063,-.075,.488,-.092,.595,.485,-.087,.107,-.283,.461,-.281,.953,.115,.033,-.13,.515,-.853,.321,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.346,-.68,-.647,-.727,-.637,-.256,0,0,0],[.683,-.007,-.145,-.055,.986,.288,-.052,-.076,.452,-.075,.462,.401,-.068,.124,-.285,.452,-.311,.946,.09,.025,-.135,.507,-.881,.254,.4,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.381,-.643,-.664,-.692,-.66,-.291,0,0,0],[.719,-.007,-.145,-.049,.981,.274,-.046,-.08,.415,-.059,.324,.295,-.063,.14,-.284,.435,-.328,.941,.084,.017,-.138,.5,-.899,.209,.385,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.406,-.607,-.683,-.663,-.677,-.319,0,0,0],[.755,-.006,-.146,-.043,.976,.258,-.04,-.084,.383,-.047,.256,.241,-.065,.155,-.285,.425,-.35,.935,.058,.011,-.14,.496,-.908,.195,.371,.28,.8,.52,-.175,.159,-.178,.2,-.22,.55,.388,-.6,-.7,-.648,-.683,-.336,0,0,0],[.791,-.005,-.146,-.037,.972,.244,-.037,-.088,.348,-.034,.187,.187,-.073,.168,-.285,.414,-.374,.927,.034,.006,-.141,.491,-.916,.182,.357,.28,.8,.52,-.176,.169,-.185,.2,-.22,.55,.369,-.593,-.716,-.633,-.689,-.354,0,0,0],[.828,-.004,-.147,-.031,.969,.23,-.031,-.091,.315,-.022,.119,.135,-.082,.181,-.286,.403,-.398,.917,.011,0,-.143,.487,-.924,.169,.342,.28,.8,.52,-.176,.179,-.192,.2,-.22,.55,.35,-.586,-.731,-.617,-.694,-.371,0,0,0],[.864,-.003,-.148,-.025,.965,.216,-.027,-.096,.282,-.013,.112,.124,-.09,.198,-.284,.386,-.412,.911,0,-.001,-.145,.488,-.924,.175,.34,.28,.8,.52,-.173,.21,-.171,.2,-.22,.55,.309,-.589,-.747,-.621,-.689,-.373,0,0,0],[.9,-.003,-.148,-.02,.96,.202,-.023,-.098,.249,-.006,.108,.113,-.098,.213,-.282,.37,-.426,.905,-.01,-.001,-.146,.49,-.924,.181,.338,.28,.8,.52,-.17,.24,-.151,.2,-.22,.55,.269,-.591,-.761,-.626,-.683,-.376,0,0,0]],0,1),mc_hardA:f_([[.05,.005,-.173,.045,.901,-.02,.119,0,.855,.088,.198,-.022,-.328,.314,-.197,.225,-.628,.72,.296,-.072,-.121,.484,-.952,.281,.119,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.094,-.605,-.791,-.558,-.709,-.43,0,0,0],[.075,.033,-.178,.065,.886,-.245,.175,-.021,.708,.237,.536,.494,-.156,.334,-.175,.188,-.587,.651,.481,-.083,-.222,.474,-.987,.159,.028,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.082,-.585,-.807,-.392,-.695,-.603,0,0,0],[.1,.057,-.176,.047,.907,-.43,.221,.092,.407,.353,1.32,.551,-.081,.357,-.182,.153,-.511,.536,.672,-.118,-.33,.391,-.986,.067,-.152,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.039,-.547,-.836,-.165,-.567,-.807,0,0,0],[.125,.089,-.164,.019,.962,-.55,.273,.127,.09,.446,2.238,-.266,.481,.373,-.189,.101,-.432,.34,.835,-.14,-.381,.308,-.939,.036,-.343,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.041,-.521,-.853,.073,-.47,-.879,0,0,0],[.15,.133,-.145,-.014,1.036,-.57,.326,.071,.031,.519,2.886,-.845,1.53,.374,-.158,.048,-.356,.224,.907,-.149,-.362,.292,-.876,-.047,-.479,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.08,-.509,-.857,.221,-.509,-.832,0,0,0],[.175,.168,-.117,-.056,1.096,-.55,.372,.016,-.1,.506,3.046,-1.225,2.053,.366,-.116,.032,-.34,.248,.907,-.167,-.31,.323,-.853,-.073,-.518,.28,.8,.52,-.172,.234,-.129,.2,-.22,.55,-.039,-.49,-.871,.245,-.634,-.733,0,0,0],[.2,.189,-.092,-.092,1.13,-.528,.399,.001,-.169,.428,2.893,-1.569,2.093,.354,-.088,.061,-.392,.381,.838,-.193,-.247,.364,-.896,.017,-.443,.28,.8,.52,-.175,.227,-.109,.2,-.22,.55,.044,-.514,-.857,.073,-.73,-.68,0,0,0],[.27,.196,-.082,-.123,1.089,-.517,.378,.047,-.141,.352,2.387,-1.86,1.729,.338,-.07,.094,-.421,.557,.715,-.226,-.186,.407,-.933,.128,-.336,.28,.8,.52,-.177,.222,-.059,.2,-.22,.55,.136,-.525,-.84,-.195,-.728,-.657,0,0,0],[.34,.19,-.08,-.135,.97,-.488,.33,.091,-.075,.294,1.481,-1.945,1.013,.329,-.053,.097,-.409,.702,.582,-.228,-.137,.449,-.968,.169,-.184,.28,.8,.52,-.175,.218,-.027,.2,-.22,.55,.207,-.445,-.871,-.456,-.622,-.637,0,0,0],[.41,.179,-.084,-.143,.915,-.422,.322,.06,-.023,.237,.616,-1.8,.349,.339,-.041,.094,-.394,.781,.485,-.227,-.132,.461,-.971,.214,-.106,.28,.8,.52,-.17,.22,-.009,.2,-.22,.55,.239,-.34,-.909,-.57,-.506,-.648,0,0,0],[.48,.165,-.093,-.153,.955,-.311,.324,-.028,-.002,.158,.134,-1.611,-.034,.367,-.046,.116,-.413,.816,.405,-.23,-.153,.473,-.927,.352,-.127,.28,.8,.52,-.165,.225,-.013,.2,-.22,.55,.257,-.305,-.917,-.561,-.51,-.652,0,0,0],[.533,.142,-.104,-.156,1.036,-.182,.298,-.093,-.021,.074,.105,-1.427,-.175,.386,-.063,.149,-.451,.835,.317,-.234,-.186,.464,-.903,.399,-.163,.28,.8,.52,-.162,.231,-.041,.2,-.22,.55,.274,-.348,-.897,-.506,-.533,-.678,0,0,0],[.585,.112,-.119,-.145,1.087,-.074,.237,-.079,-.052,.028,.197,-1.229,-.262,.395,-.091,.194,-.485,.843,.232,-.241,-.221,.445,-.858,.484,-.171,.28,.8,.52,-.165,.239,-.134,.2,-.22,.55,.281,-.439,-.853,-.431,-.547,-.718,0,0,0],[.638,.086,-.133,-.13,1.045,-.031,.166,-.022,-.065,.029,.259,-.997,-.288,.395,-.129,.224,-.499,.847,.184,-.217,-.242,.446,-.852,.508,-.126,.28,.8,.52,-.168,.24,-.143,.2,-.22,.55,.235,-.536,-.811,-.403,-.566,-.72,0,0,0],[.69,.065,-.144,-.115,.955,.004,.119,-.006,-.113,.013,.262,-.7,-.277,.387,-.174,.229,-.483,.862,.154,-.166,-.245,.466,-.89,.454,-.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.126,-.621,-.774,-.45,-.579,-.679,0,0,0],[.742,.049,-.155,-.096,.899,.082,.105,-.054,-.193,-.036,.223,-.378,-.267,.361,-.213,.23,-.46,.878,.131,-.111,-.234,.487,-.923,.383,.044,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.029,-.661,-.749,-.507,-.605,-.614,0,0,0],[.795,.037,-.154,-.072,.914,.101,.074,-.067,-.107,-.02,.203,-.26,-.238,.339,-.23,.244,-.472,.874,.112,-.08,-.217,.501,-.94,.32,.117,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.047,-.635,-.771,-.563,-.613,-.555,0,0,0],[.848,.025,-.154,-.048,.924,.122,.044,-.081,-.019,-.006,.178,-.141,-.209,.316,-.247,.256,-.48,.873,.088,-.048,-.198,.512,-.944,.262,.2,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.067,-.609,-.79,-.608,-.625,-.49,0,0,0],[.9,.012,-.153,-.024,.937,.14,.013,-.096,.068,.008,.154,-.021,-.181,.293,-.263,.266,-.483,.873,.061,-.018,-.176,.515,-.934,.21,.288,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.089,-.583,-.808,-.643,-.639,-.423,0,0,0]],0,1),mc_hardB:f_([[.05,.025,-.126,-.044,.86,.281,-.061,-.097,.31,-.007,.184,-.426,-.449,.323,-.216,.142,-.39,.79,.474,.054,-.042,.41,-.663,.315,.679,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.165,-.338,-.926,-.828,-.557,-.069,0,0,0],[.071,.026,-.106,-.07,.768,.389,-.075,-.06,.381,-.008,.212,-.458,-.481,.336,-.187,.1,-.352,.771,.53,.102,.012,.381,-.379,.482,.79,.28,.8,.52,-.168,.233,-.135,.201,-.22,.555,.177,-.256,-.95,-.906,-.369,.208,0,0,0],[.093,.021,-.084,-.091,.758,.48,-.104,-.042,.436,0,.48,-.238,-.224,.347,-.161,.122,-.395,.808,.437,.118,.042,.365,-.218,.566,.795,.28,.8,.52,-.157,.194,-.046,.201,-.22,.58,.253,-.206,-.945,-.943,-.148,.298,0,0,0],[.114,.016,-.069,-.099,.871,.492,-.159,-.047,.483,.011,.889,.213,.082,.344,-.139,.215,-.482,.839,.251,.118,.053,.384,-.254,.587,.769,.28,.8,.52,-.155,.167,-.014,.2,-.22,.6,.41,-.185,-.893,-.969,-.018,.248,0,0,0],[.136,.014,-.073,-.095,1.008,.432,-.206,-.056,.526,.024,1.116,.587,.112,.306,-.138,.321,-.503,.853,.138,.092,.055,.42,-.394,.601,.695,.28,.8,.52,-.163,.156,-.075,.2,-.22,.606,.587,-.181,-.789,-.989,-.03,.144,0,0,0],[.157,.015,-.088,-.085,1.121,.367,-.234,-.07,.564,.036,1.206,.772,.076,.25,-.154,.406,-.482,.872,.081,.055,.049,.452,-.537,.608,.585,.28,.8,.52,-.167,.154,-.11,.2,-.22,.601,.711,-.22,-.668,-.989,-.139,.048,0,0,0],[.179,.013,-.106,-.077,1.19,.348,-.258,-.078,.604,.043,1.31,.808,.089,.206,-.175,.454,-.458,.887,.054,.034,.038,.481,-.626,.593,.506,.28,.8,.52,-.171,.151,-.16,.2,-.22,.586,.719,-.342,-.605,-.976,-.219,-.007,0,0,0],[.2,.009,-.127,-.071,1.216,.346,-.268,-.074,.636,.03,1.425,.744,.112,.171,-.198,.478,-.427,.903,.039,.022,.031,.499,-.675,.586,.449,.28,.8,.52,-.174,.149,-.187,.2,-.22,.558,.659,-.478,-.58,-.961,-.274,-.035,0,0,0],[.256,.005,-.146,-.068,1.186,.349,-.25,-.071,.672,.012,1.483,.622,.176,.148,-.217,.482,-.383,.923,.032,.026,.029,.511,-.694,.588,.417,.28,.8,.52,-.175,.15,-.196,.2,-.22,.55,.568,-.584,-.58,-.945,-.327,-.024,0,0,0],[.312,.001,-.159,-.069,1.133,.379,-.214,-.082,.71,-.028,1.508,.508,.283,.136,-.234,.472,-.359,.933,.035,.05,.025,.522,-.69,.596,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.492,-.633,-.598,-.923,-.383,.025,0,0,0],[.368,-.002,-.164,-.073,1.099,.401,-.19,-.088,.732,-.062,1.472,.471,.306,.127,-.245,.467,-.337,.94,.053,.071,.016,.526,-.682,.615,.396,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.452,-.653,-.607,-.897,-.439,.057,0,0,0],[.424,-.004,-.163,-.077,1.084,.403,-.176,-.087,.732,-.087,1.378,.484,.232,.119,-.251,.467,-.318,.945,.074,.07,-.009,.533,-.696,.609,.38,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.431,-.665,-.61,-.875,-.484,.026,0,0,0],[.48,-.006,-.163,-.082,1.066,.403,-.164,-.087,.731,-.113,1.283,.498,.158,.111,-.256,.467,-.299,.95,.095,.072,-.033,.538,-.707,.605,.367,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.409,-.677,-.612,-.85,-.526,-.007,0,0,0],[.511,-.007,-.162,-.087,1.051,.404,-.151,-.086,.731,-.137,1.194,.52,.086,.103,-.262,.466,-.28,.953,.116,.076,-.058,.542,-.714,.603,.357,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.387,-.687,-.615,-.824,-.565,-.042,0,0,0],[.543,-.009,-.158,-.089,1.038,.396,-.135,-.083,.713,-.149,1.088,.559,.008,.097,-.269,.469,-.268,.955,.128,.066,-.082,.538,-.743,.545,.389,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.368,-.694,-.619,-.813,-.575,-.095,0,0,0],[.574,-.01,-.154,-.092,1.027,.388,-.12,-.077,.692,-.163,.988,.603,-.067,.09,-.274,.47,-.255,.957,.139,.056,-.105,.532,-.772,.483,.414,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.349,-.699,-.624,-.799,-.582,-.15,0,0,0],[.606,-.01,-.147,-.087,1.015,.368,-.098,-.071,.639,-.146,.862,.633,-.091,.095,-.279,.466,-.259,.958,.126,.044,-.121,.524,-.817,.397,.418,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.331,-.699,-.634,-.764,-.611,-.206,0,0,0],[.637,-.01,-.144,-.079,1.005,.344,-.076,-.066,.581,-.125,.726,.593,-.069,.107,-.283,.461,-.281,.953,.115,.033,-.13,.515,-.853,.321,.411,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.346,-.68,-.647,-.727,-.637,-.256,0,0,0],[.669,-.009,-.143,-.071,.996,.324,-.062,-.066,.535,-.103,.555,.485,-.044,.124,-.285,.452,-.311,.946,.09,.025,-.135,.507,-.881,.254,.4,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.381,-.643,-.664,-.692,-.66,-.291,0,0,0],[.7,-.009,-.143,-.063,.989,.306,-.053,-.072,.489,-.083,.379,.35,-.038,.14,-.284,.435,-.328,.941,.084,.017,-.138,.5,-.899,.209,.385,.28,.8,.52,-.175,.148,-.171,.2,-.22,.55,.406,-.607,-.683,-.663,-.677,-.319,0,0,0],[.731,-.008,-.144,-.055,.983,.286,-.047,-.076,.447,-.066,.292,.281,-.041,.155,-.285,.425,-.35,.935,.058,.011,-.14,.496,-.908,.195,.371,.28,.8,.52,-.175,.159,-.178,.2,-.22,.55,.388,-.6,-.7,-.648,-.683,-.336,0,0,0],[.763,-.007,-.145,-.047,.978,.268,-.042,-.082,.402,-.05,.203,.212,-.05,.168,-.285,.414,-.374,.927,.034,.006,-.141,.491,-.916,.182,.357,.28,.8,.52,-.176,.169,-.185,.2,-.22,.55,.369,-.593,-.716,-.633,-.689,-.354,0,0,0],[.794,-.006,-.145,-.04,.973,.25,-.035,-.085,.359,-.035,.117,.146,-.062,.181,-.286,.403,-.398,.917,.011,0,-.143,.487,-.924,.169,.342,.28,.8,.52,-.176,.179,-.192,.2,-.22,.55,.35,-.586,-.731,-.617,-.694,-.371,0,0,0],[.826,-.004,-.146,-.032,.968,.232,-.03,-.091,.318,-.024,.108,.131,-.072,.198,-.284,.386,-.412,.911,0,-.001,-.145,.488,-.924,.175,.34,.28,.8,.52,-.173,.21,-.171,.2,-.22,.55,.309,-.589,-.747,-.621,-.689,-.373,0,0,0],[.857,-.003,-.147,-.025,.963,.214,-.025,-.095,.276,-.014,.102,.117,-.082,.213,-.282,.37,-.426,.905,-.01,-.001,-.146,.49,-.924,.181,.338,.28,.8,.52,-.17,.24,-.151,.2,-.22,.55,.269,-.591,-.761,-.626,-.683,-.376,0,0,0],[.889,-.002,-.149,-.016,.96,.196,-.023,-.101,.236,.001,.113,.113,-.1,.233,-.28,.341,-.448,.894,-.004,.001,-.148,.495,-.922,.18,.344,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.218,-.584,-.782,-.637,-.675,-.372,0,0,0],[.92,-.001,-.151,-.008,.956,.178,-.022,-.106,.195,.011,.12,.105,-.128,.252,-.279,.308,-.465,.885,.012,.005,-.149,.5,-.916,.173,.361,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.165,-.572,-.804,-.653,-.665,-.363,0,0,0]],0,1),mc_death:f_([[0,.033,-.142,-.162,.62,-.273,.048,-.069,.26,-.099,.48,.628,-.027,.275,-.262,.369,-.939,.228,.256,-.109,-.176,.459,-.981,.067,.18,.28,.8,.52,-.195,.139,-.007,.199,-.243,-.066,.725,.009,-.688,-.619,-.572,-.538,0,0,0],[.031,.044,-.122,-.189,.645,-.281,.068,-.096,.093,-.095,.503,.387,-.036,.241,-.081,.488,-.932,-.362,.004,-.178,-.341,.349,-.974,.228,-.007,.28,.8,.52,-.202,-.019,.075,.199,-.243,-.067,.832,.226,-.507,-.41,-.395,-.822,0,0,0],[.063,.051,-.107,-.209,.662,-.252,.07,-.097,-.029,-.061,.519,-.008,.016,.251,.119,.428,-.655,-.752,.072,-.226,-.461,.131,-.93,.351,-.104,.28,.8,.52,-.209,-.145,.139,.199,-.243,-.067,.741,.275,-.612,-.063,-.153,-.986,0,0,0],[.094,.057,-.097,-.228,.682,-.22,.069,-.092,-.112,-.017,.56,-.381,.074,.266,.284,.279,-.372,-.856,.359,-.148,-.503,-.171,-.901,.316,-.297,.28,.8,.52,-.209,-.169,.16,.199,-.243,-.067,.652,.124,-.748,.29,.132,-.948,0,0,0],[.125,.062,-.089,-.246,.701,-.19,.065,-.082,-.164,.029,.616,-.692,.136,.273,.368,.204,-.17,-.752,.637,.02,-.451,-.317,-.818,.28,-.502,.28,.8,.52,-.209,-.17,.152,.199,-.243,-.067,.643,-.053,-.764,.503,.349,-.791,0,0,0],[.156,.066,-.083,-.264,.713,-.172,.062,-.069,-.18,.064,.672,-.883,.181,.294,.392,.15,-.176,-.504,.846,.056,-.453,-.309,-.744,.275,-.609,.28,.8,.52,-.209,-.17,.136,.199,-.243,-.067,.706,-.28,-.65,.649,.315,-.693,0,0,0],[.188,.07,-.083,-.28,.715,-.172,.062,-.063,-.142,.073,.68,-.877,.159,.321,.364,.141,-.305,-.301,.903,-.035,-.49,-.251,-.723,.266,-.638,.28,.8,.52,-.209,-.171,.13,.199,-.243,-.067,.678,-.348,-.647,.604,.179,-.777,0,0,0],[.219,.073,-.084,-.295,.716,-.176,.062,-.056,-.094,.077,.676,-.797,.114,.34,.328,.143,-.442,-.135,.887,-.122,-.483,-.141,-.75,.215,-.626,.28,.8,.52,-.208,-.171,.128,.199,-.243,-.067,.638,-.366,-.677,.492,.042,-.87,0,0,0],[.25,.075,-.087,-.31,.721,-.183,.071,-.051,-.04,.075,.672,-.685,.064,.341,.303,.166,-.559,-.018,.829,-.172,-.469,-.055,-.795,.198,-.573,.28,.8,.52,-.208,-.172,.127,.198,-.243,-.067,.641,-.348,-.684,.387,-.059,-.92,0,0,0],[.281,.078,-.091,-.325,.733,-.193,.09,-.045,.023,.069,.678,-.539,.014,.324,.286,.21,-.671,.038,.74,-.205,-.462,-.002,-.839,.229,-.494,.28,.8,.52,-.208,-.171,.127,.198,-.243,-.067,.688,-.293,-.664,.289,-.122,-.95,0,0,0],[.313,.081,-.096,-.34,.744,-.202,.107,-.04,.085,.061,.691,-.392,-.034,.302,.27,.251,-.759,.104,.643,-.231,-.453,.052,-.872,.266,-.411,.28,.8,.52,-.208,-.171,.128,.198,-.243,-.067,.737,-.237,-.633,.185,-.178,-.966,0,0,0],[.344,.083,-.104,-.357,.762,-.208,.128,-.037,.141,.051,.716,-.25,-.078,.271,.259,.292,-.826,.155,.542,-.252,-.437,.094,-.884,.311,-.347,.28,.8,.52,-.209,-.171,.135,.198,-.242,-.067,.796,-.181,-.577,.101,-.23,-.968,0,0,0],[.375,.084,-.115,-.377,.787,-.21,.151,-.036,.191,.038,.75,-.111,-.123,.229,.253,.333,-.88,.187,.437,-.271,-.416,.126,-.881,.362,-.305,.28,.8,.52,-.21,-.17,.151,.198,-.242,-.067,.859,-.123,-.496,.037,-.276,-.96,0,0,0],[.406,.085,-.131,-.399,.812,-.213,.177,-.041,.224,.026,.783,-.002,-.16,.182,.248,.366,-.917,.217,.335,-.288,-.395,.156,-.868,.42,-.266,.28,.8,.52,-.21,-.17,.153,.199,-.242,-.059,.912,-.073,-.404,-.027,-.315,-.949,0,0,0],[.438,.085,-.156,-.427,.837,-.221,.208,-.055,.231,.014,.811,.062,-.186,.134,.248,.391,-.94,.242,.24,-.307,-.376,.185,-.842,.485,-.237,.28,.8,.52,-.209,-.171,.135,.198,-.241,-.035,.952,-.034,-.305,-.085,-.35,-.933,0,0,0],[.469,.086,-.199,-.466,.861,-.238,.249,-.075,.222,-.001,.833,.092,-.202,.091,.249,.406,-.95,.269,.157,-.325,-.358,.213,-.807,.54,-.24,.28,.8,.52,-.207,-.173,.084,.198,-.241,-.001,.977,-.009,-.214,-.106,-.406,-.908,0,0,0],[.5,.09,-.25,-.51,.881,-.269,.303,-.089,.227,-.017,.858,.105,-.207,.058,.252,.416,-.948,.306,.09,-.346,-.343,.233,-.767,.587,-.257,.28,.8,.52,-.205,-.174,-.058,.198,-.24,.013,.991,-.002,-.137,-.106,-.458,-.883,0,0,0],[.531,.095,-.312,-.562,.9,-.317,.376,-.093,.261,-.037,.889,.1,-.199,.037,.256,.422,-.934,.354,.044,-.363,-.332,.243,-.741,.62,-.259,.28,.8,.52,-.203,-.174,-.139,.203,-.241,-.198,.997,-.009,-.081,-.133,-.467,-.874,0,0,0],[.563,.099,-.394,-.629,.916,-.395,.476,-.082,.328,-.066,.931,.067,-.169,.036,.254,.428,-.905,.423,.03,-.374,-.318,.252,-.726,.642,-.246,.28,.8,.52,-.201,-.169,-.21,.222,-.224,-.494,.997,-.037,-.062,-.221,-.415,-.883,0,0,0],[.594,.1,-.497,-.715,.945,-.514,.615,-.056,.436,-.117,.998,.065,-.127,.046,.248,.436,-.864,.502,.038,-.372,-.306,.269,-.724,.656,-.213,.28,.8,.52,-.203,-.166,-.355,.25,-.233,-.749,.995,-.072,-.064,-.342,-.325,-.882,0,0,0],[.625,.094,-.629,-.825,1.044,-.698,.845,-.02,.577,-.167,1.133,.138,-.071,.098,.226,.45,-.822,.561,.098,-.351,-.31,.285,-.741,.659,-.131,.28,.8,.52,-.203,-.164,-.406,.279,-.243,-.946,.979,-.141,-.144,-.428,-.26,-.865,0,0,0],[.656,.087,-.743,-.942,1.279,-.875,1.194,.003,.709,-.188,1.376,.271,.02,.17,.183,.482,-.78,.6,.176,-.325,-.328,.288,-.767,.641,-.032,.28,.8,.52,-.185,-.2,-.317,.305,-.262,-1.088,.933,-.224,-.281,-.494,-.199,-.847,0,0,0],[.688,.071,-.735,-1.028,1.603,-.987,1.549,-.126,.509,.08,1.634,.123,.353,.362,.063,.411,-.576,.714,.399,-.251,-.45,.186,-.766,.525,.37,.28,.8,.52,-.189,-.282,-.235,.265,-.268,-1.237,.627,-.333,-.705,-.576,-.007,-.818,0,0,0],[.719,.043,-.736,-1.082,1.748,-1.086,1.744,-.258,.313,.208,1.941,-.443,.965,.509,.051,.207,-.13,.905,.405,-.253,-.463,.13,-.617,.404,.675,.28,.8,.52,-.233,-.344,-.249,.224,-.276,-1.234,.294,-.42,-.858,-.782,.257,-.567,0,0,0],[.75,.011,-.737,-1.129,1.813,-1.136,1.859,-.41,.171,.234,2.332,-.688,1.404,.547,.046,-.055,.169,.985,-.038,-.336,-.433,.064,-.409,.287,.866,.28,.8,.52,-.29,-.408,-.267,.179,-.286,-1.205,.294,-.42,-.858,-.801,.563,-.201,0,0,0],[.781,-.015,-.738,-1.154,1.888,-1.176,1.958,-.429,.243,.266,2.424,-.623,1.408,.536,.069,-.11,.085,.964,-.251,-.362,-.414,.048,-.149,.14,.979,.28,.8,.52,-.345,-.441,-.425,.131,-.296,-1.198,.294,-.42,-.858,-.767,.641,.029,0,0,0],[.813,-.032,-.739,-1.169,1.994,-1.237,2.093,-.366,.297,.282,2.529,-.559,1.389,.535,.115,-.072,-.049,.959,-.278,-.375,-.404,.014,-.127,.1,.987,.28,.8,.52,-.401,-.463,-.783,.078,-.308,-1.257,-.034,-.342,-.939,-.746,.664,.057,0,0,0],[.844,-.04,-.74,-1.178,2.209,-1.299,2.337,-.221,.34,.263,2.759,-.599,1.596,.529,.156,-.016,-.154,.944,-.292,-.379,-.4,.022,-.197,.199,.96,.28,.8,.52,-.436,-.461,-.933,.012,-.33,-1.438,.082,-.374,-.924,-.738,.673,.049,0,0,0],[.875,-.045,-.741,-1.187,2.359,-1.325,2.501,-.13,.355,.241,2.862,-.684,1.816,.525,.168,-.013,-.217,.921,-.324,-.378,-.4,.034,-.232,.299,.926,.28,.8,.52,-.445,-.465,-.92,-.044,-.351,-1.638,.1,-.397,-.912,-.738,.673,.049,0,0,0],[.906,-.044,-.741,-1.19,2.306,-1.316,2.451,-.121,.348,.242,2.73,-.676,1.791,.519,.184,-.037,-.25,.907,-.338,-.352,-.425,-.001,-.227,.278,.933,.28,.8,.52,-.449,-.481,-.979,-.067,-.348,-1.721,.064,-.372,-.926,-.594,.45,-.666,0,0,0],[.938,-.042,-.74,-1.193,2.195,-1.305,2.328,-.14,.318,.258,2.656,-.635,1.703,.513,.193,-.058,-.254,.91,-.327,-.348,-.426,-.038,-.239,.242,.941,.28,.8,.52,-.447,-.493,-.993,-.084,-.345,-1.725,-.015,-.256,-.967,-.573,.466,-.674,0,0,0],[.969,-.042,-.738,-1.193,2.097,-1.324,2.21,-.163,.257,.266,2.64,-.626,1.605,.513,.192,-.063,-.255,.928,-.272,-.36,-.415,-.05,-.196,.201,.96,.28,.8,.52,-.447,-.495,-.998,-.096,-.344,-1.749,-.055,-.183,-.982,-.561,.495,-.664,0,0,0],[1,-.042,-.738,-1.194,2.041,-1.314,2.134,-.177,.228,.266,2.566,-.615,1.518,.514,.192,-.061,-.255,.949,-.188,-.386,-.39,-.052,-.213,.207,.955,.28,.8,.52,-.446,-.496,-1.003,-.098,-.334,-1.76,-.082,-.101,-.991,-.561,.495,-.664,0,0,0]]),mc_death2:f_([[0,-.012,-.047,-.018,.52,.137,-.015,-.006,.721,-.148,.457,.302,-.141,.089,-.265,.476,-.477,.384,.791,-.109,-.313,.441,-.896,.427,.119,.28,.8,.52,-.266,.006,-.242,.242,.042,-.171,.963,.052,-.264,-.62,-.442,-.648,0,0,0],[.033,-.009,-.058,-.006,.499,.108,-.006,.008,.703,-.141,.454,.289,-.126,.119,-.299,.448,-.489,.383,.784,-.167,-.364,.379,-.921,.389,.01,.28,.8,.52,-.27,-.009,-.242,.257,.039,-.154,.915,-.034,-.402,-.62,-.274,-.735,0,0,0],[.067,-.006,-.071,.008,.455,.075,.008,.019,.683,-.13,.434,.328,-.097,.152,-.346,.402,-.497,.347,.795,-.205,-.42,.292,-.929,.369,-.031,.28,.8,.52,-.274,-.026,-.242,.256,.016,-.038,.818,-.103,-.566,-.62,-.274,-.735,0,0,0],[.1,-.001,-.091,.025,.403,.034,.018,.023,.663,-.113,.421,.343,-.061,.181,-.389,.347,-.492,.359,.793,-.207,-.467,.208,-.937,.346,.055,.28,.8,.52,-.28,-.046,-.246,.248,-.002,.141,.676,-.152,-.721,-.821,.178,-.543,0,0,0],[.133,.004,-.117,.042,.342,-.015,.022,.019,.648,-.092,.415,.329,-.026,.195,-.423,.295,-.503,.372,.78,-.185,-.491,.169,-.951,.293,.099,.28,.8,.52,-.286,-.067,-.244,.241,-.019,.492,.537,-.17,-.826,-.818,.159,-.553,0,0,0],[.167,.009,-.147,.06,.272,-.07,.017,.006,.634,-.067,.416,.308,.004,.204,-.448,.248,-.535,.363,.763,-.16,-.499,.173,-.96,.258,.105,.28,.8,.52,-.292,-.09,-.236,.235,-.037,1.201,.45,-.146,-.881,-.818,.159,-.553,0,0,0],[.2,.015,-.184,.079,.211,-.123,.003,-.005,.615,-.039,.428,.327,.002,.206,-.463,.218,-.571,.368,.734,-.157,-.492,.193,-.951,.287,.117,.28,.8,.52,-.295,-.113,-.361,.225,-.039,1.796,.428,-.112,-.897,-.818,.159,-.553,0,0,0],[.233,.021,-.224,.099,.161,-.174,-.014,-.013,.588,-.018,.443,.366,-.022,.204,-.474,.194,-.606,.384,.696,-.169,-.48,.214,-.931,.342,.127,.28,.8,.52,-.289,-.138,-.361,.216,-.031,1.935,.419,-.083,-.904,-.818,.159,-.553,0,0,0],[.267,.027,-.317,.132,.183,-.198,-.033,-.021,.481,.026,.404,.43,-.128,.203,-.475,.193,-.718,.379,.583,-.187,-.494,.158,-.935,.343,.089,.28,.8,.52,-.28,-.178,-2.559,.2,-.051,1.854,.474,-.053,-.879,-.818,.159,-.553,0,0,0],[.3,.029,-.495,.192,.292,-.174,-.044,-.033,.324,.171,.231,.217,-.042,.228,-.464,.194,-.785,.169,.596,-.132,-.524,.111,-.977,.211,.045,.28,.8,.52,-.283,-.234,-3.274,.181,-.084,1.932,.502,-.013,-.865,-.818,.159,-.553,0,0,0],[.333,.017,-.471,.203,.407,-.118,-.024,-.05,.328,.161,.392,-.119,.207,.199,-.459,.231,-.6,.02,.8,-.089,-.509,.194,-.931,.207,.299,.28,.8,.52,-.339,-.302,2.667,.177,-.128,1.78,.497,-.091,-.863,-.818,.159,-.553,0,0,0],[.367,.011,-.484,.212,.489,-.103,-.025,-.027,.373,.137,.522,-.128,.175,.203,-.433,.275,-.609,.053,.791,-.086,-.495,.227,-.854,.257,.453,.28,.8,.52,-.333,-.323,2.666,.181,-.142,1.774,.368,-.235,-.899,-.818,.159,-.553,0,0,0],[.4,.009,-.47,.216,.476,-.105,-.059,-.039,.388,.121,.498,.14,.042,.229,-.442,.237,-.607,.086,.79,-.102,-.486,.241,-.805,.307,.508,.28,.8,.52,-.328,-.329,2.667,.184,-.146,1.775,.446,-.115,-.888,-.818,.159,-.553,0,0,0],[.433,.009,-.46,.221,.435,-.101,-.085,-.061,.396,.103,.44,.404,-.06,.234,-.461,.191,-.542,.047,.839,-.135,-.479,.238,-.786,.356,.506,.28,.8,.52,-.331,-.336,2.678,.183,-.152,1.777,.431,-.052,-.901,-.818,.159,-.553,0,0,0],[.467,.012,-.456,.226,.407,-.061,-.087,-.061,.366,.072,.384,.453,-.125,.215,-.48,.167,-.47,.071,.88,-.176,-.479,.209,-.787,.387,.481,.28,.8,.52,-.339,-.345,2.687,.18,-.16,1.787,.369,-.064,-.927,-.818,.159,-.553,0,0,0],[.5,.018,-.456,.233,.407,-.018,-.086,-.074,.354,.042,.319,.332,-.195,.197,-.489,.163,-.441,.131,.888,-.211,-.486,.153,-.794,.39,.465,.28,.8,.52,-.343,-.354,2.691,.174,-.167,1.802,.419,-.043,-.907,-.818,.159,-.553,0,0,0],[.533,.024,-.457,.24,.399,.034,-.079,-.074,.346,.014,.245,.251,-.27,.178,-.489,.182,-.429,.158,.889,-.218,-.505,.042,-.837,.323,.442,.28,.8,.52,-.351,-.364,2.702,.167,-.173,1.818,.475,-.052,-.878,-.818,.159,-.553,0,0,0],[.567,.03,-.461,.247,.368,.095,-.054,-.098,.339,-.014,.186,.226,-.288,.164,-.486,.203,-.397,.22,.891,-.215,-.505,.06,-.828,.334,.45,.28,.8,.52,-.361,-.376,2.732,.161,-.179,1.834,.502,-.074,-.862,-.818,.159,-.553,0,0,0],[.6,.038,-.468,.256,.317,.158,-.032,-.127,.333,-.032,.13,.263,-.248,.162,-.479,.219,-.351,.257,.9,-.227,-.467,.187,-.81,.462,.362,.28,.8,.52,-.368,-.386,2.783,.154,-.187,1.851,.594,-.046,-.803,-.818,.159,-.553,0,0,0],[.633,.051,-.514,.281,.193,.368,.004,-.08,.308,-.062,.06,.259,-.248,.223,-.465,.195,-.109,.385,.916,-.234,-.396,.304,-.777,.585,.232,.28,.8,.52,-.319,-.423,2.669,.204,-.241,1.833,.447,-.052,-.893,-.818,.159,-.553,0,0,0],[.667,.063,-.56,.306,.039,.58,.079,-.035,.282,-.09,-.042,.254,-.229,.28,-.446,.163,.113,.531,.84,-.227,-.312,.394,-.748,.657,.092,.28,.8,.52,-.29,-.443,2.654,.23,-.289,1.946,.288,-.079,-.955,-.818,.159,-.553,0,0,0],[.7,.076,-.606,.331,-.169,.78,.214,.01,.256,-.118,-.192,.244,-.179,.332,-.422,.126,.279,.68,.678,-.207,-.222,.461,-.732,.68,-.041,.28,.8,.52,-.282,-.449,2.761,.23,-.33,2.187,.125,-.124,-.984,-.818,.159,-.553,0,0,0],[.733,.089,-.652,.356,-.465,.946,.445,.055,.228,-.144,-.422,.216,-.082,.376,-.395,.083,.361,.812,.458,-.199,-.109,.503,-.734,.637,-.236,.28,.8,.52,-.288,-.44,2.964,.211,-.359,2.475,-.029,-.184,-.982,-.392,-.814,-.43,0,0,0],[.767,.101,-.698,.382,-.871,1.045,.792,.098,.199,-.169,-.755,.151,.07,.413,-.364,.035,.35,.911,.217,-.238,.055,.494,-.729,.436,-.528,.28,.8,.52,-.301,-.421,-3.094,.187,-.365,2.736,-.166,-.256,-.952,-.316,-.946,-.069,0,0,0],[.8,.11,-.735,.417,-1.472,1.085,1.458,.029,.126,-.226,-1.557,.4,.388,.424,-.297,-.191,.326,.939,-.109,-.24,.108,.484,-.774,.333,-.539,.28,.8,.52,-.28,-.381,-3.207,.279,-.346,2.509,-.385,-.122,-.915,-.461,-.886,-.048,0,0,0],[.833,.112,-.736,.435,-1.725,1.09,1.728,.007,.084,-.257,-1.834,.485,.511,.43,-.256,-.232,.263,.942,-.208,-.3,.173,.43,-.698,.331,-.635,.28,.8,.52,-.303,-.345,-3.23,.311,-.3,2.442,-.365,-.007,-.931,-.568,-.82,-.074,0,0,0],[.867,.11,-.737,.446,-1.837,1.138,1.834,.01,.053,-.275,-1.875,.533,.5,.46,-.236,-.192,.27,.943,-.192,-.372,.174,.368,-.648,.16,-.745,.28,.8,.52,-.36,-.311,-3.159,.311,-.252,2.452,-.22,.122,-.968,-.459,-.887,-.048,0,0,0],[.9,.106,-.736,.442,-1.845,1.22,1.835,.048,.059,-.263,-1.892,.671,.544,.489,-.229,-.113,.276,.946,-.169,-.446,.174,.275,-.516,-.037,-.856,.28,.8,.52,-.424,-.286,-2.935,.308,-.294,2.378,-.055,.18,-.982,-.278,-.947,.162,0,0,0],[.933,.105,-.736,.432,-1.866,1.288,1.842,.083,.061,-.241,-2.029,.714,.672,.503,-.225,-.021,.275,.948,-.162,-.473,.195,.207,-.449,-.127,-.885,.28,.8,.52,-.454,-.283,-2.924,.297,-.361,2.37,-.055,.18,-.982,-.309,-.933,.182,0,0,0],[.967,.103,-.736,.427,-1.863,1.31,1.831,.082,.062,-.22,-2.086,.718,.739,.501,-.23,-.006,.267,.949,-.169,-.475,.197,.196,-.437,-.083,-.896,.28,.8,.52,-.441,-.3,-2.845,.305,-.367,2.358,-.055,.18,-.982,-.36,-.931,.066,0,0,0],[1,.104,-.736,.429,-1.843,1.296,1.814,.093,.074,-.218,-2.105,.73,.767,.498,-.236,-.011,.255,.951,-.174,-.482,.19,.19,-.42,-.13,-.898,.28,.8,.52,-.407,-.318,-3.032,.316,-.364,2.367,-.055,.18,-.982,-.317,-.937,.143,0,0,0]]),mc_roar:f_([[.1,-.002,-.142,-.006,.915,.115,.041,-.131,.172,-.065,.373,.039,.007,.153,-.171,.502,-.768,.635,-.083,-.193,-.064,.449,-.84,.448,-.305,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.623,-.569,-.537,-.421,-.812,-.406,0,0,0],[.138,-.012,-.15,-.016,.908,.117,.042,-.164,.2,-.067,.371,.026,.038,.013,0,.551,-.687,.577,-.442,-.087,.059,.445,-.814,.532,-.234,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.827,-.553,-.106,-.619,-.783,-.069,0,0,0],[.175,-.021,-.165,-.024,.925,.17,.036,-.155,.176,-.063,.312,.019,-.002,-.022,.17,.482,-.643,.366,-.673,-.083,.194,.289,-.716,.547,-.434,.28,.8,.52,-.17,.24,-.15,.2,-.22,.549,.924,-.351,.151,-.755,-.624,.204,0,0,0],[.213,-.023,-.178,-.024,1.001,.193,.033,-.161,.159,-.05,.385,.22,.029,-.006,.273,.408,-.633,.168,-.756,-.115,.23,.192,-.622,.479,-.62,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.981,-.156,.117,-.818,-.55,.167,0,0,0],[.25,-.014,-.186,-.019,1.068,.152,.037,-.144,.142,-.042,.526,.4,.06,.08,.231,.393,-.651,.241,-.72,-.131,.202,.185,-.519,.493,-.698,.28,.8,.52,-.17,.24,-.15,.2,-.22,.551,.961,-.276,-.034,-.813,-.58,.061,0,0,0],[.288,.027,-.156,-.005,1.078,-.032,.031,-.128,.16,-.015,.64,.585,-.028,.26,-.04,.485,-.749,.586,-.307,-.216,.008,.379,-.562,.6,-.57,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.646,-.557,-.522,-.435,-.844,-.314,0,0,0],[.325,.074,-.106,.003,1.066,-.154,.013,-.045,.048,.017,.83,-.052,-.097,.332,-.392,.2,-.285,.719,.634,-.385,-.307,.248,-.636,.299,-.711,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.109,-.256,-.96,.255,-.723,-.642,0,0,0],[.363,.097,-.091,.004,1.076,-.146,.015,-.008,-.054,.018,.898,-.672,-.024,.272,-.475,-.066,.406,.302,.862,-.382,-.398,-.007,-.314,.283,-.906,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.084,.064,-.994,.664,-.615,-.426,0,0,0],[.4,.104,-.09,.006,1.072,-.12,.009,.014,-.121,.026,.859,-.737,.016,.171,-.459,-.254,.801,.213,.559,-.362,-.416,-.007,-.308,.278,-.91,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.228,.278,-.933,.716,-.601,-.355,0,0,0],[.43,.108,-.091,.007,1.064,-.093,.004,.03,-.173,.038,.916,-.658,.046,.18,-.458,-.249,.859,.351,.374,-.353,-.424,.002,-.321,.29,-.902,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.356,.202,-.913,.743,-.597,-.301,0,0,0],[.46,.109,-.092,.008,1.062,-.077,.001,.041,-.212,.049,.926,-.683,.051,.223,-.452,-.225,.832,.469,.295,-.353,-.419,.064,-.37,.252,-.894,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.412,.11,-.905,.729,-.624,-.282,0,0,0],[.49,.107,-.093,.008,1.069,-.078,.002,.044,-.219,.053,.957,-.659,.06,.244,-.451,-.203,.813,.527,.247,-.366,-.401,.098,-.383,.228,-.895,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.406,.069,-.911,.693,-.664,-.28,0,0,0],[.52,.104,-.094,.008,1.075,-.079,.002,.042,-.227,.054,.99,-.638,.059,.259,-.453,-.181,.795,.562,.228,-.379,-.386,.107,-.367,.215,-.905,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.403,.031,-.915,.673,-.693,-.258,0,0,0],[.55,.103,-.095,.007,1.081,-.081,.001,.039,-.231,.052,1.017,-.626,.059,.262,-.455,-.169,.788,.576,.218,-.387,-.378,.108,-.358,.218,-.908,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.404,.01,-.915,.662,-.709,-.244,0,0,0],[.58,.101,-.095,.006,1.087,-.082,.001,.035,-.23,.048,1.039,-.621,.063,.256,-.458,-.169,.793,.568,.22,-.389,-.378,.102,-.357,.238,-.903,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.411,.009,-.911,.662,-.711,-.236,0,0,0],[.61,.1,-.095,.005,1.091,-.083,.001,.032,-.231,.043,1.049,-.619,.064,.25,-.461,-.171,.796,.565,.217,-.391,-.377,.096,-.354,.257,-.899,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.42,.009,-.908,.663,-.713,-.229,0,0,0],[.64,.098,-.095,.005,1.096,-.084,0,.034,-.236,.038,1.051,-.618,.06,.247,-.462,-.174,.798,.564,.211,-.394,-.377,.087,-.347,.275,-.897,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.429,.009,-.903,.665,-.713,-.222,0,0,0],[.67,.097,-.094,.004,1.101,-.085,0,.036,-.24,.034,1.053,-.617,.054,.243,-.462,-.177,.8,.564,.205,-.396,-.376,.078,-.341,.291,-.894,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.438,.01,-.899,.666,-.714,-.216,0,0,0],[.7,.096,-.093,.006,1.104,-.084,-.001,.04,-.245,.037,1.065,-.614,.055,.242,-.464,-.176,.796,.566,.215,-.397,-.377,.067,-.332,.307,-.892,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.438,.007,-.899,.67,-.712,-.208,0,0,0],[.73,.095,-.092,.007,1.106,-.083,-.002,.042,-.249,.037,1.066,-.604,.056,.24,-.465,-.176,.793,.564,.232,-.398,-.379,.054,-.325,.325,-.888,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.441,.008,-.898,.674,-.709,-.207,0,0,0],[.76,.095,-.091,.007,1.106,-.082,-.002,.044,-.253,.035,1.055,-.585,.055,.236,-.465,-.179,.79,.558,.256,-.398,-.38,.039,-.317,.345,-.883,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.444,.012,-.896,.677,-.704,-.215,0,0,0],[.79,.095,-.09,.008,1.106,-.081,-.003,.047,-.257,.035,1.045,-.568,.055,.233,-.465,-.182,.785,.552,.28,-.398,-.382,.023,-.311,.364,-.878,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.448,.015,-.894,.681,-.698,-.223,0,0,0],[.82,.095,-.088,.008,1.107,-.077,-.002,.048,-.262,.032,1.015,-.539,.054,.233,-.466,-.182,.768,.558,.316,-.396,-.384,.008,-.299,.369,-.88,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.459,.007,-.888,.685,-.69,-.236,0,0,0],[.85,.095,-.087,.008,1.108,-.072,-.001,.049,-.269,.029,.969,-.502,.054,.236,-.466,-.177,.735,.574,.361,-.394,-.386,-.006,-.283,.36,-.889,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.476,-.011,-.88,.689,-.679,-.255,0,0,0]],0,void 0),mc_walkF:f_([[0,0,-.096,0,-.096,.012,.02,.421,.366,-.038,.016,.04,-.047,.234,-.248,.267,-.308,.937,.167,.001,-.039,.518,-.846,.423,.324,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.283,-.467,-.838,-.773,-.614,-.157,0,0,0],[.061,0,-.084,0,-.084,-.013,.015,.372,.397,-.051,.005,.047,-.057,.222,-.249,.286,-.292,.945,.146,.015,-.043,.525,-.851,.401,.339,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.29,-.493,-.82,-.757,-.639,-.136,0,0,0],[.121,0,-.061,0,-.047,-.024,.018,.312,.412,-.063,-.006,.062,-.063,.206,-.254,.313,-.284,.949,.134,.013,-.055,.534,-.879,.36,.313,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.321,-.508,-.799,-.719,-.677,-.158,0,0,0],[.182,0,-.039,0,-.002,-.02,.026,.254,.401,-.069,-.021,.067,-.059,.189,-.255,.341,-.276,.954,.118,-.011,-.078,.539,-.92,.298,.254,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.363,-.519,-.774,-.665,-.711,-.228,0,0,0],[.242,0,-.031,0,.036,-.015,.038,.225,.381,-.069,-.021,.057,-.053,.186,-.246,.349,-.295,.947,.129,-.044,-.112,.536,-.945,.268,.188,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.385,-.525,-.759,-.627,-.707,-.326,0,0,0],[.303,0,-.037,0,.083,-.008,.041,.195,.361,-.065,-.023,.05,-.052,.188,-.235,.358,-.323,.938,.127,-.073,-.141,.528,-.956,.261,.133,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.412,-.525,-.744,-.606,-.684,-.406,0,0,0],[.364,0,-.053,0,.133,-.001,.036,.171,.351,-.052,-.023,.05,-.055,.193,-.225,.363,-.352,.93,.103,-.094,-.156,.521,-.957,.272,.099,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.442,-.515,-.734,-.603,-.658,-.451,0,0,0],[.424,0,-.068,0,.159,-.001,.031,.168,.35,-.045,-.015,.053,-.056,.205,-.221,.356,-.365,.926,.094,-.097,-.156,.52,-.951,.29,.107,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.451,-.49,-.746,-.62,-.639,-.455,0,0,0],[.485,0,-.081,0,.167,-.009,.03,.179,.355,-.045,-.003,.057,-.052,.224,-.222,.337,-.369,.923,.109,-.09,-.149,.52,-.941,.309,.139,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.443,-.456,-.772,-.645,-.625,-.439,0,0,0],[.545,0,-.076,0,.161,-.022,.015,.206,.376,-.053,.005,.055,-.065,.234,-.233,.311,-.344,.925,.16,-.092,-.133,.511,-.93,.331,.158,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.405,-.431,-.806,-.671,-.604,-.429,0,0,0],[.606,0,-.063,0,.14,-.02,.008,.25,.39,-.06,.012,.057,-.077,.233,-.253,.29,-.324,.925,.198,-.09,-.11,.504,-.92,.352,.172,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.418,-.835,-.694,-.598,-.402,0,0,0],[.667,0,-.044,0,.106,-.003,.005,.3,.394,-.054,.015,.065,-.079,.231,-.274,.27,-.316,.917,.243,-.081,-.087,.501,-.908,.374,.19,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.315,-.4,-.861,-.715,-.599,-.36,0,0,0],[.727,0,-.033,0,.066,.016,.005,.337,.389,-.039,.014,.062,-.071,.234,-.282,.254,-.322,.906,.275,-.075,-.072,.501,-.901,.385,.199,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.285,-.389,-.876,-.726,-.602,-.333,0,0,0],[.788,0,-.037,0,.024,.023,.013,.371,.384,-.042,.019,.051,-.061,.238,-.283,.247,-.323,.905,.278,-.066,-.063,.506,-.894,.396,.211,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.266,-.393,-.88,-.738,-.601,-.306,0,0,0],[.848,0,-.05,0,-.017,.02,.025,.402,.378,-.057,.028,.035,-.053,.239,-.281,.245,-.318,.91,.265,-.052,-.055,.514,-.882,.41,.232,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.254,-.406,-.878,-.755,-.597,-.27,0,0,0],[.909,0,-.075,0,-.055,.017,.036,.424,.363,-.06,.029,.031,-.047,.238,-.268,.253,-.32,.921,.223,-.032,-.048,.519,-.867,.42,.267,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.265,-.431,-.862,-.767,-.6,-.226,0,0,0],[.97,0,-.094,0,-.084,.017,.028,.429,.355,-.042,.023,.038,-.044,.237,-.253,.262,-.319,.93,.183,-.01,-.043,.518,-.852,.427,.304,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.282,-.452,-.846,-.774,-.607,-.182,0,0,0],[1,0,-.096,0,-.096,.012,.02,.421,.366,-.038,.016,.04,-.047,.234,-.248,.267,-.308,.937,.167,.001,-.039,.518,-.846,.423,.324,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.283,-.467,-.838,-.773,-.614,-.157,0,0,0]]),mc_walkB:f_([[0,0,-.08,0,.207,.025,.064,.093,.327,-.079,-.009,.042,-.041,.179,-.257,.336,-.303,.944,.13,-.053,-.075,.538,-.946,.289,.147,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.511,-.781,-.626,-.73,-.274,0,0,0],[.053,0,-.072,0,.173,.008,.074,.118,.335,-.095,-.011,.047,-.055,.18,-.254,.344,-.293,.947,.13,-.041,-.082,.541,-.946,.274,.173,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.367,-.522,-.77,-.624,-.734,-.271,0,0,0],[.105,0,-.056,0,.085,-.005,.084,.177,.34,-.11,-.007,.044,-.046,.187,-.253,.345,-.291,.947,.133,-.017,-.09,.54,-.927,.297,.227,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.368,-.522,-.769,-.647,-.718,-.255,0,0,0],[.158,0,-.048,0,.06,-.013,.067,.193,.363,-.103,-.011,.045,-.053,.189,-.254,.345,-.285,.95,.129,-.008,-.084,.538,-.917,.308,.253,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.366,-.521,-.771,-.662,-.713,-.232,0,0,0],[.211,0,-.043,0,.035,-.018,.047,.224,.381,-.09,-.025,.065,-.055,.188,-.255,.343,-.28,.952,.125,-.011,-.079,.537,-.918,.308,.251,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.365,-.52,-.772,-.663,-.713,-.228,0,0,0],[.263,0,-.039,0,-.002,-.02,.026,.254,.401,-.069,-.021,.067,-.059,.189,-.255,.341,-.276,.954,.118,-.011,-.078,.539,-.92,.298,.254,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.364,-.519,-.774,-.665,-.711,-.228,0,0,0],[.316,0,-.042,0,-.046,-.005,.021,.293,.393,-.055,-.01,.071,-.055,.193,-.26,.342,-.263,.959,.109,-.011,-.08,.538,-.921,.296,.255,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.517,-.777,-.663,-.712,-.232,0,0,0],[.368,0,-.05,0,-.086,.02,.02,.33,.377,-.039,-.01,.071,-.063,.194,-.264,.343,-.251,.963,.099,-.013,-.084,.538,-.926,.283,.249,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.355,-.514,-.781,-.653,-.718,-.24,0,0,0],[.421,0,-.061,0,-.134,.041,.02,.37,.374,-.036,-.008,.068,-.062,.195,-.267,.345,-.242,.966,.096,-.004,-.084,.542,-.923,.278,.265,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.354,-.515,-.781,-.655,-.72,-.229,0,0,0],[.474,0,-.07,0,-.174,.053,.023,.392,.377,-.046,.003,.058,-.041,.199,-.272,.346,-.231,.968,.098,.01,-.082,.545,-.91,.291,.295,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.35,-.513,-.784,-.673,-.711,-.203,0,0,0],[.526,0,-.072,0,-.159,.054,.027,.371,.384,-.051,.007,.022,-.048,.201,-.275,.348,-.223,.97,.098,.025,-.078,.546,-.896,.306,.322,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.349,-.515,-.783,-.686,-.706,-.176,0,0,0],[.579,0,-.066,0,-.099,.06,.031,.327,.397,-.048,.006,.014,-.043,.197,-.274,.348,-.221,.97,.097,.017,-.078,.544,-.902,.299,.31,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.35,-.516,-.782,-.678,-.71,-.189,0,0,0],[.632,0,-.052,0,-.049,.077,.031,.297,.401,-.041,-.001,.022,-.043,.194,-.268,.342,-.228,.969,.095,-.006,-.087,.542,-.922,.276,.272,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.353,-.514,-.782,-.663,-.711,-.235,0,0,0],[.684,0,-.039,0,-.009,.091,.033,.278,.389,-.036,-.007,.036,-.034,.189,-.261,.34,-.241,.966,.098,-.027,-.094,.538,-.937,.263,.228,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.358,-.517,-.778,-.644,-.714,-.276,0,0,0],[.737,0,-.044,0,.034,.089,.036,.237,.366,-.033,-.006,.037,-.022,.186,-.255,.34,-.258,.961,.102,-.039,-.087,.535,-.94,.274,.202,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.362,-.521,-.773,-.643,-.712,-.281,0,0,0],[.789,0,-.05,0,.077,.087,.038,.198,.344,-.031,-.005,.04,-.013,.183,-.249,.341,-.275,.956,.107,-.051,-.081,.532,-.943,.285,.174,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.368,-.524,-.769,-.642,-.711,-.288,0,0,0],[.842,0,-.056,0,.12,.086,.041,.159,.322,-.03,-.004,.043,-.003,.18,-.243,.341,-.292,.95,.112,-.063,-.075,.529,-.944,.295,.147,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.373,-.527,-.764,-.64,-.71,-.294,0,0,0],[.895,0,-.07,0,.167,.067,.05,.123,.316,-.045,-.006,.032,-.009,.177,-.243,.343,-.299,.947,.118,-.066,-.074,.531,-.945,.298,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.375,-.529,-.761,-.637,-.713,-.293,0,0,0],[.947,0,-.079,0,.202,.045,.055,.096,.319,-.062,-.007,.035,-.025,.178,-.249,.341,-.301,.945,.125,-.062,-.075,.533,-.946,.294,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.369,-.523,-.768,-.629,-.722,-.288,0,0,0],[1,0,-.08,0,.207,.025,.064,.093,.327,-.079,-.009,.042,-.041,.179,-.257,.336,-.303,.944,.13,-.053,-.075,.538,-.946,.289,.147,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.359,-.511,-.781,-.626,-.73,-.274,0,0,0]]),mc_walkR:f_([[0,0,-.184,0,1.097,.053,.079,.098,.365,-.164,.062,.2,-.225,.265,-.25,.268,-.418,.903,.097,-.086,-.12,.519,-.981,.135,.138,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.087,-.681,-.727,-.597,-.696,-.398,0,0,0],[.059,0,-.162,0,1.112,.068,.104,.091,.394,-.192,.063,.208,-.236,.272,-.257,.274,-.405,.908,.109,-.089,-.135,.519,-.988,.091,.124,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.084,-.677,-.731,-.573,-.703,-.422,0,0,0],[.118,0,-.137,0,1.151,.085,.112,.049,.409,-.205,.071,.209,-.239,.274,-.254,.283,-.41,.908,.088,-.09,-.151,.523,-.992,.064,.105,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.069,-.685,-.725,-.556,-.704,-.442,0,0,0],[.176,0,-.116,0,1.173,.086,.113,.024,.43,-.21,.078,.209,-.251,.274,-.243,.293,-.43,.901,.052,-.088,-.166,.519,-.996,.043,.083,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.048,-.701,-.712,-.541,-.703,-.462,0,0,0],[.235,0,-.111,0,1.196,.082,.112,-.007,.441,-.203,.082,.213,-.253,.272,-.229,.3,-.461,.887,.021,-.09,-.175,.516,-.997,.04,.063,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.024,-.718,-.696,-.531,-.701,-.476,0,0,0],[.294,0,-.121,0,1.232,.083,.108,-.047,.448,-.185,.078,.219,-.257,.274,-.21,.313,-.497,.867,-.022,-.095,-.168,.517,-.996,.066,.059,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.008,-.743,-.669,-.537,-.701,-.469,0,0,0],[.353,0,-.136,0,1.285,.089,.096,-.099,.451,-.153,.065,.228,-.263,.279,-.198,.322,-.525,.849,-.055,-.1,-.156,.52,-.992,.107,.065,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.03,-.759,-.651,-.556,-.695,-.456,0,0,0],[.412,0,-.15,0,1.329,.086,.072,-.148,.453,-.113,.05,.238,-.259,.286,-.202,.321,-.537,.841,-.066,-.102,-.145,.522,-.984,.159,.083,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.031,-.751,-.66,-.589,-.676,-.443,0,0,0],[.471,0,-.152,0,1.298,.064,.063,-.119,.467,-.106,.054,.237,-.25,.292,-.228,.295,-.529,.848,-.031,-.099,-.13,.527,-.971,.213,.11,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.011,-.709,-.705,-.638,-.646,-.419,0,0,0],[.529,0,-.15,0,1.28,.052,.03,-.093,.474,-.084,.05,.235,-.244,.289,-.236,.283,-.5,.866,-.018,-.095,-.109,.531,-.957,.257,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.022,-.69,-.724,-.685,-.618,-.386,0,0,0],[.588,0,-.144,0,1.268,.062,.009,-.057,.461,-.072,.058,.232,-.255,.285,-.24,.275,-.468,.884,.006,-.089,-.082,.538,-.948,.282,.146,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.038,-.684,-.728,-.711,-.615,-.341,0,0,0],[.647,0,-.132,0,1.244,.078,-.01,-.021,.416,-.049,.067,.238,-.235,.28,-.244,.268,-.439,.897,.046,-.079,-.074,.539,-.947,.278,.164,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.057,-.681,-.73,-.71,-.63,-.315,0,0,0],[.706,0,-.127,0,1.211,.091,-.011,.012,.361,-.053,.068,.223,-.219,.277,-.255,.25,-.428,.897,.113,-.069,-.072,.537,-.94,.294,.173,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.096,-.661,-.744,-.703,-.644,-.3,0,0,0],[.765,0,-.131,0,1.167,.096,-.002,.046,.324,-.066,.068,.209,-.206,.272,-.259,.239,-.421,.894,.15,-.06,-.071,.539,-.937,.3,.18,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.121,-.651,-.749,-.696,-.659,-.286,0,0,0],[.824,0,-.148,0,1.11,.089,.021,.082,.312,-.094,.069,.196,-.201,.266,-.255,.241,-.427,.893,.142,-.053,-.075,.543,-.94,.287,.187,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.119,-.659,-.743,-.687,-.671,-.28,0,0,0],[.882,0,-.175,0,1.077,.072,.035,.096,.317,-.105,.068,.194,-.2,.262,-.248,.252,-.432,.895,.107,-.063,-.083,.538,-.954,.241,.18,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.102,-.675,-.731,-.668,-.677,-.308,0,0,0],[.941,0,-.191,0,1.064,.046,.036,.095,.342,-.104,.044,.204,-.2,.257,-.242,.263,-.434,.897,.079,-.083,-.104,.521,-.972,.183,.146,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.088,-.688,-.72,-.622,-.689,-.372,0,0,0],[1,0,-.184,0,1.097,.053,.079,.098,.365,-.164,.062,.2,-.225,.265,-.25,.268,-.418,.903,.097,-.086,-.12,.519,-.981,.135,.138,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.087,-.681,-.727,-.597,-.696,-.398,0,0,0]]),mc_walkL:f_([[0,0,-.203,0,1.435,.019,.013,-.088,.444,-.101,.035,.301,-.366,.231,-.193,.321,-.422,.907,.019,-.113,-.079,.499,-.981,.161,.105,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.065,-.74,-.67,-.618,-.692,-.374,0,0,0],[.051,0,-.191,0,1.402,.039,.036,-.057,.433,-.123,.041,.308,-.372,.23,-.201,.324,-.433,.901,.023,-.114,-.094,.495,-.985,.144,.092,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.06,-.733,-.678,-.591,-.702,-.397,0,0,0],[.103,0,-.174,0,1.357,.059,.059,-.03,.424,-.142,.042,.31,-.374,.234,-.209,.32,-.448,.893,.036,-.112,-.11,.494,-.987,.134,.085,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.047,-.721,-.691,-.57,-.707,-.418,0,0,0],[.154,0,-.155,0,1.316,.065,.067,-.01,.412,-.156,.048,.294,-.381,.238,-.216,.311,-.457,.888,.05,-.11,-.119,.494,-.989,.126,.083,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.031,-.71,-.703,-.555,-.712,-.43,0,0,0],[.205,0,-.144,0,1.286,.079,.07,-.004,.394,-.153,.052,.283,-.387,.238,-.221,.303,-.456,.888,.068,-.111,-.109,.497,-.989,.123,.082,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.02,-.7,-.714,-.557,-.719,-.415,0,0,0],[.256,0,-.147,0,1.251,.068,.064,.01,.393,-.142,.055,.289,-.366,.239,-.223,.3,-.458,.887,.065,-.109,-.104,.5,-.987,.134,.09,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.015,-.698,-.716,-.57,-.715,-.406,0,0,0],[.308,0,-.157,0,1.214,.059,.058,.03,.383,-.13,.054,.288,-.335,.24,-.222,.299,-.458,.887,.057,-.109,-.099,.501,-.985,.147,.095,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.012,-.7,-.714,-.583,-.708,-.399,0,0,0],[.359,0,-.176,0,1.173,.051,.05,.048,.369,-.115,.043,.28,-.288,.243,-.22,.297,-.462,.886,.046,-.11,-.096,.502,-.982,.164,.098,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.007,-.707,-.708,-.597,-.698,-.396,0,0,0],[.41,0,-.195,0,1.123,.039,.037,.071,.36,-.099,.032,.266,-.239,.247,-.219,.29,-.457,.889,.045,-.106,-.097,.507,-.979,.174,.109,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.007,-.707,-.707,-.611,-.687,-.392,0,0,0],[.462,0,-.197,0,1.072,.043,.036,.097,.341,-.102,.034,.22,-.213,.254,-.232,.271,-.44,.896,.067,-.092,-.105,.515,-.975,.177,.134,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.049,-.69,-.722,-.618,-.685,-.385,0,0,0],[.513,0,-.186,0,1.077,.065,.025,.096,.329,-.095,.042,.203,-.216,.258,-.249,.253,-.431,.897,.098,-.077,-.105,.524,-.973,.169,.159,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.11,-.676,-.729,-.62,-.695,-.364,0,0,0],[.564,0,-.166,0,1.135,.105,.002,.063,.313,-.081,.084,.216,-.272,.258,-.259,.236,-.406,.906,.119,-.067,-.11,.526,-.967,.189,.171,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.15,-.656,-.739,-.622,-.696,-.359,0,0,0],[.615,0,-.154,0,1.181,.124,-.022,.046,.316,-.072,.098,.217,-.322,.253,-.26,.234,-.399,.908,.127,-.077,-.107,.522,-.958,.239,.156,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.151,-.651,-.744,-.641,-.672,-.37,0,0,0],[.667,0,-.151,0,1.213,.112,-.04,.033,.337,-.067,.093,.233,-.351,.248,-.255,.235,-.382,.916,.124,-.085,-.092,.521,-.959,.24,.153,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.147,-.654,-.742,-.659,-.662,-.358,0,0,0],[.718,0,-.152,0,1.269,.096,-.052,.002,.358,-.076,.075,.224,-.376,.245,-.246,.24,-.38,.917,.119,-.09,-.079,.514,-.959,.24,.148,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.123,-.658,-.743,-.663,-.663,-.347,0,0,0],[.769,0,-.156,0,1.319,.081,-.061,-.03,.38,-.067,.064,.23,-.39,.244,-.231,.248,-.378,.92,.107,-.094,-.072,.514,-.962,.232,.14,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.093,-.676,-.731,-.666,-.663,-.342,0,0,0],[.821,0,-.167,0,1.354,.059,-.056,-.041,.403,-.076,.049,.238,-.385,.243,-.217,.259,-.388,.917,.093,-.099,-.063,.512,-.964,.229,.136,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.062,-.697,-.714,-.671,-.661,-.335,0,0,0],[.872,0,-.186,0,1.39,.034,-.043,-.057,.43,-.084,.042,.25,-.386,.243,-.198,.271,-.397,.915,.067,-.102,-.053,.509,-.965,.223,.137,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,-.013,-.718,-.696,-.675,-.661,-.326,0,0,0],[.923,0,-.203,0,1.432,.006,-.024,-.086,.451,-.083,.049,.275,-.361,.24,-.189,.29,-.407,.912,.043,-.107,-.061,.505,-.971,.201,.131,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.03,-.731,-.681,-.664,-.665,-.343,0,0,0],[.974,0,-.206,0,1.441,.011,0,-.101,.449,-.091,.031,.293,-.362,.234,-.189,.314,-.418,.908,.024,-.111,-.072,.501,-.978,.173,.116,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.06,-.739,-.671,-.635,-.683,-.361,0,0,0],[1,0,-.203,0,1.435,.019,.013,-.088,.444,-.101,.035,.301,-.366,.231,-.193,.321,-.422,.907,.019,-.113,-.079,.499,-.981,.161,.105,.28,.8,.52,-.17,.24,-.15,.2,-.22,.55,.065,-.74,-.67,-.618,-.692,-.374,0,0,0]]),mc_run:f_([[0,0,-.044,0,-.141,.447,-.047,.494,.386,.037,-.013,-.085,-.072,.026,-.158,.528,-.381,.877,-.293,-.075,.081,.54,-.981,.194,.014,.28,.8,.52,-.11,0,0,.11,0,0,.534,-.762,-.365,-.591,-.807,.005,0,0,0],[.048,0,-.03,0,-.11,.466,-.046,.555,.354,.034,-.025,-.058,-.097,.007,-.177,.522,-.345,.895,-.284,-.117,.115,.491,-.96,.271,-.064,.28,.8,.52,-.11,0,0,.11,0,0,.565,-.733,-.377,-.644,-.765,0,0,0,0],[.095,0,-.028,0,-.073,.448,-.028,.574,.348,-.014,-.026,-.061,-.122,-.003,-.188,.519,-.315,.908,-.277,-.131,.114,.479,-.941,.324,-.096,.28,.8,.52,-.11,0,0,.11,0,0,.597,-.705,-.382,-.682,-.73,-.047,0,0,0],[.143,0,-.042,0,-.046,.392,-.01,.545,.375,-.066,-.026,-.082,-.158,-.012,-.184,.52,-.293,.91,-.295,-.128,.06,.533,-.927,.363,-.091,.28,.8,.52,-.11,0,0,.11,0,0,.613,-.702,-.364,-.684,-.714,-.153,0,0,0],[.19,0,-.056,0,-.018,.336,.011,.517,.405,-.117,-.027,-.102,-.193,-.022,-.181,.521,-.269,.912,-.311,-.129,.002,.536,-.912,.402,-.075,.28,.8,.52,-.11,0,0,.11,0,0,.627,-.698,-.346,-.682,-.686,-.255,0,0,0],[.238,0,-.08,0,-.006,.292,.016,.438,.451,-.111,-.014,-.117,-.199,-.031,-.165,.525,-.246,.907,-.341,-.126,-.088,.53,-.909,.416,-.038,.28,.8,.52,-.11,0,0,.11,0,0,.615,-.722,-.316,-.631,-.677,-.379,0,0,0],[.286,0,-.104,0,.011,.28,.014,.309,.497,-.064,.003,-.125,-.167,-.027,-.143,.532,-.236,.894,-.38,-.109,-.174,.512,-.932,.362,.006,.28,.8,.52,-.11,0,0,.11,0,0,.585,-.756,-.293,-.547,-.684,-.483,0,0,0],[.333,0,-.119,0,.048,.293,.014,.137,.527,-.018,.017,-.135,-.121,-.005,-.119,.539,-.25,.868,-.429,-.091,-.248,.484,-.964,.265,.013,.28,.8,.52,-.11,0,0,.11,0,0,.546,-.79,-.28,-.43,-.686,-.587,0,0,0],[.381,0,-.119,0,.112,.316,.028,-.033,.545,-.017,.029,-.145,-.088,.022,-.094,.543,-.284,.828,-.484,-.098,-.319,.439,-.979,.198,-.051,.28,.8,.52,-.11,0,0,.11,0,0,.507,-.819,-.268,-.264,-.653,-.709,0,0,0],[.429,0,-.105,0,.188,.346,.056,-.16,.571,-.059,.057,-.139,-.078,.046,-.067,.546,-.325,.778,-.537,-.129,-.389,.358,-.967,.189,-.169,.28,.8,.52,-.11,0,0,.11,0,0,.472,-.847,-.246,-.048,-.568,-.822,0,0,0],[.476,0,-.091,0,.198,.339,.087,-.367,.573,-.045,.097,-.085,.052,.134,-.056,.526,-.383,.82,-.427,-.116,-.443,.264,-.982,.157,-.102,.28,.8,.52,-.11,0,0,.11,0,0,.45,-.84,-.302,-.076,-.359,-.93,0,0,0],[.524,0,-.079,0,.182,.355,.102,-.504,.54,-.03,.12,-.027,.116,.204,-.059,.498,-.409,.858,-.31,-.123,-.461,.16,-.99,.119,-.071,.28,.8,.52,-.11,0,0,.11,0,0,.481,-.783,-.393,-.134,-.16,-.978,0,0,0],[.571,0,-.067,0,.155,.376,.082,-.573,.488,-.002,.128,.004,.146,.247,-.067,.476,-.415,.881,-.227,-.128,-.458,.091,-.995,.089,-.043,.28,.8,.52,-.11,0,0,.11,0,0,.518,-.708,-.479,-.2,-.033,-.979,0,0,0],[.619,0,-.062,0,.125,.377,.061,-.58,.463,.022,.133,.008,.165,.265,-.079,.462,-.413,.892,-.183,-.117,-.455,.1,-.998,.058,.023,.28,.8,.52,-.11,0,0,.11,0,0,.52,-.67,-.529,-.284,-.019,-.959,0,0,0],[.667,0,-.065,0,.094,.348,.054,-.532,.483,.034,.13,-.006,.171,.262,-.088,.454,-.412,.896,-.163,-.081,-.451,.192,-.992,.032,.126,.28,.8,.52,-.11,0,0,.11,0,0,.493,-.688,-.533,-.386,-.121,-.914,0,0,0],[.714,0,-.076,0,.059,.304,.063,-.424,.531,.021,.12,-.037,.156,.243,-.088,.459,-.419,.893,-.166,-.029,-.429,.318,-.973,.043,.228,.28,.8,.52,-.11,0,0,.11,0,0,.467,-.732,-.496,-.486,-.296,-.822,0,0,0],[.762,0,-.089,0,.019,.271,.081,-.258,.581,-.033,.119,-.08,.119,.211,-.084,.475,-.435,.881,-.187,.002,-.354,.423,-.954,.117,.275,.28,.8,.52,-.11,0,0,.11,0,0,.465,-.766,-.443,-.559,-.479,-.677,0,0,0],[.81,0,-.099,0,-.032,.265,.091,-.061,.59,-.1,.131,-.132,.084,.174,-.084,.494,-.451,.866,-.216,.009,-.246,.494,-.953,.194,.232,.28,.8,.52,-.11,0,0,.11,0,0,.48,-.782,-.398,-.588,-.637,-.498,0,0,0],[.857,0,-.1,0,-.087,.293,.076,.121,.549,-.125,.13,-.169,.059,.137,-.094,.512,-.458,.855,-.243,.012,-.139,.534,-.969,.184,.165,.28,.8,.52,-.11,0,0,.11,0,0,.496,-.785,-.371,-.574,-.757,-.311,0,0,0],[.905,0,-.088,0,-.132,.345,.033,.268,.487,-.086,.088,-.17,.023,.099,-.114,.53,-.447,.854,-.268,.008,-.051,.549,-.982,.13,.134,.28,.8,.52,-.11,0,0,.11,0,0,.504,-.786,-.359,-.548,-.823,-.149,0,0,0],[.952,0,-.066,0,-.152,.402,-.016,.393,.43,-.014,.027,-.136,-.029,.059,-.135,.532,-.419,.861,-.287,-.02,.02,.551,-.987,.129,.094,.28,.8,.52,-.11,0,0,.11,0,0,.514,-.78,-.357,-.549,-.835,-.042,0,0,0],[1,0,-.044,0,-.141,.447,-.047,.494,.386,.037,-.013,-.085,-.072,.026,-.158,.528,-.381,.877,-.293,-.075,.081,.54,-.981,.194,.014,.28,.8,.52,-.11,0,0,.11,0,0,.534,-.762,-.365,-.591,-.807,.005,0,0,0]])},__={k:.8,up:.7},v_=.2,y_=1.15,b_=2,x_=.04,X=new I,S_=new I,C_=new I,w_=1/240,T_={free:.2,charge:.1,attack:.07,block:.09,hit:.05,stagger:.12,down:.08,dodge:.07,kneel:.18,victory:.3,pickup:.1,winded:.12,finish:.1,bind:.09,feat:.12},E_=V.thigh+V.shin,D_=.09,O_=E_*.992,k_=new I(0,.005,.072),A_=new I(0,V.ankleUp,V.ankleBack),j_=A_.clone().sub(k_),M_=.012,N_=.985,P_=.25,F_=.4,I_=.6,L_=.3,R_=new I,z_=new I,B_=new I,V_=new I,H_=new I,U_=new I,W_=new I,G_=new I,K_=new I,q_=new I,J_=new B,Y_=new B,X_=new B,Z_=new H,Q_=new Oe,$_=[new I(0,.02,-.115),new I(0,0,0),new I(0,.012,.18)],ev=.004,tv=new I,nv=new I;function rv(e,t,n){let r=e.lengthSq();if(r<=n*n)return 0;let i=e.dot(t),a=i*i-r+n*n;return Math.max(0,a<0?i:i-Math.sqrt(a))}var Z=new I,iv=new I,Q=new I,av=new I,ov=new I,sv=new I,cv=new I,lv=new I,uv=new H,dv=new B,fv=new I,pv=new I,mv=new I,hv=new I,gv={on:typeof location>`u`||new URLSearchParams(location.search).get(`dusus`)!==`0`},_v=new I,vv=new I,yv=new I,bv=new I,xv=new I;function Sv(e,t,n){cv.copy(t).normalize().negate(),lv.copy(n).negate(),lv.addScaledVector(cv,-lv.dot(cv)),lv.lengthSq()<1e-8&&(lv.set(1,0,0),lv.addScaledVector(cv,-lv.dot(cv))),lv.normalize(),sv.crossVectors(cv,lv),e.setFromRotationMatrix(uv.makeBasis(sv,cv,lv))}function Cv(e,t,n){cv.copy(t).normalize(),sv.copy(n),sv.addScaledVector(cv,-sv.dot(cv)),sv.lengthSq()<1e-8&&(sv.set(1,0,0),sv.addScaledVector(cv,-sv.dot(cv))),sv.normalize(),lv.crossVectors(sv,cv),e.setFromRotationMatrix(uv.makeBasis(sv,cv,lv))}function wv(e,t,n){lv.copy(t).normalize().negate(),cv.copy(n),cv.addScaledVector(lv,-cv.dot(lv)),cv.lengthSq()<1e-8&&(cv.set(0,1,0),cv.addScaledVector(lv,-cv.dot(lv))),cv.normalize(),sv.crossVectors(cv,lv),e.setFromRotationMatrix(uv.makeBasis(sv,cv,lv))}function Tv(e,t,n){sv.copy(t).normalize(),cv.copy(n).negate(),cv.addScaledVector(sv,-cv.dot(sv)),cv.lengthSq()<1e-8&&(cv.set(0,1,0),cv.addScaledVector(sv,-cv.dot(sv))),cv.normalize(),lv.crossVectors(sv,cv),e.setFromRotationMatrix(uv.makeBasis(sv,cv,lv))}function Ev(e,t,n,r,i,a,o){av.copy(t).sub(e);let s=av.length()||1e-6,c=Math.min(Math.max(s,Math.abs(n-r)+.02),(n+r)*.999);av.multiplyScalar(1/s);let l=(n*n-r*r+c*c)/(2*c),u=Math.sqrt(Math.max(0,n*n-l*l));ov.copy(i).addScaledVector(av,-i.dot(av)),ov.lengthSq()<1e-8&&ov.set(0,0,-1).addScaledVector(av,av.z),ov.normalize(),a.copy(e).addScaledVector(av,l).addScaledVector(ov,u),o.copy(e).addScaledVector(av,c)}var Dv={chest:[.275,.25,-.1,.41],hips:[.27,.225,-.36,.12],head:[.165,V.neck+.14],shoulder:.17,thigh:.21},Ov=.035,kv=.03,Av=[0,.04,.08,.12,.16,.2],jv=e=>(e?.at??0)>.2?(e?.lo??0)+.06:.1,Mv=.42,Nv=.55,Pv=.3,Fv={on:typeof location>`u`||new URLSearchParams(location.search).get(`kalkansiz`)!==`0`,k:.6,most:.16,back:6,lean:.36},Iv=.1,Lv=.9,Rv=.12,zv=.12,Bv={on:typeof location>`u`||new URLSearchParams(location.search).get(`mcblok`)!==`0`,out:.45};function Vv(e,t,n){let r=Math.max(-1,Math.min(1,e.dot(t))),i=Math.acos(r)*n;i<1e-5||(Hv.crossVectors(e,t),Hv.lengthSq()<1e-10&&(Hv.crossVectors(e,Uv.set(0,1,0)),Hv.lengthSq()<1e-10&&Hv.crossVectors(e,Uv.set(1,0,0))),e.applyAxisAngle(Hv.normalize(),i).normalize())}var Hv=new I,Uv=new I;function Wv(e){return e===`l3`||e===`stab`||e===`riposte`?0:e===`l2`||e===`sweepR`||e===`rollcut`||e===`sg_kilic`||e===`sg_pala2`?1:-1}function Gv(e,t,n,r){if(n<=1e-4)return;let i=Math.atan2(e.x,-e.z),a=Math.atan2(t.x,-t.z)-i;a-=Math.round(a/(2*Math.PI))*2*Math.PI,r>0&&a<0&&a<-.35?a+=2*Math.PI:r<0&&a>0&&a>.35&&(a-=2*Math.PI),Math.abs(a)>1.6*Math.PI&&(a-=Math.sign(a)*2*Math.PI);let o=Math.asin(Math.max(-1,Math.min(1,e.y))),s=Math.asin(Math.max(-1,Math.min(1,t.y))),c=i+a*n,l=o+(s-o)*n,u=Math.cos(l);e.set(Math.sin(c)*u,Math.sin(l),-Math.cos(c)*u).normalize()}function Kv(e,t,n,r,i,a){return qv.copy(t).sub(e).normalize(),Jv.set(0,1,0).applyQuaternion(n),Yv.crossVectors(qv,Jv),Yv.lengthSq()<1e-8&&Yv.set(0,0,1).applyQuaternion(n),Yv.normalize(),Jv.crossVectors(Yv,qv),a?i.set(r.dot(qv),r.dot(Jv),r.dot(Yv)):i.set(0,0,0).addScaledVector(qv,r.x).addScaledVector(Jv,r.y).addScaledVector(Yv,r.z).normalize()}var qv=new I,Jv=new I,Yv=new I,$={on:typeof location>`u`||new URLSearchParams(location.search).get(`kilicic`)!==`0`,pad:.015,most:1.75,wrist:.4,wristCost:1.6,letGo:10,wristGo:3,armR:.4,hitIn:.04,missIn:.004,rivMost:.8,onGuard:.05,faceFrom:-.1,faceTo:.6,faceRate:10,holdX:1.1,holdMost:.9,backSpan:.3,backRate:4,sweepU0:.85,sweepAt1:.7,coneR:.3,coneRate:14,coneU:.6,pivotR:.24,pivotPad:.03,pivotMost:1.2,pivotRate:8},Xv=[[0,`ell`,[0,-.025,-.005,.13,.165,.145]],[1,`cyl`,[-.05,.34,0,-.015,.23,.225]],[1,`cyl`,[.34,.5,0,-.01,.22,.13]],[2,`cyl`,[-.2,.12,0,-.02,.2,.19]]],Zv=new I,Qv=new I,$v=new I,ey=new I,ty=new I,ny=new B;new B;var ry=new H,iy={upper:.07,fore:.05,thigh:.085,shin:.065},ay=new I,oy=new I,sy=new I,cy={dy:.025,n:24},ly=Array.from({length:cy.n},(e,t)=>Math.cos(t*2*Math.PI/cy.n)),uy=Array.from({length:cy.n},(e,t)=>Math.sin(t*2*Math.PI/cy.n)),dy=new WeakMap;function fy(e,t){let n=0;e.traverse(e=>{e.isMesh&&e.visible&&(n+=(e.geometry?.attributes.position?.count??0)+1)});let r=dy.get(e);if(r&&r.sig===n)return r;t.updateWorldMatrix(!0,!1);let i=new H().copy(t.matrixWorld).invert(),a=new I,o=[],s=1e9,c=-1e9;e.traverse(t=>{let n=t;if(!n.isMesh||!n.geometry?.attributes.position)return;for(let t=n;t&&t!==e.parent;t=t.parent)if(!t.visible)return;n.updateWorldMatrix(!0,!1);let r=new H().copy(i).multiply(n.matrixWorld),l=n.geometry.attributes.position;for(let e=0;e<l.count;e++)a.fromBufferAttribute(l,e).applyMatrix4(r),o.push(a.x,a.y,a.z),s=Math.min(s,a.y),c=Math.max(c,a.y)});let l=Math.max(0,Math.ceil((c-s)/cy.dy)),u=Array(l).fill(null);for(let e=0;e<o.length;e+=3){let t=Math.min(l-1,Math.floor((o[e+1]-s)/cy.dy)),n=u[t]??=new Float32Array(cy.n).fill(-1e9);for(let t=0;t<cy.n;t++)n[t]=Math.max(n[t],ly[t]*o[e]+uy[t]*o[e+2])}return r={y0:s,c:u,sig:n},dy.set(e,r),r}function py(e){let t=[];e.helmet?.visible&&e.helmet.parent===e.head&&t.push([e.head,fy(e.helmet,e.head)]);for(let n of e.pauldron??[])n.visible&&t.push([n,fy(n,n)]);return t}function my(e,t,n,r){let i=e.c.length,a=r=>{let a=r>=0&&r<i?e.c[r]:null;if(!a)return-1;let o=-1e9;for(let e=0;e<cy.n;e++)o=Math.max(o,ly[e]*t.x+uy[e]*t.z-a[e]);return n-o},o=(t.y-e.y0)/cy.dy,s=Math.floor(o);if(o<-n/cy.dy||o>i+n/cy.dy)return 0;let c=Math.max(0,Math.min(i-1,s)),l=a(c);if(l<=0)return 0;let u=c;for(;u+1<i&&a(u+1)>0;)u++;let d=c;for(;d-1>=0&&a(d-1)>0;)d--;let f=e.y0+(u+1)*cy.dy+n-t.y,p=t.y-(e.y0+d*cy.dy)+n;if(f<=0||p<=0)return 0;let m=l,h=e.c[c],g=-1e9,_=0;for(let e=0;e<cy.n;e++){let n=ly[e]*t.x+uy[e]*t.z-h[e];n>g&&(g=n,_=e)}return r.set(ly[_],0,uy[_]),f<m&&(m=f,r.set(0,1,0)),p<m&&(m=p,r.set(0,-1,0)),m}var hy=0;function gy(e,t,n,r,i,a,o=!0){let s=0;hy=0;for(let[r,a,o]of Xv){let c=r===0?e.head:r===1?e.chest:e.hips;ry.copy(c.matrixWorld).invert(),ey.copy(t).applyMatrix4(ry);let l=0;if(a===`ell`){let e=o[3]+n,t=o[4]+n,r=o[5]+n,i=(ey.x-o[0])/e,a=(ey.y-o[1])/t,s=(ey.z-o[2])/r,c=Math.hypot(i,a,s);c<1&&(l=(1-c)*Math.min(e,t,r),c>.001?ay.set(i/e,a/t,s/r):ay.set(0,0,-1))}else{if(ey.y<o[0]-n||ey.y>o[1]+n)continue;let e=o[4]+n,t=o[5]+n,r=(ey.x-o[2])/e,i=(ey.z-o[3])/t,a=Math.hypot(r,i);a<1&&(l=(1-a)*Math.min(e,t),a>.001?ay.set(r/e,0,i/t):ay.set(0,0,-1))}l>s&&(s=l,i.copy(ay).transformDirection(c.matrixWorld))}for(let[e,r]of a){ry.copy(e.matrixWorld).invert(),ey.copy(t).applyMatrix4(ry);let a=my(r,ey,n,ay);a>s&&(s=a,hy=0,i.copy(ay).transformDirection(e.matrixWorld))}if(!o)return s;let c=(e,r,a,o)=>{e.getWorldPosition(oy),r.getWorldPosition(sy).sub(oy);let c=sy.lengthSq();if(c<1e-8)return;let l=Math.max(0,Math.min(1,ay.copy(t).sub(oy).dot(sy)/c));ay.copy(t).sub(oy.addScaledVector(sy,l));let u=a+n-ay.length();u>s&&ay.lengthSq()>1e-10&&(s=u,hy=o,i.copy(ay).normalize())};for(let t=0;t<2;t++)c(e.upper[t],e.fore[t],iy.upper,+(t===r)),t!==r&&c(e.fore[t],e.hand[t],iy.fore,0),c(e.thigh[t],e.shin[t],iy.thigh,0),c(e.shin[t],e.foot[t],iy.shin,0);return s}var _y={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkic`)!==`0`,pad:.006,n:24,moves:[.005,.01,.02,.03],turns:[.02,.04,.06,.08],most:.18,turnMost:.6,lever:.5,tau:.08,elbow:35*Math.PI/180},vy={share:.45,gap:.014,most:.35,turn:.9,step:.045,held:.08,near:.35,lead:.12,out:.25,breath:.012,rate:3.1},yy={lift:.3,fwd:.32,hiR:.2,hiDir:[-.93,.33,.12],shareHigh:.35,sideL:.16,sideR:.06,sideFwd:.12,sideFwdR:.36,bow:.15,lean:.35,leanR:.3,outL:.4,outR:.4,shareLo:.15,shareHi:.7,low:.8,lowR:.72,high:1.3,highR:.9,rise:.3,tau:.12,near:.8,step:.1,most:.5,shareLoR:.42,thOn:!0,thR:.33,thY:.08,thFwd:.3,thDir:[.3,-.9,-.05],stepHi:.04,spotLate:!0,give:!0,keep:.2,room:.03,spotOff:.025,spotOffBack:.08,kick:.08,kickDown:.04,kickHi:0,kickDownHi:.02,out:.45,spotOffHi:-.015,kickTh:.03},by=new B,xy=new I,Sy=new I,Cy=new I,wy=new I,Ty=new I,Ey=new I,Dy=new I,Oy=new I;function ky(e,t,n,r,i,a){let o=Ey.subVectors(t,e),s=Dy.subVectors(r,n),c=Oy.subVectors(e,n),l=o.lengthSq(),u=s.lengthSq(),d=s.dot(c),f=o.dot(c),p=o.dot(s),m=l*u-p*p,h=m>1e-10?Math.max(0,Math.min(1,(p*d-f*u)/m)):0,g=(p*h+d)/u;return g<0?(g=0,h=Math.max(0,Math.min(1,-f/l))):g>1&&(g=1,h=Math.max(0,Math.min(1,(p-f)/l))),i.copy(e).addScaledVector(o,h),a.copy(n).addScaledVector(s,g),i.distanceTo(a)}function Ay(e,t,n,r,i,a,o){if(o){rb(e,t,n,r,i,a);return}let s=e.sword,c=e.hold?.hi??1.3;s.updateWorldMatrix(!0,!1);let l=n.aim===`high`?vy.share+(yy.shareHigh-vy.share)*n.pk:vy.share;r>0&&(n.k=n.want>=n.k?n.want:Math.max(n.want,n.k-r/vy.out));let u=n.pk>.5&&(n.aim||n.last)!==`left`&&n.seg&&n.gap>=0&&n.gap<yy.keep;r>0&&!n.close&&!u&&n.fine.multiplyScalar(Math.exp(-r/(vy.out*.5))),r>0&&(n.t+=r);let d=t.now===`gsblkI`?vy.breath*(1-n.k):0;if(zy(e,t,n,r,i,a,c),s.updateWorldMatrix(!0,!1),(n.aim===`left`||n.aim===`right`)&&n.k>0&&n.pk>0){let e=xy.set(0,.14,0).applyMatrix4(s.matrixWorld).y,t=Sy.set(0,c,0).applyMatrix4(s.matrixWorld).y;t-e>.2&&(l+=(Math.max(n.aim===`right`?yy.shareLoR:yy.shareLo,Math.min(yy.shareHi,(n.y0-e)/(t-e)))-l)*n.pk)}n.spot.set(0,.14+(c-.14)*l,0).applyMatrix4(s.matrixWorld),n.on=!0,n.sh=l;let f=n.k*(1-n.pk);if(Ty.set(Math.sin(n.t*vy.rate)*d*.5,Math.cos(n.t*vy.rate)*d,0).add(Ey.set(0,f>0?Math.max(-vy.most,Math.min(vy.most,(n.y-n.spot.y)*f)):0,0)).add(n.fine),Ty.lengthSq()>1e-8&&t.shiftGrip(Ty),f>0){s.updateWorldMatrix(!0,!1);let e=xy.set(0,0,0).applyMatrix4(s.matrixWorld),r=Sy.set(0,.14+(c-.14)*l,0).applyMatrix4(s.matrixWorld),i=Cy.subVectors(r,e),a=i.length(),o=n.spot.y+(n.y-n.spot.y)*f+n.fine.y;if(a>.1&&Math.abs(o-r.y)>.01){let n=Math.hypot(i.x,i.z),r=Math.atan2(i.y,n),s=Math.max(r-vy.turn,Math.min(r+vy.turn,Math.asin(Math.max(-.95,Math.min(.95,(o-e.y)/a)))));n>.001&&(wy.set(i.x/n*Math.cos(s),Math.sin(s),i.z/n*Math.cos(s)),t.turnGrip(by.setFromUnitVectors(i.normalize(),wy)))}}}var jy=new I,My=new I,Ny=new I,Py=new I,Fy=new I,Iy=new I,Ly=new B,Ry=new B;function zy(e,t,n,r,i,a,o){let s=yy,c=n.aim,l=c===`left`?-1:+(c===`right`),u=c===`high`||l!==0||c===`thrust`&&s.thOn;e.head.updateWorldMatrix(!0,!1);let d=e.head.getWorldPosition(Ny);if(jy.set(i-d.x,0,a-d.z),jy.lengthSq()<1e-6)return;if(jy.normalize(),My.set(-jy.z,0,jy.x),u){if(c===`high`)Py.set(s.hiR,d.y+s.lift,s.fwd),Fy.set(s.hiDir[0],s.hiDir[1],s.hiDir[2]).normalize();else if(c===`thrust`)Py.set(s.thR,d.y+s.thY,s.thFwd),Fy.set(s.thDir[0],s.thDir[1],s.thDir[2]).normalize();else{Fy.set(l*(l>0?s.outR:s.outL),1,l>0?s.leanR:s.lean).normalize();let e=.14+(o-.14)*vy.share,t=n.k>0?n.y-e*Fy.y:(s.low+s.high)*.5;Py.set(l*(l>0?s.sideR:s.sideL),Math.max(l>0?s.lowR:s.low,Math.min(l>0?s.highR:s.high,t)),l>0?s.sideFwdR:s.sideFwd)}if(n.pk<=0)n.pP.copy(Py),n.pD.copy(Fy);else if(r>0){let e=1-Math.exp(-r/s.tau);n.pP.lerp(Py,e),n.pD.lerp(Fy,e).normalize()}}if(By.on){Jy(e,t,n,r,u,d);return}if(r>0&&(n.pk=u?t.now===`gsblk`?n.pk:Math.min(1,n.pk+r/s.rise):Math.max(0,n.pk-r/s.rise)),n.pk<=0)return;let f=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};c&&(n.last=c),t.gsOut=(c||n.last)!==`left`&&n.pk>0?yy.out:0;let p=(c||n.last)===`left`?1:Math.max(0,Math.min(1,t.w)),m=f(n.pk*1.6)*p,h=f(n.pk*1.6-.6)*p,g=e.hand[1].getWorldPosition(Iy);if(Py.set(d.x,0,d.z).addScaledVector(My,n.pP.x).addScaledVector(jy,n.pP.z+yy.bow*Math.sin(Math.PI*Math.min(1,n.pk))),Py.y=n.pP.y,c!==`left`&&t.now===`gsimp`){let e=Math.max(0,Math.min(1,t.recT/(G.give*(t.gsRocked?G.heavy:1))));Py.addScaledVector(jy,-(c===`high`?yy.kickHi:yy.kick)*e),Py.y-=(c===`high`?yy.kickDownHi:yy.kickDown)*e}t.shiftGrip(Py.sub(g).multiplyScalar(m)),e.sword.updateWorldMatrix(!0,!1);let _=Iy.set(0,1,0).transformDirection(e.sword.matrixWorld);Py.set(0,0,0).addScaledVector(My,n.pD.x).addScaledVector(jy,n.pD.z),Py.y=n.pD.y,Py.normalize(),Ly.setFromUnitVectors(_,Py),t.turnGrip(Ry.identity().slerp(Ly,h))}var By={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkyol`)!==`0`,in:.35,inR:.45,inHi:.35,lag:0,lagHi:-.4,lagTh:0,bow:.25,far:1.75,via:[-.95,.05,-.3],viaHi:[.4,1,-.3],lagHiOut:-.25,viaTh:[.6,.3,-.75],lagThOut:.4},Vy=new B,Hy=new B,Uy=new I,Wy=new I,Gy=new I,Ky=new I;function qy(e,t,n,r){return Vy.setFromUnitVectors(e,t),Hy.identity().slerp(Vy,n),r.copy(e).applyQuaternion(Hy)}function Jy(e,t,n,r,i,a){let o=yy,s=n.aim,c=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},l=e.hand[1].getWorldPosition(Iy);e.sword.updateWorldMatrix(!0,!1);let u=Gy.set(0,1,0).transformDirection(e.sword.matrixWorld);n.tr>=0||(n.tr=0,n.eo=0,Uy.subVectors(l,a),(n.r0??=new I).set(Uy.dot(My),l.y,Uy.dot(jy)),(n.d0??=new I).set(u.dot(My),u.y,u.dot(jy)).normalize()),r>0&&(n.tr+=r);let d=s||n.last,f=d===`right`?By.inR:d===`high`?By.inHi:By.in;r>0&&(n.pk=i?Math.min(1,n.pk+r/f):Math.max(0,n.pk-r/o.rise)),s&&(n.last=s),t.gsOut=o.out,i&&(n.eo=c(n.pk));let p=i?n.eo:Math.min(n.eo??0,c(Math.min(1,t.w))),m=n.r0,h=n.d0,g=s||n.last;if(Py.set(a.x,0,a.z).addScaledVector(My,m.x+(n.pP.x-m.x)*p).addScaledVector(jy,m.z+(n.pP.z-m.z)*p+(g===`thrust`?By.bow*Math.sin(Math.PI*p):0)),Py.y=m.y+(n.pP.y-m.y)*p,g!==`left`&&t.now===`gsimp`){let e=Math.max(0,Math.min(1,t.recT/(G.give*(t.gsRocked?G.heavy:1))));Py.addScaledVector(jy,-(g===`high`?o.kickHi:g===`thrust`?o.kickTh:o.kick)*e),Py.y-=(g===`high`?o.kickDownHi:o.kickDown)*e}t.shiftGrip(Py.sub(l));let _=Wy.copy(n.pD).normalize(),v=Uy,y=g===`high`?i?By.lagHi:By.lagHiOut:g===`thrust`?i?By.lagTh:By.lagThOut:By.lag,b=y>0?c((p-y)/(1-y)):y<0?Math.min(1,p/(1+y)):p,x=g===`high`;if(x||h.angleTo(_)>By.far){let e=x?By.viaHi:g===`thrust`?By.viaTh:By.via,t=Ky.set(e[0],e[1],e[2]).normalize();b<.5?qy(h,t,b*2,v):qy(t,_,b*2-1,v)}else qy(h,_,b,v);e.sword.updateWorldMatrix(!0,!1);let S=Gy.set(0,1,0).transformDirection(e.sword.matrixWorld);Py.set(0,0,0).addScaledVector(My,v.x).addScaledVector(jy,v.z),Py.y=v.y,Py.normalize(),t.turnGrip(Ly.setFromUnitVectors(S,Py))}var Yy={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkust`)!==`0`,lead:.2,at:[-.1,.1,.45],back:.3},Xy=new I,Zy=new I,Qy=new I,$y=new I;function eb(e,t,n,r,i,a,o){let s=t.recT,c=t.meetAt,l=Yy,u=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},d=s<=c?u((s-(c-l.lead))/l.lead):+(s-c<.02);a.k=d>=a.k||o<=0?o>0||d>=a.k?d:a.k:Math.max(d,a.k-o/l.back);let f=u(a.k);if(f<=0)return;let p=e.sword,m=e.hold?.hi??.87;p.updateWorldMatrix(!0,!1);let h=Qy.set(0,.14,0).applyMatrix4(p.matrixWorld),g=$y.set(0,m,0).applyMatrix4(p.matrixWorld).sub(h),_=g.lengthSq();if(_<1e-4)return;let v=Zy.copy(h).addScaledVector(g,Math.max(0,Math.min(1,Xy.subVectors(n,h).dot(g)/_)));e.root.updateWorldMatrix(!0,!1);let y=r-e.root.position.x,b=i-e.root.position.z,x=Math.hypot(y,b)||1,S=[y/x,b/x];e.head.updateWorldMatrix(!0,!1);let C=e.head.getWorldPosition(Qy),w=e.hand[1].getWorldPosition($y);Xy.set(C.x-S[1]*l.at[0]+S[0]*l.at[2],C.y+l.at[1],C.z+S[0]*l.at[0]+S[1]*l.at[2]).sub(w).multiplyScalar(f),t.liftStrike(Xy,v,p)}var tb={on:typeof location>`u`||new URLSearchParams(location.search).get(`bkdurt`)!==`0`,lead:.1,back:.25};function nb(e,t,n,r,i){let a=t.recT,o=t.meetAt,s=tb,c=a<=o+.02&&a>=0?(e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)})((a-(o-s.lead))/s.lead):0;r.k=c>=r.k||i<=0?i>0||c>=r.k?c:r.k:Math.max(c,r.k-i/s.back),!(r.k<=0)&&(e.sword.updateWorldMatrix(!0,!1),t.liftStrike(Xy.set(0,0,0),n,e.sword,r.k))}function rb(e,t,n,r,i,a){let o=e.sword,s=e.hold?.hi??1.3;if(n.gap=-1,!n.seg)return;o.updateWorldMatrix(!0,!1),xy.set(0,.14,0).applyMatrix4(o.matrixWorld),Sy.set(0,s,0).applyMatrix4(o.matrixWorld);let c=ky(xy,Sy,n.a,n.b,Cy,wy);n.gap=c;let l=n.pk>.5,u=l?yy.near:vy.near,d=l?yy.most:vy.most,f=yy.give&&l&&n.aim!==`left`&&r>0&&c>.001&&c<yy.keep,p=f&&(wy.x-Cy.x)*(i-Cy.x)+(wy.z-Cy.z)*(a-Cy.z)<0,m=p||f&&!n.close&&c<yy.room;if(!m&&(!n.close||r<=0||c>u))return;c>.001?Ty.subVectors(wy,Cy).divideScalar(c):(Ty.crossVectors(Ey.subVectors(Sy,xy),Dy.subVectors(n.b,n.a)),Ty.lengthSq()<1e-10&&Ty.set(i-Cy.x,0,a-Cy.z),Ty.normalize(),Ty.x*(i-Cy.x)+Ty.z*(a-Cy.z)<0&&Ty.negate());let h=n.held||m?vy.held*(l?Math.min(1,r*60):1):l?(n.aim===`high`||n.aim===`right`?yy.stepHi:yy.step)*Math.min(1,r*60):vy.step,g=Math.max(-h,Math.min(h,p?c+yy.room:m?c-yy.room:c-vy.gap));if(Math.abs(g)<5e-4)return;Ty.multiplyScalar(g);let _=Ey.copy(n.fine).add(Ty),v=_.length();v>d&&!l||(v>d&&_.multiplyScalar(d/v),Ty.subVectors(_,n.fine),n.fine.copy(_),t.shiftGrip(Ty))}var ib=(e,t)=>sb.copy(e.upper[t].position).sub(e.fore[t].position).angleTo(ob.copy(e.hand[t].position).sub(e.fore[t].position)),ab=new I,ob=new I,sb=new I,cb=new I,lb=new I,ub=new I,db=new I,fb=new B,pb=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)(e||t||n)&&pb.push(new I(e,t,n).normalize());function mb(e,t){let n=Math.min(0,e.hold?.lo??-.1),r=e.hold?.hi??.87;e.root.updateMatrixWorld(!0);let i=0;for(let a=0;a<=_y.n;a++){let o=n+(r-n)*a/_y.n;e.sword.localToWorld(ob.set(0,o,0)),i=Math.max(i,gy(e,ob,_y.pad,1,sb,t,o>=.14))}return i}var hb=new B,gb=new I;function _b(e,t){e.root.updateMatrixWorld(!0),e.hand[1].getWorldPosition(t.t).sub(gb)}function vb(e,t,n,r){let i=py(e);if(e.root.updateMatrixWorld(!0),e.hand[1].getWorldPosition(gb),r>0){let e=Math.exp(-r/_y.tau);n.t.multiplyScalar(e),n.q.slerp(hb.identity(),1-e)}n.t.lengthSq()>1e-8&&t.shiftGrip(cb.copy(n.t)),Math.abs(n.q.w)<1-1e-7&&t.turnGrip(n.q);let a=mb(e,i);if(a<=1e-4){_b(e,n);return}let o=n.way;t.keepArms(!0);let s=1/0,c=a,l=0,u=-1,d=0,f=(n,r,a,f)=>{t.keepArms(!1),n===1?t.shiftGrip(cb.copy(pb[r]).multiplyScalar(a)):t.turnGrip(fb.setFromAxisAngle(p(r),a));let m=ib(e,1)<_y.elbow?1/0:mb(e,i),h=f+(m<=1e-4?.004*(1-(n===1?pb[r]:ub).dot(o)):0);m<=1e-4&&h<s?(s=h,l=n,u=r,d=a):s===1/0&&m<c&&(c=m,l=n,u=r,d=a)};e.root.updateMatrixWorld(!0),db.set(0,1,0).transformDirection(e.sword.matrixWorld),ab.set(0,1,0).cross(db),ab.lengthSq()<1e-6&&ab.set(1,0,0).cross(db),ab.normalize(),lb.crossVectors(db,ab);let p=e=>ub.copy(ab).multiplyScalar(Math.cos(e*Math.PI/6)).addScaledVector(lb,Math.sin(e*Math.PI/6)),m=0;for(let e of _y.moves){for(;m<_y.turns.length&&_y.turns[m]*_y.lever<=e;){let e=_y.turns[m++];if(e*_y.lever<s)for(let t=0;t<12;t++)f(2,t,e,e*_y.lever)}if(e>=s)break;for(let t=0;t<pb.length;t++)f(1,t,e,e)}if(t.keepArms(!1),u<0){_b(e,n);return}l===1?(cb.copy(pb[u]).multiplyScalar(d),t.shiftGrip(cb),n.t.add(cb),o.copy(pb[u])):(fb.setFromAxisAngle(p(u),d),t.turnGrip(fb),n.q.premultiply(fb),o.copy(ub));let h=n.t.length(),g=_y.most;h>g&&n.t.multiplyScalar(g/h);let _=2*Math.acos(Math.min(1,Math.abs(n.q.w))),v=_y.turnMost;_>v&&n.q.slerp(hb.identity(),1-v/_),_b(e,n),e.root.updateMatrixWorld(!0)}var yb=new I,bb=new I,xb=new B,Sb=new B,Cb=new B;function wb(e,t,n){e.upper[t].getWorldPosition(yb);for(let r of[e.upper[t],e.fore[t],e.hand[t]]){r.getWorldPosition(bb).sub(yb).applyQuaternion(n).add(yb),r.getWorldQuaternion(Sb).premultiply(n);let e=r.parent;e.updateWorldMatrix(!0,!1),r.position.copy(e.worldToLocal(bb)),r.quaternion.copy(e.getWorldQuaternion(Cb).invert().multiply(Sb)),r.updateMatrixWorld(!0)}}function Tb(e,t,n){let r=e.hand[t];r.parent.getWorldQuaternion(Sb),Cb.copy(n).premultiply(Sb.clone().invert()).multiply(Sb),r.quaternion.premultiply(Cb),r.updateMatrixWorld(!0)}var Eb={arm:!0,q:new B},Db=new I,Ob=new I,kb=new I,Ab=new I,jb=new I,Mb=new B,Nb=new I,Pb=new I,Fb=new I,Ib=new B,Lb=new I,Rb=new I,zb=new I,Bb=new I,Vb=new I,Hb=new B,Ub=Array.from({length:25},()=>new I),Wb=Array.from({length:25},()=>new I),Gb=new B,Kb=new B,qb=new B,Jb=new B,Yb=e=>2*Math.acos(Math.min(1,Math.abs(e.w))),Xb=[.03,.06,.1,.14,.19,.25,.31,.38,.46,.55,.65,.76,.88,1,1.15,1.3],Zb=16,Qb=24,$b={inv:[new H,new H,new H],hinv:[],hs:[],rods:[]},ex=new I,tx=new I,nx=new I;function rx(e,t,n,r){let i=0;for(let[r,a,o]of Xv)if(tx.copy(t).applyMatrix4(e.inv[r]),a===`ell`){let e=o[3]+n,t=o[4]+n,r=o[5]+n,a=Math.hypot((tx.x-o[0])/e,(tx.y-o[1])/t,(tx.z-o[2])/r);a<1&&(i=Math.max(i,(1-a)*Math.min(e,t,r)))}else if(tx.y>=o[0]-n&&tx.y<=o[1]+n){let e=o[4]+n,t=o[5]+n,r=Math.hypot((tx.x-o[2])/e,(tx.z-o[3])/t);r<1&&(i=Math.max(i,(1-r)*Math.min(e,t)))}for(let r=0;r<e.hs.length;r++)i=Math.max(i,my(e.hs[r],tx.copy(t).applyMatrix4(e.hinv[r]),n,nx));for(let[a,o,s,c]of e.rods){if(r&&c)continue;let e=o.lengthSq();if(e<1e-8)continue;let l=Math.max(0,Math.min(1,ex.copy(t).sub(a).dot(o)/e));i=Math.max(i,s+n-ex.copy(a).addScaledVector(o,l).distanceTo(t))}return i}function ix(e,t,n){let r=$b;[e.head,e.chest,e.hips].forEach((e,t)=>r.inv[t].copy(e.matrixWorld).invert()),r.hs.length=0,n.forEach(([e,t],n)=>{(r.hinv[n]??=new H).copy(e.matrixWorld).invert(),r.hs.push(t)}),r.rods.length=0;let i=(e,t,n,i)=>{let a=e.getWorldPosition(new I);r.rods.push([a,t.getWorldPosition(new I).sub(a),n,i])};for(let n=0;n<2;n++)i(e.upper[n],e.fore[n],iy.upper,n===t),n!==t&&i(e.fore[n],e.hand[n],iy.fore,!1),i(e.thigh[n],e.shin[n],iy.thigh,!1),i(e.shin[n],e.foot[n],iy.shin,!1);return r}var ax=Array.from({length:25},()=>new I),ox=new I,sx=new I,cx=new I,lx=new I,ux=new I,dx=new B,fx=new I;function px(e,t,n,r,i,a,o){let s=e.hold?.hi??.87,c=ix(e,t,n),l=$.pad;for(let t=0;t<=Qb;t++)e.sword.localToWorld(ax[t].set(0,.14+(s-.14)*t/Qb,0));let u=0;for(let e=0;e<=Qb;e++)u=Math.max(u,rx(c,ax[e],l,!1));if(u<=1e-4)return 0;let d=1/0,f=u,p=!1;for(let n of[!0,!1]){let s=n?r:i;if(s<.02)continue;(n?e.upper[t]:e.hand[t]).getWorldPosition(fx),sx.copy(ax[Qb]).sub(fx);let u=sx.length();if(!(u<.001)){sx.divideScalar(u),cx.set(0,1,0).cross(sx),cx.lengthSq()<1e-6&&cx.set(1,0,0).cross(sx),cx.normalize(),lx.crossVectors(sx,cx);for(let e of Xb){if(e>s+1e-6)break;let t=e*u*(n?1:$.wristCost);if(t>=d)break;for(let r=0;r<Zb;r++){let i=r*2*Math.PI/Zb;ux.copy(cx).multiplyScalar(Math.cos(i)).addScaledVector(lx,Math.sin(i)),dx.setFromAxisAngle(ux,e);let s=0;for(let e=0;e<=Qb&&s<=f;e++)s=Math.max(s,rx(c,ox.copy(ax[e]).sub(fx).applyQuaternion(dx).add(fx),l,n));let u=t+(s<=1e-4?.01*(1-ux.dot(a)):0);s<=1e-4&&u<d?(d=u,p=!0,o.arm=n,o.q.copy(dx)):!p&&s<f&&(f=s,o.arm=n,o.q.copy(dx))}}}}return p?1:f<u?2:0}function mx(e,t,n,r){let i=e.hold?.hi??.87;e.root.updateMatrixWorld(!0);let a=e.chest.getWorldQuaternion(Gb),o=py(e),s=(e,t)=>{let n=Yb(e);if(n<1e-5){e.identity();return}e.slerp(xb.identity(),1-Math.max(0,n-t*r)/n)};r>0&&(s(n.arm,$.letGo),s(n.wrist,$.wristGo)),Jb.copy(a).invert(),Kb.copy(a).multiply(n.arm).multiply(Jb),qb.copy(a).multiply(n.wrist).multiply(Jb),Yb(Kb)>1e-5&&wb(e,t,Kb),Yb(qb)>1e-5&&Tb(e,t,qb);let c=Yb(Kb),l=Yb(qb);for(let i=0;i<2;i++){yb.copy(n.ax).applyQuaternion(a);let i=px(e,t,o,$.most-c,$.wrist-l,yb,Eb);if(!i)break;Eb.arm?(wb(e,t,Eb.q),Kb.premultiply(Eb.q),c=Yb(Kb)):(Tb(e,t,Eb.q),qb.premultiply(Eb.q),l=Yb(qb));let s=Math.sqrt(Math.max(0,1-Eb.q.w*Eb.q.w));if(s>1e-6&&r>0&&n.ax.set(Eb.q.x/s,Eb.q.y/s,Eb.q.z/s).applyQuaternion(Jb),i===1)break}for(let n=0;n<10;n++){let n=0,r=0,a=0;for(let s=0;s<=24;s++){Qv.set(0,.14+(i-.14)*s/24,0),e.sword.localToWorld(Qv);let c=gy(e,Qv,$.pad,t,$v,o);c>n&&(n=c,ty.copy($v),r=s,a=hy)}if(n<=1e-4)break;Qv.set(0,.14+(i-.14)*r/24,0),e.sword.localToWorld(Qv);let s=a===0&&c<$.most-1e-4,u=l<$.wrist-1e-4,d=s&&(!u||e.upper[t].getWorldPosition(Zv).distanceTo(Qv)>=$.armR);if(!d&&!u)break;(d?e.upper[t]:e.hand[t]).getWorldPosition(Zv),ey.copy(Qv).sub(Zv);let f=ey.length();if(f<.001||(ty.addScaledVector(ey,-ty.dot(ey)/(f*f)),ty.lengthSq()<1e-8))break;let p=Math.min(d?$.most-c:$.wrist-l,Math.atan2(n+.002,f));$v.crossVectors(ey,ty).normalize(),ny.setFromAxisAngle($v,p),d?(wb(e,t,ny),Kb.premultiply(ny),c=Yb(Kb)):(Tb(e,t,ny),qb.premultiply(ny),l=Yb(qb))}r<=0||(n.arm.copy(Jb).multiply(Kb).multiply(a),n.wrist.copy(Jb).multiply(qb).multiply(a),n.armA=c,n.wristA=l)}var hx={on:typeof location>`u`||new URLSearchParams(location.search).get(`blok`)!==`0`},gx=9,_x=.35,vx=.3,yx={on:typeof location>`u`||new URLSearchParams(location.search).get(`kilicblok`)!==`0`,fade:.14},bx={in:.06,hold:.2,secs:.55,back:.34,up:.14,across:.2,blade:1.3,turn:.3,weight:.05},xx={more:.15,most:1.6},Sx={in:.08,hold:.55,wide:.32,up:.12,back:.1,blade:1,turn:.38,head:.12,weight:.06},Cx=.5;function wx(e,t,n,r=n){if(e<=1||e>=2)return e;let i=e-1,a=Math.max(.2,Math.min(.8,t));return i<a?1+a*(i/a)**+n:1+a+(1-a)*(1-(1-(i-a)/(1-a))**r)}var Tx=1.4,Ex=.4,Dx={past:.17,landed:.7,miss:.15,hips:.5},Ox=e=>1.5+.9*Math.max(0,Math.min(1,((e.weight??1)-.72)/.7))+(e.heavy?.3:0),kx=new I,Ax=new I,jx=new B,Mx=new I,Nx=new I,Px=new I,Fx=new I;function Ix(e,t,n,r,i,a){let o=t.x-e.x,s=t.y-e.y,c=t.z-e.z,l=r.x-n.x,u=r.y-n.y,d=r.z-n.z,f=e.x-n.x,p=e.y-n.y,m=e.z-n.z,h=o*o+s*s+c*c,g=o*l+s*u+c*d,_=l*l+u*u+d*d,v=o*f+s*p+c*m,y=l*f+u*p+d*m,b=h*_-g*g,x=b>1e-9?Math.max(0,Math.min(1,(g*y-_*v)/b)):0,S=_>1e-9?(g*x+y)/_:0;return S<0?(S=0,x=h>1e-9?Math.max(0,Math.min(1,-v/h)):0):S>1&&(S=1,x=h>1e-9?Math.max(0,Math.min(1,(g-v)/h)):0),i.set(e.x+o*x,e.y+s*x,e.z+c*x),a.set(n.x+l*S,n.y+u*S,n.z+d*S),i.distanceTo(a)}var Lx=new I,Rx=new Xt,zx=.01,Bx=.03,Vx=.12,Hx=14,Ux=10,Wx=new I,Gx=new I,Kx=new I,qx=new I,Jx=new I,Yx=new I,Xx=new I,Zx=new I,Qx=new B,$x=new B,eS=new H,tS=.05,nS=new I,rS=new I,iS=.18,aS=[.5,-.5,1,-1,1.5,-1.5,2.1,-2.1,2.8,-2.8],oS=new I,sS=new I,cS=new I,lS=new I,uS=new I,dS=new I,fS=new I;function pS(e,t,n,r,i,a){if(oS.copy(e).applyMatrix4(t),oS.y<r[2]||oS.y>r[3])return 0;let o=r[0]+i,s=r[1]+i,c=oS.x/o,l=oS.z/s,u=Math.hypot(c,l);if(u>=1)return 0;u<.05?(c=0,l=-1):(c/=u,l/=u),oS.set(c*o*(1-u),0,l*s*(1-u));let d=oS.length();return a.add(oS.applyQuaternion(n)),d}function mS(e,t,n,r){let i=V.ankleBack*Math.cos(n)-V.ankleUp*Math.sin(n),a=V.ankleBack*Math.sin(n)+V.ankleUp*Math.cos(n);return r.set(e.x+i*Math.sin(t),e.y+a,e.z+i*Math.cos(t))}var hS=1.7,gS={on:typeof location>`u`||new URLSearchParams(location.search).get(`mocap`)!==`0`},_S={on:typeof location>`u`||new URLSearchParams(location.search).get(`mcblok`)!==`0`,in:.12,out:.25,from:.3,to:.85},vS=.16,yS={l1:`mc_slash`,l2:`mc_l2`,l3:`mc_l3`,stab:`mc_l3`,heavy:`mc_heavy`},bS={on:!1},xS=.02,SS={inS:.04,outS:.14},CS={on:typeof location>`u`||new URLSearchParams(location.search).get(`anim`)!==`0`},wS={k:typeof location>`u`?1:+(new URLSearchParams(location.search).get(`titre`)??1)||0,push:.12,across:.9,rise:.6,tilt:.19,roll:.13,lean:.05,w:38,tau:.17,secs:.42,more:.06,buzz:.05,buzzHz:21,buzzTau:.06},TS={on:typeof location>`u`||new URLSearchParams(location.search).get(`blokyuru`)!==`0`,len:.65,dur:.7,lift:.55,land:.8},ES=new I,DS=new I,OS=new I,kS=new I,AS=new B,jS=new B,MS={on:typeof location>`u`||new URLSearchParams(location.search).get(`kalkis`)!==`0`},NS={on:(()=>{if(typeof location>`u`)return!1;let e=new URLSearchParams(location.search),t=e.get(`kalkma`);return t?t===`1`:e.get(`mocap`)===`1`})()},PS={on:typeof location<`u`&&new URLSearchParams(location.search).get(`olme2`)===`1`},FS={on:typeof location>`u`||new URLSearchParams(location.search).get(`olumyer`)!==`0`},IS={on:typeof location>`u`||new URLSearchParams(location.search).get(`bilek`)===`1`,up:31*Math.PI/180,down:50*Math.PI/180,roll:21*Math.PI/180,twist:26*Math.PI/180,sand:.03,ball:.12,knee:.13,sink:.012},LS=new B,RS=new B,zS=new B,BS=new B,VS=new Oe,HS=new I,US=new I,WS=new I,GS=new I,KS=new I,qS=new I,JS=new I,YS=new I,XS=[new I(0,.006,-.06),new I(0,.006,.13)],ZS=new I(0,V.ankleUp,V.ankleBack),QS=[[new I(0,.064,-.047),.058],[new I(0,.064,.118),.058],[new I(0,.091,.126),.08]],$S=new I,eC=new I;function tC(e,t,n){let r=e.thigh[t],i=e.shin[t],a=e.foot[t],o=r.position,s=i.position,c=V.thigh,l=V.shin,u=qS.copy(n).sub(o),d=u.length();if(d<1e-5||d>c+l-.002)return!1;u.divideScalar(d),d=Math.max(Math.abs(c-l)+.001,d);let f=JS.copy(s).sub(o);if(f.addScaledVector(u,-f.dot(u)),f.lengthSq()<1e-8)return!1;f.normalize();let p=(c*c-l*l+d*d)/(2*d),m=Math.sqrt(Math.max(0,c*c-p*p)),h=HS.copy(o).addScaledVector(u,p).addScaledVector(f,m),g=US.copy(o).addScaledVector(u,d);r.quaternion.premultiply(LS.setFromUnitVectors(KS.copy(s).sub(o).normalize(),GS.copy(h).sub(o).normalize()));let _=KS.set(0,-1,0).applyQuaternion(i.quaternion);return i.position.copy(h),i.quaternion.premultiply(LS.setFromUnitVectors(_,GS.copy(g).sub(h).normalize())),a.position.copy(g).sub(YS.copy(ZS).applyQuaternion(a.quaternion)),!0}var nC=e=>{let t=9;for(let[n,r]of QS)t=Math.min(t,HS.copy(n).applyQuaternion(e.quaternion).add(e.position).y-r);return t},rC=new WeakMap;function iC(e){let t=0;e.traverse(()=>{t++});let n=rC.get(e);if(n&&n.n===t)return n.p;let r=[];e.updateMatrixWorld(!0);let i=new H().copy(e.matrixWorld).invert(),a=new H,o=new I;e.traverse(e=>{let t=e.isMesh?e.geometry?.attributes?.position:null;if(!t)return;a.multiplyMatrices(i,e.matrixWorld);let n=Math.max(1,Math.floor(t.count/300));for(let e=0;e<t.count;e+=n)o.fromBufferAttribute(t,e).applyMatrix4(a),r.push(o.x,o.y,o.z)});let s=new Float32Array(r);return rC.set(e,{n:t,p:s}),s}var aC=new I,oC=new B,sC=new I,cC=new I,lC=new I;function uC(e,t,n){let r=iC(e);oC.copy(n).multiply(e.quaternion),sC.copy(e.position).sub(t).applyQuaternion(n).add(t);let i=9;for(let e=0;e<r.length;e+=3)i=Math.min(i,aC.set(r[e],r[e+1],r[e+2]).applyQuaternion(oC).add(sC).y);return r.length?i:sC.y}var dC=.16,fC=.005,pC=.11,mC=.75,hC=.01,gC=.5,_C=.2,vC=new B,yC=new B,bC=new I,xC=new I,SC=e=>Math.min(1,Math.max(0,e));function CC(e,t,n,r,i){e.quaternion.premultiply(i),t.position.sub(r).applyQuaternion(i).add(r),t.quaternion.premultiply(i),n.position.sub(r).applyQuaternion(i).add(r),n.quaternion.premultiply(i)}function wC(e){e.root.updateMatrixWorld(!0);let t=e.head.getWorldPosition(lC).y-e.root.position.y,n=e.hips.getWorldPosition(lC).y-e.root.position.y,r=SC((.58-t)/dC),i=SC((mC-n)/dC);if(!(r<=0&&i<=0))for(let t=0;t<2;t++){let n=e.thigh[t],a=e.shin[t],o=e.foot[t],s=n.position,c=r*SC((gC-s.y)/dC);if(c>0&&uC(o,s,vC.identity())>.006&&(bC.copy(o.position).sub(s).cross(TC),bC.lengthSq()>1e-8)){bC.normalize();let e=e=>xC.copy(a.position).sub(s).applyQuaternion(yC.setFromAxisAngle(bC,-e)).add(s).y,t=e=>uC(o,s,yC.setFromAxisAngle(bC,-e)),r=.8;if(!(t(r)>fC&&e(r)>=pC)){let n=0,i=r;for(let r=0;r<14;r++){let r=(n+i)/2;t(r)>fC&&e(r)>=pC?n=r:i=r}r=n}let i=r*c;i>=1e-4&&CC(n,a,o,s,vC.setFromAxisAngle(bC,-i))}let l=c*SC((_C-a.position.y)/.08);if(l>0&&uC(o,s,vC.identity())>.006){let e=a.position,t=aC.copy(ZS).applyQuaternion(o.quaternion).add(o.position),n=sC.copy(e).sub(s).normalize(),r=cC.copy(t).sub(e).normalize(),i=Math.acos(Math.max(-1,Math.min(1,n.dot(r))));if(i>=.05){let t=bC.crossVectors(r,n).normalize(),s=n=>uC(o,e,yC.setFromAxisAngle(t,n)),c=i/24,u=0,d=s(0);for(let e=1;e<=24&&d>fC;e++){let t=s(e*c);if(t>=d)break;if(t<=fC){let t=u,n=e*c;for(let e=0;e<10;e++){let e=(t+n)/2;s(e)>fC?t=e:n=e}u=t;break}u=e*c,d=t}let f=u*l;f>=1e-4&&(vC.setFromAxisAngle(t,f),a.quaternion.premultiply(vC),o.position.sub(e).applyQuaternion(vC).add(e),o.quaternion.premultiply(vC))}}if(i>0){let e=e=>aC.set(0,-V.shin,0).applyQuaternion(a.quaternion).add(a.position).sub(s).applyQuaternion(e).y+s.y;if(e(vC.identity())>s.y-hC&&(bC.copy(o.position).sub(s).cross(TC),bC.lengthSq()>1e-8)){bC.normalize();let t=e=>xC.copy(a.position).sub(s).applyQuaternion(yC.setFromAxisAngle(bC,-e)).add(s).y,r=0,c=1.2;if(e(yC.setFromAxisAngle(bC,-c))>s.y-hC&&t(c)>=pC)r=c;else for(let n=0;n<14;n++){let n=(r+c)/2;e(yC.setFromAxisAngle(bC,-n))>s.y-hC&&t(n)>=pC?r=n:c=n}let l=c*i;l>=1e-4&&CC(n,a,o,s,vC.setFromAxisAngle(bC,-l))}let t=s.y-hC;if(e(vC.identity())>t){let e=a.position,n=sC.copy(e).sub(s).normalize(),r=cC.set(0,-1,0).applyQuaternion(a.quaternion),c=Math.acos(Math.max(-1,Math.min(1,n.dot(r))));if(bC.crossVectors(r,n),bC.lengthSq()>1e-8){bC.normalize();let n=t=>aC.set(0,-V.shin,0).applyQuaternion(yC.setFromAxisAngle(bC,t).multiply(a.quaternion)).y+e.y,r=n(.02)<n(-.02)?1:-1,s=r>0?c:Math.max(0,2.4-c),l=0,u=Math.min(s,.8);if(n(r*u)>t)l=u;else for(let e=0;e<14;e++){let e=(l+u)/2;n(r*e)>t?l=e:u=e}let d=u*i;d>=1e-4&&(vC.setFromAxisAngle(bC,r*d),a.quaternion.premultiply(vC),o.position.sub(e).applyQuaternion(vC).add(e),o.quaternion.premultiply(vC))}}}}}var TC=new I(0,1,0);function EC(e,t){let n=e.root;n.updateMatrixWorld(!0);let r=n.position.y;for(let n=0;n<2;n++){let i=e.shin[n],a=e.foot[n];for(let o=0;o<5;o++){let o=LS.copy(i.quaternion).invert().multiply(a.quaternion);VS.setFromQuaternion(o,`XYZ`);let s=Math.max(-IS.down,Math.min(IS.up,VS.x)),c=Math.max(-IS.twist,Math.min(IS.twist,VS.y)),l=Math.max(-IS.roll,Math.min(IS.roll,VS.z));if(Math.abs(s-VS.x)+Math.abs(c-VS.y)+Math.abs(l-VS.z)<1e-4)break;let u=HS.copy(XS[0]).applyQuaternion(a.quaternion).add(a.position),d=US.copy(XS[1]).applyQuaternion(a.quaternion).add(a.position),f=u.y<d.y?u:d,p=a.position.y+r<IS.ball,m=WS.copy(p?a.position:f),h=Math.min(f.y,a.position.y)+r<IS.sand,g=i.position.y+r<IS.knee;if(h&&Math.abs(c-VS.y)>1e-4){i.quaternion.premultiply(LS.setFromAxisAngle(GS.set(0,-1,0).applyQuaternion(i.quaternion),(c-VS.y)*t));continue}let _=RS.copy(i.quaternion).multiply(LS.setFromEuler(VS.set(s,h?VS.y:c,l,`XYZ`)));t<1&&_.slerp(a.quaternion,1-t);let v=KS.copy(ZS).applyQuaternion(a.quaternion).add(a.position);if(!(p||h)||g){a.quaternion.copy(_),a.position.copy(v).sub(HS.copy(ZS).applyQuaternion(_));break}let y=GS.copy(m).sub(a.position).applyQuaternion(LS.copy(a.quaternion).invert()),b=zS.copy(a.quaternion),x=$S,S=!1;for(let t of[1,.75,.5,.25])if(BS.copy(b).slerp(_,t),x.copy(ZS).applyQuaternion(BS).add(m).sub(qS.copy(y).applyQuaternion(BS)),x.distanceTo(e.thigh[n].position)<V.thigh+V.shin-.002){S=!0;break}if(!S)break;if(a.quaternion.copy(BS),!tC(e,n,x)){a.quaternion.copy(b);break}}let o=nC(a)+r;if(o<-IS.sink){if(i.position.y+r>=IS.knee){let r=$S.copy(ZS).applyQuaternion(a.quaternion).add(a.position);r.y+=(-o-IS.sink*.5)*t,tC(e,n,r)}else{let e=eC.copy(ZS).applyQuaternion(a.quaternion).add(a.position),n=zS.copy(a.quaternion);VS.setFromQuaternion(LS.copy(i.quaternion).invert().multiply(n),`XYZ`);let s=VS.x,c=VS.y,l=VS.z,u=o,d=!1;search:for(let t=3;t<=60;t+=3)for(let n of[1,-1]){let o=s+n*t*Math.PI/180;if(o>IS.up||o<-IS.down)continue;a.quaternion.copy(i.quaternion).multiply(LS.setFromEuler(VS.set(o,c,l,`XYZ`))),a.position.copy(e).sub(HS.copy(ZS).applyQuaternion(a.quaternion));let f=nC(a)+r;if(f>u+1e-4&&(u=f,BS.copy(a.quaternion),d=!0),f>=-IS.sink*.5)break search}a.quaternion.copy(d?n.slerp(BS,t):n),a.position.copy(e).sub(HS.copy(ZS).applyQuaternion(a.quaternion))}}}}var DC=.6,OC=.24,kC=.45,AC=.2,jC=[.24,.2],MC=.95,NC=.55,PC=[.1,.12],FC=[2.1,.3],IC=.2,LC=.45,RC=1.25;function zC(e){let t=(e.cmu??-1)>=0?RC:1,n=jC[0]*t,r=jC[1]*t,i=e.st,a=e.u>1e-4?e.st/e.u:1.8,o=n+r,s=Math.max(NC,Math.min(MC,a-o-.12)),c=Math.max(0,a-o-s);return i<n?i/n*.12:i<o?.12+.1*((i-n)/r):i<o+c?.22+.28*((i-o)/Math.max(.001,c)):Math.min(1,.5+.5*((i-o-c)/s))}var BC=x.drop,VC=x.up;function HC(e){let t=e.st,n=e.u>1e-4?e.st/e.u:.8,r=Math.min(VC,Math.max(.3,n-BC)),i=Math.max(0,n-BC-r);return t<BC?t/BC*.3:t<BC+i?.3+.25*((t-BC)/Math.max(.001,i)):Math.min(1,.55+.45*((t-BC-i)/r))}var UC=.14,WC=.06,GC=.1,KC=[.75,-.6,.15],qC=new I,JC={fall:3.6,sink:2.2,rise:1.5,g:8.8,v0:.25,stand:-.08,low:.08,fwd:.42,back:.3,side:.3},YC=new Set([`free`,`attack`,`charge`,`hit`,`stagger`,`block`,`bind`,`winded`,`feat`,`victory`]),XC=e=>({p:Array(e).fill(0),v:Array(e).fill(0)});function ZC(e,t,n,r,i){let a=Math.max(1,Math.ceil(r*240)),o=r/a;for(let r=0;r<a;r++)for(let r=0;r<e.p.length;r++)e.v[r]+=(t*t*((i?i[r]:0)-e.p[r])-2*n*t*e.v[r])*o,e.p[r]+=e.v[r]*o}var QC={left:[.22,-.13,.18],right:[-.22,-.13,-.18],high:[.05,.24,0],thrust:[0,.28,0],"":[.1,-.26,0]},$C={left:[.9,-.5],right:[-.9,-.5],high:[0,-.4],thrust:[0,-1.3],"":[0,-1.1]},ew=(V.upper+V.fore)*.94,tw=new I,nw=new I,rw=new B,iw=.62,aw=(e,t)=>e.set(t[0],t[1],-t[2]),ow=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2,sw=class{m;pose=Sm(J);cine=null;cineK=0;from=Sm(J);target=Sm(J);work=Sm(J);tmp=Sm(J);fadeT=1;fadeDur=.1;key=``;feet=[];drop=0;odrop=0;sway=0;osway=0;acc=0;rx=0;rz=0;ryaw=0;tabF=0;tabB=0;thighA=[0,0];rimA=[0,0];need=[0,0];inv=new H;reb=Sm(J);time=Math.random()*10;filmRest(e){this.time=e,this.dareT=-999,this.dareW=0}parryT=-1;dareT=-999;dareW=0;hits=0;hitClip=`hit`;rHand=new I;bDir=new I;lastLanded=1;off=new Set;mChest=new H;invChest=new H;swivel=[0,0];out=0;qChest=new B;ball=[new I,new I];ankle=[new I,new I];slip=[];maxDrop=0;onStep;plate;mc2;foe=null;constructor(e){this.m=e,this.mc2=Na.on&&Ra()?new ps(e):null;let t=Dv.shoulder;for(let n of e.pauldron)n.updateWorldMatrix(!0,!0),Rx.setFromObject(n),n.getWorldPosition(oS),Rx.isEmpty()||(t=Math.max(t,Rx.max.z-oS.z,oS.z-Rx.min.z,Rx.max.y-oS.y,oS.y-Rx.min.y));this.plate=Math.min(t,.27);for(let e=0;e<2;e++)this.feet.push({x:0,z:0,yaw:0,planted:!0,fx:0,fz:0,fyaw:0,t:0,dur:.25,pitch:0,liftPitch:0,h:.08,sx:0,sz:0,drift:0,by:0,ox:0,oz:0,oyaw:0,oby:0,opitch:0})}defT=9;defDir=``;deflect(e){this.defT=0,this.defDir=e}settle(){this.fadeT=this.fadeDur,this.raised=!0}raised=!1;floor=-9;prone=!1;gait=0;gaitA=Sm(J);gaitB=Sm(J);stand(e,t,n,r){Om(g_.mc_idle,this.time/h_%1,r);let i=Em(Math.min(1,Math.max(0,(t-.25)/.9)));if(i<=0)return;let a=Math.cos(e.yaw),o=Math.sin(e.yaw),s=(e.vx*a-e.vz*o)/t,c=(-e.vx*o-e.vz*a)/t,l=Math.abs(c),u=Math.abs(s);Om(c>=0?g_.mc_walkF:g_.mc_walkB,this.gait,this.gaitA),u>.01&&(Om(s>=0?g_.mc_walkR:g_.mc_walkL,this.gait,this.gaitB),Tm(this.gaitA,this.gaitA,this.gaitB,u/(l+u))),Tm(r,r,this.gaitA,i),n>0&&(Om(g_.mc_run,this.gait,this.gaitB),Tm(r,r,this.gaitB,n))}sTurn=0;sPts=null;sKey=``;shieldUp(e,t){let n=this.m,r=n.shield,i=n.fore[0],a=``;if(r.traverse(e=>{e.isMesh&&(a+=e.geometry.uuid)}),a!==this.sKey&&(this.sKey=a,this.sPts=null),!this.sPts){let e=[],t=new H;r.updateWorldMatrix(!0,!0),t.copy(r.matrixWorld).invert(),r.traverse(n=>{let r=n.geometry?.attributes?.position;if(!n.isMesh||!r)return;let i=eS.multiplyMatrices(t,n.matrixWorld),a=Math.max(1,Math.floor(r.count/300));for(let t=0;t<r.count;t+=a)e.push(new I(r.getX(t),r.getY(t),r.getZ(t)).applyMatrix4(i))}),this.sPts=e}let o=this.sPts;if(!o.length)return;let s=Wx.set(0,-1,0).applyQuaternion(i.quaternion).normalize(),c=Gx.copy(i.position).addScaledVector(s,Kx.copy(r.position).sub(i.position).dot(s));n.hips.updateMatrix(),n.chest.updateMatrix();let l=Jx.copy(n.hips.position),u=Yx.set(0,.25,0).applyMatrix4(n.chest.matrix).applyMatrix4(n.hips.matrix),d=Xx.copy(u).sub(l),f=d.lengthSq()||1e-9,p=e=>{Qx.setFromAxisAngle(s,e);let t=$x.copy(Qx).multiply(r.quaternion),n=Kx.copy(r.position).sub(c).applyQuaternion(Qx).add(c),i=9,a=0;for(let e of o){let a=n.y+qx.copy(e).multiply(r.scale).applyQuaternion(t).y;a<i&&(i=a)}let u=Math.max(0,zx-i);for(let e of o){let i=qx.copy(e).multiply(r.scale).applyQuaternion(t).add(n);i.y+=u;let o=Math.max(0,Math.min(1,Zx.copy(i).sub(l).dot(d)/f)),s=Vx-i.distanceTo(Zx.copy(l).addScaledVector(d,o));s>a&&(a=s)}return[i,a]},m=0;if(e){let[e,t]=p(0);if(e<zx||t>Bx){let n=-9,r=0,i=t<=Bx,a=e;for(let e=1;e<=Ux;e++)for(let t of[1,-1]){let o=t*e*(Math.PI/18),[s,c]=p(o);c<=Bx&&(!i||a<zx&&s>a+.02)&&(m=o,a=s,i=!0);let l=-c-.02*Math.abs(o-this.sTurn);if(!i&&l>n&&(n=l,r=o),i&&a>=zx){e=99;break}}i||(m=r)}}this.sTurn+=(m-this.sTurn)*(t>0?Math.min(1,t*Hx):0),Qx.setFromAxisAngle(s,this.sTurn),r.position.sub(c).applyQuaternion(Qx).add(c),r.quaternion.premultiply(Qx);let h=p(0)[0];h<zx&&(r.position.y+=zx-h);for(let e=0;e<2;e++){let e=0;for(let t of o){let n=qx.copy(t).multiply(r.scale).applyQuaternion(r.quaternion).add(r.position),i=Math.max(0,Math.min(1,Zx.copy(n).sub(l).dot(d)/f)),a=Zx.copy(l).addScaledVector(d,i),o=Vx-n.distanceTo(a);o>e&&(e=o,Kx.copy(n).sub(a))}if(e<=Bx)break;Kx.y=0;let t=Kx.length();if(t<1e-4)break;r.position.addScaledVector(Kx,(e-Bx+.005)/t)}}cmuBare(e){return!this.bare||!gS.on?(this.cmuGone=!1,!1):(this.mc2?.now.startsWith(`cmu`)&&(this.cmuGone=!0),e.state===`down`&&(e.cmu??-1)>=0||this.cmuGone)}cmuGone=!1;fistRec(e){return!this.bare||!gS.on||!this.mc2?!1:e.state===`attack`&&!!bo[e.clip]||this.mc2.w>0&&Object.values(bo).includes(this.mc2.now)}get mocap(){return gS.on&&!this.bare&&(this.m.hold?.book??this.m.hold?.grip??`shield`)===`shield`}get deathRec(){return FS.on?gS.on&&(this.m.hold?.book??this.m.hold?.grip??`shield`)===`shield`:this.mocap}deadT=0;lieDead=!1;wasState=``;wardG=null;landed=!1;landX=0;landZ=0;deadAt(e){return FS.on?Math.max(e.st,this.deadT):e.st}get lyingDead(){return this.lieDead}pull=new I;get guardPull(){return this.pull}short=new I;lean=new I;sink=0;sinkOn=!1;raisedSwordGuard=null;pullHand=1;meetA=new I;meetB=new I;meetW=0;meetHand=-1;meetStrike=!1;stepDt=1/60;meet(e,t,n,r=-1,i=!1,a=Iv){this.meetA.copy(e),this.meetB.copy(t),this.meetW=n,this.meetHand=r,this.meetStrike=i,this.meetGive=a}meetGive=Iv;meetStand=x_;paused=!1;freshIn=!1;meetPart=null;acrossOn=!1;acrossDir=new I;acrossW=0;meetAcross(e){this.acrossOn=!!e,e&&this.acrossDir.copy(e)}strikeW=0;strikeDir=new I;strikeFace=0;strikeD=0;strikeB=0;kic={arm:new B,wrist:new B,armA:0,wristA:0,ax:new I};kicK=-1;goSt={t:new I,q:new B,way:new I};haK={k:0};taK={k:0};gsM={on:!1,spot:new I,a:new I,b:new I,y:0,want:0,k:0,seg:!1,close:!1,held:!1,fine:new I,gap:-1,t:0,aim:``,pk:0,pP:new I,pD:new I,y0:0};kicHold=!1;kicHand=-1;holdTh=0;foeChest=new I(0,-99,0);pivotTh=0;pivotWas=!1;coneOn=!1;coneHas=!1;coneSide=new I;conePrev=new I;pivotOnGuard(e,t,n,r){let i=r>=1;if(this.foeChest.y<-50){this.pivotTh=0;return}if(r<0){let r=this.pivotTh;if(n>0&&(r=Math.sign(r)*Math.max(0,Math.abs(r)-$.pivotRate*n),this.pivotTh=r),Math.abs(r)<1e-4)return;let i=Db.copy(this.strikeT);e.root.worldToLocal(i),Mb.setFromAxisAngle(t,r),Z.sub(i).applyQuaternion(Mb).add(i),this.bDir.applyQuaternion(Mb).normalize();return}let a=Db.copy(this.strikeT);e.root.worldToLocal(a);let o=Ob.copy(this.foeChest);e.root.worldToLocal(o);let s=e.hold?.hi??.87,c=$.pivotR+$.pivotPad,l=kb.copy(Z).sub(a),u=e=>{Mb.setFromAxisAngle(t,e),Ab.copy(l).applyQuaternion(Mb).add(a),jb.copy(this.bDir).applyQuaternion(Mb);let n=0,r=Math.max(.14,-l.dot(this.bDir));for(let e=0;e<=10;e++){let t=r+(s-r)*e/10,i=Ab.x+jb.x*t-o.x,a=Ab.z+jb.z*t-o.z,l=Ab.y+jb.y*t-o.y;Math.abs(l)>.4||(n=Math.max(n,c-Math.hypot(i,a)))}return n},d=0;if(n<=0&&this.pivotWas)d=this.pivotTh;else if(u(0)>0){let e=u(0);for(let t=1;t<=18&&e>0;t++)for(let n of[1,-1]){let r=n*t*$.pivotMost/18,i=u(r);(i<e-1e-4||i<=0&&e>0)&&(e=i,d=r)}}if(!i)d*=r;else if(n>0&&this.pivotWas){let e=$.pivotRate*n;d=this.pivotTh+Math.max(-e,Math.min(e,d-this.pivotTh)),this.pivotTh=d}n>0&&(this.pivotTh=d,this.pivotWas=!0),!(Math.abs(d)<1e-4)&&(Mb.setFromAxisAngle(t,d),Z.copy(l).applyQuaternion(Mb).add(a),this.bDir.applyQuaternion(Mb).normalize())}holdClear(e,t){let n=this.m,r=this.kicHand;if(r<0)return!1;n.root.updateMatrixWorld(!0),e.root.updateMatrixWorld(!0);let i=n.hold?.hi??.87,a=e.hold?.hi??.87,o=Ub;for(let e=0;e<=24;e++)n.sword.localToWorld(o[e].set(0,.14+(i-.14)*e/24,0));let s=1e9,c=-1;for(let t=0;t<=16;t++){e.sword.localToWorld(Zv.set(0,a*t/16,0));for(let e=0;e<=24;e++){let t=o[e].distanceTo(Zv);t<s&&(s=t,c=e)}}if(s>$.onGuard||c<=0)return this.holdTh=0,this.kicHold&&(mx(n,r,this.kic,0),n.root.updateMatrixWorld(!0)),!1;n.upper[r].getWorldPosition(Vb);let l=Lb.copy(o[c]).sub(Vb);if(l.lengthSq()<1e-6)return!0;l.normalize(),e.sword.localToWorld(zb.set(0,0,0)),e.sword.localToWorld(Rb.set(0,a,0));let u=Rb.sub(zb).normalize(),d=ix(n,r,py(n)),f=py(e),p=$.pad,m=zb.copy(o[24]).sub(o[0]).normalize(),h=Math.acos(Math.min(1,Math.abs(m.dot(u)))),g=Math.min(h,$.holdX),_=n=>{Hb.setFromAxisAngle(l,n);let r=0,i=0;for(let e=0;e<=24;e++)Wb[e].copy(o[e]).sub(Vb).applyQuaternion(Hb).add(Vb),r=Math.max(r,rx(d,Wb[e],p,!0));for(let t=c;t<=24;t++)i=Math.max(i,gy(e,Wb[t],0,-1,$v,f));let a=Math.acos(Math.min(1,Math.abs(Bb.copy(Wb[24]).sub(Wb[0]).normalize().dot(u))));return 20*r+20*Math.max(0,i-t)+(a<g-.001?5*(g-a):0)+.02*Math.abs(n)+.05*Math.abs(n-this.holdTh)},v=0,y=_(0);for(let e=1;e<=30;e++)for(let t of[1,-1]){let n=t*e*$.holdMost/30,r=_(n);r<y-1e-6&&(y=r,v=n)}return this.holdTh=v,Math.abs(v)>=1e-4&&(ny.setFromAxisAngle(l,v),wb(n,r,ny),n.root.updateMatrixWorld(!0),n.chest.getWorldQuaternion(Gb),this.kic.arm.copy(Gb).invert().multiply(ny).multiply(Gb)),!0}offRival(e,t){let n=this.m,r=this.kicK>=0?this.kicK:this.kicHand;if(r<0)return;n.root.updateMatrixWorld(!0),e.root.updateMatrixWorld(!0);let i=py(e),a=n.hold?.hi??.87,o=e=>{for(let t=0;t<=24;t++)n.sword.localToWorld(e[t].set(0,.14+(a-.14)*t/24,0));return e},s=t=>{let n=0;for(let r of t)n=Math.max(n,gy(e,r,0,-1,$v,i));return n},c=o(Ub),l=s(c);if(l<=t+1e-4)return;let u=0,d=1e9,f=-1;for(let t=0;t<=12;t++){e.sword.localToWorld(Zv.set(0,.14+((e.hold?.hi??.87)-.14)*t/12,0));for(let e=0;e<=24;e++){let t=c[e].distanceTo(Zv);t<d&&(d=t,f=e)}}if(d<$.onGuard&&f>0){n.upper[r].getWorldPosition(yb);let e=ey.copy(c[f]).sub(yb).normalize(),i=0,a=l;for(let n of[.05,.1,.16,.23,.31,.4,.5,.62,.75,.9]){if(n>$.rivMost)break;for(let t of[1,-1]){ny.setFromAxisAngle(e,t*n);for(let e=0;e<=24;e++)Wb[e].copy(c[e]).sub(yb).applyQuaternion(ny).add(yb);let r=s(Wb);r<a-1e-4&&(a=r,i=t*n)}if(a<=t+1e-4)break}if(i&&wb(n,r,ny.setFromAxisAngle(e,i)),a<=t+1e-4)return;u=Math.abs(i)}let p=u;for(let o=0;o<8;o++){let o=0,s=0;for(let t=0;t<=16;t++){Qv.set(0,.14+(a-.14)*t/16,0),n.sword.localToWorld(Qv);let r=gy(e,Qv,0,-1,$v,i);r>o&&(o=r,ty.copy($v),s=t)}if(o<=t+1e-4||p>=$.rivMost-1e-4)break;Qv.set(0,.14+(a-.14)*s/16,0),n.sword.localToWorld(Qv),n.upper[r].getWorldPosition(Zv),ey.copy(Qv).sub(Zv);let c=ey.length();if(c<.001||(ty.addScaledVector(ey,-ty.dot(ey)/(c*c)),ty.lengthSq()<1e-8))break;let l=Math.min($.rivMost-p,Math.atan2(o-t+.002,c));ny.setFromAxisAngle($v.crossVectors(ey,ty).normalize(),l),wb(n,r,ny),p+=l}}accSnap=null;accIn=[0,0];accOut=[0,0];strikeT=new I;strikeMode=0;get strikeComing(){return this.strikeMode===1}strikeFar=1;strikeNear=.5;strikeG=new I;strikeSq=1;strikeMeet=-1;sweepFrom=new I;strikeOn(e,t,n,r=1,i=.5,a=1,o=-1){this.strikeMode=e,this.strikeMeet=o,e&&(this.strikeT.copy(t),this.strikeG.copy(n),this.strikeFar=r,this.strikeNear=i,this.strikeSq=a)}pull0=new I;carryD=new I;sWant=new I;sPull=new I;sOn=!1;nudge=new I;nudgeHand=1;aimT=new I;aimR=0;aimStab=!1;aimOn=!1;aimW=0;aimAt(e,t=0,n=!1){e?(this.aimT.copy(e),this.aimR=t,this.aimStab=n,this.aimOn=!0):this.aimOn=!1}meetShield(e){e?(this.sWant.copy(e),this.sOn=!0):this.sOn=!1}kickAt(e,t,n=!1){e&&t?(this.kT.copy(e),this.kN.copy(t),this.kOn=!0,this.kBoard=n):this.kOn=!1}kT=new I;kN=new I;kOn=!1;kBoard=!1;kBall=new I;kQ=new B;kSlide=0;kThrust=0;kickPlan(e,t,n,r){let i=this.m,a=e.clip===`gkick`,o=Em(Math.max(0,Math.min(1,(t.kick[2]-Id)/(Ld-Id))));if(R_.set(t.kick[0],t.kick[1],-t.kick[2]),J_.setFromAxisAngle(V_.set(1,0,0),L_),this.kOn){let t=this.kT.x-e.x,i=this.kT.z-e.z;z_.set(t*n-i*r,this.kT.y,t*r+i*n),B_.set(this.kN.x*n-this.kN.z*r,this.kN.y,this.kN.x*r+this.kN.z*n).normalize()}else z_.set(t.kick[0],t.kick[1],-t.kick[2]-.15),B_.set(0,0,1);H_.set(0,1,0).addScaledVector(B_,-B_.y),H_.lengthSq()<1e-4&&H_.set(0,0,-1),H_.normalize().negate(),V_.crossVectors(B_,H_).normalize(),H_.crossVectors(V_,B_),Z_.makeBasis(V_,B_,H_),X_.setFromRotationMatrix(Z_),U_.copy(z_).addScaledVector(B_,M_),W_.copy(j_).applyQuaternion(X_).add(U_),Z.set(V.hipX,-V.hipDrop,0).applyMatrix4(i.hips.matrix),G_.copy(W_).sub(Z),K_.set(G_.x,0,G_.z);let s=0,c=0;if(K_.lengthSq()>1e-6){K_.normalize();let e=O_*N_,t=this.kOn?a?NS.on?PC[1]:I_:F_:0;s=Math.min(a&&NS.on?PC[0]:P_,rv(G_,K_,e)),G_.addScaledVector(K_,-s),c=Math.min(t,rv(G_,K_,e))}let l=a&&NS.on?Em(Math.max(0,Math.min(1,e.u)))*(1-Em(Math.max(0,Math.min(1,(e.u-FC[0])/FC[1])))):o;if(this.kThrust=s*l,this.kSlide=c*l,s>0&&(i.hips.position.addScaledVector(K_,s*l),i.hips.updateMatrix()),c>0&&(U_.addScaledVector(K_,-c*l),i.root.position.x+=(K_.x*n+K_.z*r)*c*l,i.root.position.z+=(-K_.x*r+K_.z*n)*c*l),q_.copy(k_).applyQuaternion(J_).add(R_),q_.lerp(U_,o),this.kQ.slerpQuaternions(J_,X_,o),this.kBall.copy(k_).applyQuaternion(this.kQ).negate().add(q_),this.kOn&&this.kBoard&&o>0){nv.copy(z_),c>0&&nv.addScaledVector(K_,-c*o);let e=9;for(let t of $_)e=Math.min(e,tv.copy(t).applyQuaternion(this.kQ).add(this.kBall).sub(nv).dot(B_));e<ev&&this.kBall.addScaledVector(B_,ev-e)}return!0}carried=!1;carry(e){if(!e){this.carried=!1;return}this.carried||=(this.pull0.copy(this.pull),!0),this.carryD.copy(e)}pullLen(){return this.pull.length()}fixL=new I;fixD=new I(0,1,0);fixW=0;fixOn=!1;bindFix(e,t){if(!e||!t){this.fixOn=!1;return}let n=jx.copy(this.m.root.quaternion).invert();this.fixL.copy(e).sub(this.m.root.position).applyQuaternion(n),this.fixD.copy(t).applyQuaternion(n).normalize(),this.fixOn=!0}fixing(){return this.fixW}hitDir=``;struck(e,t=1,n=null){this.hitDir=e,this.hitK=t,this.shiver=t,this.key=``,this.reactIn=n}reactIn=null;react=null;joltT=9;joltK=0;beat(e,t=1){this.beatT=0,this.beatS=e===`right`?1:e===`left`?-1:0,this.beatHigh=e===`high`,this.beatK=Math.min(xx.most,1+xx.more*Math.max(0,t-1))}beatK=1;opened(e,t){this.openT=0,this.openSecs=Math.max(.2,t),this.openS=e===`left`?1:e===`right`||this.hits%2?-1:1}openT=9;openSecs=.5;openS=1;opening(e){let t=this.openT,n=this.openSecs*Sx.hold,r=t<Sx.in?Em(t/Sx.in):t<n?1:1-Em((t-n)/(this.openSecs-n)),i=this.openS;e.rh[0]+=i*Sx.wide*r,e.rh[1]+=Sx.up*r,e.rh[2]-=Sx.back*r,e.blade[1]+=Sx.blade*r,e.chest[0]+=i*Sx.turn*r,e.head[0]+=i*Sx.head*r,e.hip[2]-=Sx.weight*r}beatT=9;beatS=0;beatHigh=!1;beaten(e){let t=this.beatT,n=t<bx.in?Em(t/bx.in):t<bx.hold?1:1-Em((t-bx.hold)/(bx.secs-bx.hold)),r=this.beatS;n*=this.beatK,e.rh[2]-=bx.back*n,e.rh[1]+=(this.beatHigh?-bx.up:bx.up)*n,e.rh[0]-=r*bx.across*n,e.blade[1]+=bx.blade*n,e.chest[0]-=r*bx.turn*n,e.hip[2]-=bx.weight*n}jolt(e){this.joltT=0,this.joltK=e,this.ward.v[0]+=e*30,this.shiver=.5*e}shieldShake(e,t,n,r=``){if(!(wS.k>0)||this.off.has(`shield`))return;let i=Math.hypot(t,n)||1;this.shk.t=0,this.shk.k=e*wS.k,this.shk.x=t/i,this.shk.z=n/i,this.shk.side=r===`left`?1:r===`right`?-1:0,this.shk.up=r===`high`?-1:r===`thrust`?0:.5,this.shk.secs=wS.secs+wS.more*Math.max(0,Math.min(1,e-1))}shk={t:9,k:0,x:0,z:1,secs:0,side:0,up:.5};shakeShield(e){let t=this.shk,n=wS,r=this.m;if(e>0&&t.t<9&&(t.t+=e),this.shook[0]=this.shook[1]=0,t.t>=t.secs||this.off.has(`shield`)||!r.shield.visible)return;let i=t.t,a=Math.exp(-i/n.tau)*Math.min(1,(t.secs-i)/.08),o=Math.atan(n.w*n.tau)/n.w,s=a*(1-Math.cos(n.w*i))/2/Math.exp(-Math.PI/n.w/n.tau),c=n.push*t.k*s,l=n.lean*t.k*s,u=n.tilt*t.k*a*Math.sin(n.w*i)/(Math.exp(-o/n.tau)*Math.sin(n.w*o)),d=n.roll*t.k*a*Math.sin(n.w*i-.9),f=n.buzz*t.k*Math.exp(-i/n.buzzTau)*Math.sin(2*Math.PI*n.buzzHz*i);AS.copy(r.root.quaternion).invert();let p=ES.set(t.x,0,t.z).applyQuaternion(AS);p.y=0,p.normalize();let m=r.upper[0],h=r.fore[0],g=r.hand[0],_=r.shield;DS.copy(_.position),jS.copy(_.quaternion);let v=DS.x,y=DS.y,b=DS.z,x=jS.clone();if(OS.copy(h.position),kS.copy(g.position),c>1e-4&&(DS.crossVectors(cv.set(0,1,0),p).multiplyScalar(t.side*n.across).add(p).addScaledVector(cv,t.up*n.rise).normalize(),_v.copy(OS).addScaledVector(DS,c*.75),vv.copy(kS).addScaledVector(DS,c),AS.setFromUnitVectors(Z.copy(OS).sub(m.position).normalize(),iv.copy(_v).sub(m.position).normalize()),m.quaternion.premultiply(AS),jS.setFromUnitVectors(Z.copy(kS).sub(OS).normalize(),iv.copy(vv).sub(_v).normalize()),h.position.copy(_v),h.quaternion.premultiply(jS),g.position.copy(vv),g.quaternion.premultiply(jS),_.position.sub(OS).applyQuaternion(jS).add(_v),_.quaternion.premultiply(jS)),AS.setFromAxisAngle(Z.crossVectors(cv.set(0,1,0),p).normalize(),u),jS.setFromAxisAngle(p,d*(t.side||1)),_.quaternion.premultiply(jS.multiply(AS)),Math.abs(f)>1e-4&&_.quaternion.multiply(AS.setFromAxisAngle(DS.set(.35,0,1).normalize(),f)),l>1e-4){AS.setFromAxisAngle(Z.crossVectors(cv.set(0,1,0),p).normalize(),l);let e=OS.set(0,V.waist,0).applyQuaternion(r.hips.quaternion).add(r.hips.position),t=[r.upper[0],r.upper[1],r.fore[0],r.fore[1],r.hand[0],r.hand[1],_,...this.off.has(`pauldrons`)?[]:r.pauldron];for(let n of t)n.position.sub(e).applyQuaternion(AS).add(e),n.quaternion.premultiply(AS);jS.copy(r.hips.quaternion).invert().multiply(AS).multiply(r.hips.quaternion),r.chest.quaternion.premultiply(jS),r.chest.updateMatrix()}this.shook[0]=Math.hypot(_.position.x-v,_.position.y-y,_.position.z-b),this.shook[1]=_.quaternion.angleTo(x)}shook=[0,0];hitK=1;trunk=XC(3);skull=XC(3);shove=XC(2);ward=XC(1);recoil=XC(3);lagC=XC(3);lagB=XC(3);lagO=XC(3);lagOn=!1;held=!1;armKeep=0;armPlan=!1;easeT=9;shiver=0;stilled=!1;flourT=9;flourS=0;flourK=0;limpOn=!1;limb=[new I,new I];limbV=[new I,new I];lastX=0;lastZ=0;repelled(e,t){let n=t===`left`?-1:t===`right`?1:this.hits%2?-1:1;this.recoil.v[0]+=n*e*15,this.recoil.v[1]+=e*13,this.recoil.v[2]+=e*12}flourish(e,t){this.flourT=0,this.flourS=e===`left`?-1:+(e===`right`),this.flourK=t}thrown(e,t){let n=QC[e]??QC[``],r=$C[e]??$C[``],i=e?1:this.hits%2?-1:1;for(let e=0;e<3;e++){let r=n[e]*t*(e===1?1:i);this.trunk.v[e]+=r*21,this.skull.v[e]+=r*12}let a=this.m.hold?.grip,o=!this.bare&&(a===`two`||a===`pole`),s=c.on&&!o?Fe.shove:1;this.shove.v[0]+=r[0]*t*s,this.shove.v[1]+=r[1]*t*s}phys(e,t,n){let r=this.time,i=e.state,a=this.bare?`shield`:this.m.hold?.grip??`shield`,o=a===`shield`||a===`pair`,s=(a===`two`||a===`pole`)&&!this.bare;if(s||!this.lagOn||i===`block`||i===`bind`||i===`down`||i===`kneel`||i===`pickup`||i===`dodge`){for(let e=0;e<3;e++)this.lagC.p[e]=t.chest[e],this.lagB.p[e]=t.blade[e],this.lagO.p[e]=t.off[e],this.lagC.v[e]=this.lagB.v[e]=this.lagO.v[e]=0;this.lagOn=!0}else if(n>0){let r=i===`attack`&&e.hitU>0;if(this.held?this.easeT=0:this.easeT+=n,this.held)for(let e=0;e<3;e++)this.lagB.v[e]=this.lagC.v[e]=this.lagO.v[e]=0;else if(this.easeT<_x){let e=1-Math.exp(-n*gx);for(let n=0;n<3;n++)this.lagB.p[n]+=(t.blade[n]-this.lagB.p[n])*e,this.lagC.p[n]+=(t.chest[n]-this.lagC.p[n])*e,this.lagO.p[n]+=(t.off[n]-this.lagO.p[n])*e,this.lagB.v[n]=this.lagC.v[n]=this.lagO.v[n]=0}else ZC(this.lagC,24,r?.9:.42,n,t.chest),ZC(this.lagB,30,r?1:.36,n,t.blade),ZC(this.lagO,30,r?1:.36,n,t.off)}for(let e=0;e<3;e++)t.chest[e]=this.lagC.p[e],t.blade[e]=this.lagB.p[e],t.off[e]=this.lagO.p[e];let c=i===`kneel`&&(this.deathRec&&e.clip!==`fall`||this.lieDead),l=i===`kneel`&&!c,u=l&&e.clip!==`fall`;if(n>0)this.shiver=0,ZC(this.trunk,l||c?7.5:12.5,l||c?.24:.3,n),ZC(this.skull,l||c?5.5:8.5,l||c?.2:.28,n),ZC(this.shove,10,.5,n),ZC(this.ward,22,.26,n),ZC(this.recoil,13,.34,n);else if(this.stilled&&this.shiver>0){let e=Math.sin(performance.now()*.11)*Math.min(1.3,this.shiver);t.hip[0]+=.012*e,t.chest[0]+=.04*e,t.chest[2]+=.02*e,t.head[2]-=.04*e}let d=this.trunk.p[0],f=Math.max(-.3,this.trunk.p[1]),p=this.trunk.p[2],m=Math.hypot(d,f,p);if(m>1e-4&&i!==`down`){let e=s?.35*f:f;t.chest[0]+=d,t.chest[1]+=e,t.chest[2]+=p,t.hipRot[0]+=.3*d,t.hipRot[1]+=.3*e,t.hipRot[2]+=.35*p,t.hip[1]-=.12*m,t.hip[0]+=this.shove.p[0],t.hip[2]+=this.shove.p[1];for(let e=0;e<3;e++)t.head[e]+=this.skull.p[e]-.6*this.trunk.p[e];o&&!l&&(t.rh[0]+=.3*m,t.rh[1]+=.12*m,t.lh[0]-=.22*m,t.blade[0]+=.5*m)}let h=this.ward.p[0];Math.abs(h)>1e-4&&(i===`block`||i===`free`||i===`bind`)&&(e.shielded?(t.lh[2]-=.13*h,t.lh[1]-=.05*h,t.lh[0]+=.03*h,t.shield[1]+=.3*h,t.shield[0]+=.12*h):(t.rh[2]-=.09*h,t.rh[1]-=.03*h,t.blade[1]+=.2*h),t.chest[1]-=.12*h,t.head[1]+=.08*h,t.chest[0]+=.06*h,t.hip[2]-=.09*h,t.hip[1]-=.05*Math.max(0,h),t.hipRot[1]-=.08*h,this.joltK>.9&&h>0&&((t.homeL[1]<t.homeR[1]?t.homeL:t.homeR)[1]-=.14*h));let g=this.recoil.p[0],_=this.recoil.p[1],v=this.recoil.p[2];if(Math.abs(g)+Math.abs(_)+Math.abs(v)>1e-4&&i!==`down`&&!l&&(t.blade[0]+=.9*g,t.blade[1]+=.5*Math.abs(_),t.blade[2]-=.3*_,t.rh[0]+=.12*g,t.rh[1]+=.08*_,t.rh[2]-=.15*_,t.chest[0]+=.28*g,t.chest[1]-=.14*v,t.head[1]-=.08*v,t.head[0]-=.12*g,t.hip[2]-=.07*v,t.hip[1]-=.035*Math.abs(v),t.hipRot[2]+=.08*g,t.hip[0]+=.04*g,o&&(t.lh[0]-=.1*Math.abs(v),t.lh[1]-=.06*v)),this.flourT+=n,this.flourT<.46&&(i===`block`||i===`free`)){let n=this.flourT/.46,r=Math.sin(Math.PI*Math.min(1,n*1.25))*this.flourK,i=this.flourS||.6;t.hip[2]+=.08*r,t.hip[1]-=.05*r,t.hipRot[0]+=.14*i*r,t.chest[0]+=.3*i*r,t.head[0]-=.22*i*r,t.chest[1]+=.07*r,e.shielded&&o&&(t.lh[0]+=.1*i*r,t.lh[2]+=.07*r,t.shield[0]+=.5*i*r,t.rh[2]-=.12*r,t.rh[1]+=.1*r,t.blade[2]+=.5*r,t.blade[1]-=.2*r)}if(!l)this.limpOn=!1;else{let i=Em(Math.min(1,e.st/.3)),a=Math.cos(e.yaw),o=Math.sin(e.yaw);rw.copy(this.qChest).invert();for(let r=0;r<2;r++){let s=r===0?-1:1,c=r===0?t.lh:t.rh,l=this.limb[r],u=this.limbV[r];if(nw.set(s*V.shoulderX,V.shoulderY,0).applyMatrix4(this.mChest),!this.limpOn)aw(l,c).applyQuaternion(this.qChest).add(nw),u.set(this.shove.v[0]*2+s*.6,1.2,-this.shove.v[1]*2);else if(n>0){let t=Math.max(-.2,Math.min(.2,e.x-this.lastX)),r=Math.max(-.2,Math.min(.2,e.z-this.lastZ));l.x-=t*a-r*o,l.z-=t*o+r*a;let i=Math.max(1,Math.ceil(n*240)),c=n/i;for(let e=0;e<i;e++){u.y-=9.8*c,u.multiplyScalar(Math.exp(-2.2*c)),l.addScaledVector(u,c),tw.copy(l).sub(nw);let e=tw.length();if(e>ew||e<.22){let t=e>ew?ew:.22;tw.multiplyScalar(1/(e||1)),l.copy(nw).addScaledVector(tw,t);let n=u.dot(tw);e>ew==n>0&&u.addScaledVector(tw,-n)}tw.copy(l).applyMatrix4(this.invChest),tw.y<V.shoulderY&&tw.x*s<.21&&(tw.x=s*.21,l.copy(tw).applyMatrix4(this.mChest)),l.y<.07&&(l.y=.07,u.y<0&&(u.y*=-.15),u.x*=Math.exp(-12*c),u.z*=Math.exp(-12*c))}}tw.copy(l).sub(nw).applyQuaternion(rw),c[0]+=(tw.x-c[0])*i,c[1]+=(tw.y-c[1])*i,c[2]+=(-tw.z-c[2])*i,r===1&&(tw.normalize(),nw.set(0,-.8,0).applyQuaternion(rw),tw.add(nw).normalize(),t.blade[0]+=(tw.x-t.blade[0])*i*.85,t.blade[1]+=(tw.y-t.blade[1])*i*.85,t.blade[2]+=(-tw.z-t.blade[2])*i*.85)}if(this.limpOn=!0,u){let n=Em(Math.min(1,Math.max(0,(e.st-1.15)/.5))),a=Math.sin(r*5.4);t.head[1]+=.26*i,t.chest[1]+=.1*i,t.chest[1]+=.06*n*a,t.hip[1]+=.012*n*a,t.head[1]+=.035*n*Math.sin(r*5.4-.6)}else e.st>.9&&(t.chest[1]+=.035*Math.sin(r*4.6))}this.lastX=e.x,this.lastZ=e.z}rocked(e){if(!CS.on)return;let t=this.hits++%2?-1:1;this.ward.v[0]+=e*18,this.trunk.v[0]+=t*.08*e*21,this.trunk.v[1]-=.16*e*21,this.trunk.v[2]+=t*.06*e*21,this.skull.v[1]-=.14*e*12,this.skull.v[0]-=t*.1*e*12,this.shove.v[1]-=1.1*e}cock=new I;cocked=!1;heft(e,t){let n=this.book.guard,r=this.m.hold?.grip??`shield`,i=r===`shield`||r===`pair`,a=e.weight??1,o=+!!i,s=i?1:.35,c=Math.max(.3,Math.min(1.15,.7+.9*(a-1)))*(e.heavy?1.35:1),l=e.state===`charge`?e.u/.85:e.u;if(l<1){let e=Em(Math.min(1,l/.85));t.hip[2]-=.08*c*e*(i?1:.6),t.hip[1]-=.07*c*e*s,t.hip[0]+=.03*c*e*s,t.chest[0]+=(t.chest[0]-n.chest[0])*.55*c*e*o,t.hipRot[0]+=(t.hipRot[0]-n.hipRot[0])*.4*c*e*o,t.chest[1]-=.06*c*e*o,this.cock.set(t.blade[0],t.blade[1],t.blade[2]),this.cocked=!0;return}if(l>=1&&this.given(e,t,i),l<2){let n=l-1,r=Math.sin(Math.PI*Math.min(1,n*1.1)),a=Math.max(0,1-n*2.5);if(t.hip[2]+=(.12*c*r-.08*c*Math.max(0,1-n*3))*(i?1:.5),t.hip[1]-=(.07*c*a+.05*c*r)*s,t.hip[0]+=.03*c*a*s,t.hipRot[1]+=.12*c*r*o,t.chest[1]+=.12*c*r*o,t.homeL[1]+=.16*c*Em(Math.min(1,n*2.5)),this.cocked&&e.hitU===0&&n<.4){let e=Math.min(.75,.7*c)*(1-n/.4)**2;for(let n=0;n<3;n++)t.blade[n]+=(this.cock.getComponent(n)-t.blade[n])*e*o}return}let u=Math.min(1,l-2),d=1-Em(u);if(dn.on){let r=Math.sign(t.chest[0]-n.chest[0])||1,o=e.hitU===0,s=u<.45?Math.sin(Math.PI*u/.45):0,l=o?u<.2?u/.2:u<.5?1:1-Em((u-.5)/.5):0,d=(Dx.past*(o?1:Dx.landed)*s+Dx.miss*l)*Math.min(1.4,c/.7),f=i&&o?1-Math.min(1,Math.max(.15,Math.min(.85,(a-.8)*1.4))*(e.heavy?1.2:1)*l*1.6):1,p=i?1:Ex;t.chest[0]+=r*d*p*f,t.hipRot[0]+=r*d*Dx.hips*p*f}let f=u<.15?u/.15:u<.5?1:1-Em((u-.5)/.5),p=u>.45?Math.sin(Math.PI*Math.min(1,(u-.45)/.55)):0;if(t.homeL[1]+=.16*c*d,t.hip[2]+=.1*c*d*d,t.hipRot[1]+=.1*c*d*d*o,t.hip[1]-=.05*c*p,t.chest[1]-=.05*c*p*o,e.hitU===0){let r=Math.max(.15,Math.min(.85,(a-.8)*1.4))*(e.heavy?1.2:1);if(i&&(t.blade[1]+=(-.92-t.blade[1])*Math.min(1,r*f),t.rh[1]-=.1*r*f,t.rh[2]+=.06*r*f),t.chest[0]+=(t.chest[0]-n.chest[0])*.25*c*f*o,t.hip[2]+=.06*c*f,t.hipRot[1]+=.08*c*f*o,t.hipRot[2]+=.05*c*f*o,i)for(let e=0;e<3;e++)t.rh[e]+=(t.rh[e]-n.rh[e])*.12*c*f;if(MS.on){let e=t.homeL[1]<t.homeR[1]?t.homeL:t.homeR;e[1]+=.34*Math.min(1,c)*f}}}aimBlade(e){X.copy(this.aimT),this.m.root.worldToLocal(X),X.sub(e);let t=X.length();if(t<1e-4)return;X.divideScalar(t),C_.copy(this.bDir).addScaledVector(X,-this.bDir.dot(X)),C_.lengthSq()<1e-6&&C_.set(0,1,0).addScaledVector(X,-X.y),C_.normalize();let n=this.aimStab?0:Math.asin(Math.min(1,this.aimR/t));S_.copy(X).multiplyScalar(Math.cos(n)).addScaledVector(C_,Math.sin(n)),this.bDir.lerp(S_,Em(this.aimW)).normalize()}giveT=9;giveM=0;give(e){dn.on&&CS.on&&(this.giveT=0,this.giveM=e)}given(e,t,n){let r=this.giveT;if(!dn.on||r>.12)return;let i=this.giveM*(r<.03?r/.03:1-Em((r-.03)/.09));n?(t.rh[2]-=i,t.rh[1]+=.3*i,t.blade[1]+=2.4*i,t.chest[1]-=.8*i):(t.hip[2]-=.6*i,t.hipRot[1]-=.5*i)}hipY=NaN;hipV=0;weigh(e,t,n){if(this.override){this.hipY=NaN;return}if(YC.has(e.state)&&!this.cine&&(e.state!==`attack`||e.clip!==`gkick`)&&e.clip!==`buckle`){let e=(e,t)=>t*Math.tanh(e/t);t.hip[1]<JC.stand&&(t.hip[1]=JC.stand-e(JC.stand-t.hip[1],JC.low));let n=this.m.hold?.grip,r=!this.bare&&(n===`two`||n===`pole`),i=r?0:t.hipRot[1]+t.chest[1],a=r?0:t.hipRot[2]+t.chest[2];if(Math.abs(i)>1e-4){let n=e(i,i>0?JC.fwd:JC.back)/i;t.hipRot[1]*=n,t.chest[1]*=n}if(Math.abs(a)>1e-4){let n=e(a,JC.side)/a;t.hipRot[2]*=n,t.chest[2]*=n}}if(Number.isNaN(this.hipY))this.hipY=t.hip[1];else if(n>0){let r=e.state===`down`||e.state===`kneel`||e.clip===`buckle`,i=e.clip===`buckle`?Math.min(JC.fall,(this.hipV>0?this.hipV:JC.v0)+JC.g*n):r?JC.fall:JC.sink,a=this.hipY;this.hipY=Math.max(this.hipY-i*n,Math.min(this.hipY+JC.rise*n,t.hip[1])),this.hipV=e.clip===`buckle`&&this.hipY<a-1e-6?(a-this.hipY)/n:0}t.hip[1]=this.hipY}bounceT=9;bounceK=0;bounce(e){this.bounceT=0,this.bounceK=e,CS.on&&(this.recoil.v[1]+=e*7,this.recoil.v[2]+=e*6)}missT=9;missK=0;miss(e){this.missT=0,this.missK=e}parry(){this.parryT=0}dare(e=0){this.dareT=-e}get book(){return this.bare?km.shield:km[this.m.hold?.book??this.m.hold?.grip??`shield`]}bare=!1;detach(e){this.off.add(e)}attachAll(){this.off.clear()}reset(e){this.key=``,this.mc2&&(this.mc2.w=0),this.bare=!e.armed,this.swivel[0]=this.swivel[1]=0,this.out=0,this.fadeT=1,this.drop=0,this.sway=0,this.hipY=NaN,this.hipV=0,this.fixW=0,this.fixOn=!1,this.lagOn=this.limpOn=!1,this.shiver=0,this.flourT=9,bS.on=!1,this.prone=!1;for(let e of[this.trunk,this.skull,this.shove,this.ward,this.recoil])e.p.fill(0),e.v.fill(0);this.pick(e,this.target),Cm(this.pose,this.target),Cm(this.from,this.target),this.key=e.state+`:`+e.clip;for(let t=0;t<2;t++){let n=this.feet[t],r=t===0?this.pose.homeL:this.pose.homeR,i=Math.cos(e.yaw),a=Math.sin(e.yaw),o=r[0],s=-(r[1]+D_);n.x=e.x+o*i+s*a,n.z=e.z-o*a+s*i,n.yaw=e.yaw-r[2],n.planted=!0,n.pitch=0,n.sx=n.x,n.sz=n.z,n.drift=0,n.by=0}this.acc=0,this.rx=e.x,this.rz=e.z,this.ryaw=e.yaw,this.tabF=this.tabB=0,this.rimA[0]=this.rimA[1]=0,Cm(this.work,this.pose),this.tick(e,this.work,e.x,e.z,e.yaw,0,!0),this.keep(),this.slip.length=0,this.maxDrop=0}clear(e,t,n,r=!1){let i=pS(e,this.invChest,this.qChest,Dv.chest,t,n)+pS(e,this.inv,this.m.hips.quaternion,Dv.hips,t,n);oS.set(0,Dv.head[1],0).applyMatrix4(this.mChest);let a=oS.distanceTo(e),o=Dv.head[0]+t+(r?.04:0);if(a<o&&(n.addScaledVector(oS.subVectors(e,oS).normalize(),o-a),i+=o-a),r)for(let r=0;r<4;r++){let a=(r<2?this.m.thigh:this.m.shin)[r%2].position,o=(r<2?this.m.shin:this.m.foot)[r%2].position;fv.subVectors(o,a);let s=Math.max(0,Math.min(1,oS.subVectors(e,a).dot(fv)/fv.lengthSq()));oS.copy(a).addScaledVector(fv,s);let c=oS.distanceTo(e),l=Dv.thigh+t;c<l&&c>1e-4&&(n.addScaledVector(oS.subVectors(e,oS).normalize(),l-c),i+=l-c)}if(r)for(let r of[-1,1]){oS.set(r*(V.shoulderX+.04),V.shoulderY+.04,0).applyMatrix4(this.mChest);let a=oS.distanceTo(e),o=(this.off.has(`pauldrons`)?Dv.shoulder:this.plate)+t;a<o&&(n.addScaledVector(oS.subVectors(e,oS).normalize(),o-a),i+=o-a)}return i}inBody(e,t,n){let r=0;for(let n of[.5,.75,1])r+=this.clear(fv.lerpVectors(e,t,n),kv,dS);for(let e of[.25,.5,.75])r+=this.clear(fv.lerpVectors(t,n,e),kv,dS);return r}raisedSwordArm(e,t,n,r,i){n.set(1,0,-.3).applyQuaternion(this.qChest),qC.set(.45,0,-1).normalize().applyQuaternion(this.qChest);let a=Em(this.acrossW),o=o=>{Q.copy(t).addScaledVector(qC,o).applyMatrix4(this.invChest),Q.x+=a*Math.min(0,.14-Q.x),Q.x+=.06*(1-a),Q.applyMatrix4(this.mChest).sub(e).clampLength(0,.45).add(e),Ev(e,Q,V.upper,V.fore,n,r,i)};if(o(0),this.inBody(e,r,i)+this.clear(i,WC,dS)<1e-4)return;let s=0,c=.34;for(let t=0;t<7;t++){let t=(s+c)/2;o(t),this.inBody(e,r,i)+this.clear(i,WC,dS)<1e-4?c=t:s=t}o(c)}least(e,t,n){Ev(e,t,V.upper,V.fore,n,cS,lS);let r=this.inBody(e,cS,lS);if(uS.copy(t).sub(e).normalize(),r>0){for(let i of aS)if(Ev(e,t,V.upper,V.fore,sS.copy(n).applyAxisAngle(uS,i),cS,lS),r=Math.min(r,this.inBody(e,cS,lS)),r===0)break}return r}wristOf(e,t){rS.copy(t).sub(e).normalize(),rS.addScaledVector(this.bDir,-rS.dot(this.bDir)),rS.lengthSq()<1e-6&&(rS.set(1,0,0).applyQuaternion(this.qChest),rS.addScaledVector(this.bDir,-rS.dot(this.bDir))),rS.normalize()}arm(e,t,n,r,i,a,o){Ev(t,n,V.upper,V.fore,r,a,o);let s=0,c=this.inBody(t,a,o);if(uS.copy(n).sub(t).normalize(),c>0)for(let e of aS){Ev(t,n,V.upper,V.fore,sS.copy(r).applyAxisAngle(uS,e),cS,lS);let i=this.inBody(t,cS,lS);if(i<c-1e-4&&(s=e,c=i,i===0))break}this.swivel[e]+=(s-this.swivel[e])*(i>0?1-Math.exp(-i*14):1),Math.abs(this.swivel[e])>.001&&Ev(t,n,V.upper,V.fore,sS.copy(r).applyAxisAngle(uS,this.swivel[e]),a,o)}override=null;pick(e,t){if(this.override){Cm(t,this.override);return}let n=this.book;switch(e.state){case`free`:{let r=Math.hypot(e.vx,e.vz),i=e.locked?0:Math.min(1,Math.max(0,(r-3.3)/.8)),a=e.armed?n.guard:n.clips.fists.keys[0][1];if(this.mocap||this.cmuGone){this.stand(e,r,i,t);break}i>0?Tm(t,a,n.run,i):Cm(t,a);break}case`charge`:Om(e.armed?this.mocap?g_.mc_heavy:n.clips.heavy:n.clips.hook,e.u,t);break;case`attack`:{let r=e.clip===`quake`?n.clips.sg_cekic?`sg_cekic`:`heavy`:e.clip,i=(this.mocap?g_[yS[r]]:void 0)??(NS.on&&r===`gkick`?n.clips.gkickM:void 0)??n.clips[r]??(e.clip.startsWith(`rp_`)?n.clips.riposte:void 0)??n.clips.l1,a=hx.on&&e===this.accSnap&&e.u===this.accOut[0]&&e.hitU===this.accOut[1],o=a?this.accIn[0]:e.u,s=a?this.accIn[1]:e.hitU;if(ye.on&&CS.on&&e.armed&&!/^(bash|shove|kick|gkick|shoulder|punch|hook)/.test(e.clip)){let t=Ox(e),n=dn.on&&(s>0||this.m.hold?.grip===`two`||this.m.hold?.grip===`pole`)?t+Tx:t;e.u=wx(o,e.touch??.5,t,n),e.hitU=s>0?wx(s,e.touch??.5,t,n):s,this.accSnap=e,this.accIn[0]=o,this.accIn[1]=s,this.accOut[0]=e.u,this.accOut[1]=e.hitU}if(De.on&&(e.hitKind===1||e.hitKind===3)&&e.hitU>0&&e.u>e.hitU&&e.armed)Om(i,e.u,t);else if(e.hitU>0&&e.u>e.hitU){let n=e.hitKind===2?.26:e.hitKind===3?xS:.1;e.u<2?Om(i,e.hitU-n*Math.sin((e.u-e.hitU)/(2-e.hitU)*Math.PI*.5),t):(Om(i,e.hitU-n,this.reb),Tm(t,this.reb,i.keys[i.keys.length-1][1],Em(Math.min(1,e.u-2))))}else Om(i,e.u,t);e.u=o,e.hitU=s;break}case`block`:{if(this.mocap&&e.shielded){Om(g_.mc_block,this.raised?1:Math.min(1,e.st/vS),t);break}let r=e.armed&&!e.shielded&&e.guard?n.clips[`wg_`+e.guard]:void 0;Cm(t,r?r.keys[0][1]:!e.armed&&!e.shielded?n.clips.cover.keys[0][1]:!e.shielded&&this.m.hold?.grip===void 0||!e.shielded&&this.m.hold?.grip===`shield`?n.clips.wblock.keys[0][1]:n.block),r&&this.raisedSwordGuard&&(t.rh[1]+=this.raisedSwordGuard.lift,this.raisedSwordGuard.clearArm&&(t.chest[0]-=.45));break}case`pickup`:Om(n.clips.pickup,e.u,t);break;case`winded`:Om(n.clips.pant,e.u,t);break;case`bind`:{let r=Em(Math.min(1,e.st/.12)),i=Math.sin(e.st*31)*.02,a=oe.on&&(this.m.hold?.grip??`shield`)===`shield`&&!e.shielded&&e.armed?n.clips.fbind:void 0;Cm(t,a?a.keys[0][1]:(this.m.hold?.grip??`shield`)===`shield`&&e.shielded?n.clips.bind.keys[0][1]:n.block),t.hip[2]+=.07*r+i,t.hip[1]-=.05*r,t.hipRot[1]+=.2*r+i,t.chest[1]+=.1*r;break}case`finish`:if(this.mocap){Om(g_.mc_roar,e.u,t),e.u>.85&&Tm(t,t,n.clips.victory.keys[1][1],Em(Math.min(1,(e.u-.85)/.15)));break}if(bS.on){Om(n.clips.victory,Math.min(1,e.u*1.6),t);break}Om(n.clips[`finish_`+(this.m.hold?.grip??`shield`)],e.u,t);break;case`hit`:if(this.react){Cm(t,e.armed?n.guard:n.clips.fists.keys[0][1]),G.on&&Na.on&&this.mc2?.great||Ot(t,this.react,Rt(e.u,this.react.heavy));break}if(this.mocap){let n=this.hitClip===`hitR`||this.hitClip===`hit_left`||this.hitClip===`hit_high`;Om(e.hard?n?g_.mc_hardB:g_.mc_hardA:n?g_.mc_hitB:g_.mc_hitA,e.u,t);break}Om(n.clips[e.hard?this.hitClip.replace(/^hitR?/,`hitHard`):this.hitClip]??n.clips.hit,e.u,t);break;case`stagger`:if(e.clip===`buckle`&&n.clips.buckle){Om(n.clips.buckle,HC(e),t);break}e.u>.8?Tm(t,n.stagger,n.guard,Em((e.u-.8)/.2)):Cm(t,n.stagger);break;case`down`:{if(e.clip===`face`&&(e.cmu??-1)>=0){Cm(t,n.guard);break}let r=e.clip===`knee`;if(NS.on&&(r?n.clips.downKneeM:n.clips.downM)){Om(r?n.clips.downKneeM:n.clips.downM,zC(e),t);break}Om(r?n.clips.downKnee:n.clips.down,e.u,t);break}case`dodge`:Om(e.clip===`rise`?NS.on&&n.clips.riseM||n.clips.rise:n.clips.dodge,e.u,t);break;case`kneel`:{if(this.lieDead){Cm(t,n.clips.fall.keys[n.clips.fall.keys.length-1][1]);break}let r=this.deadAt(e);if(this.deathRec&&e.clip!==`fall`){this.prone?Om(g_.mc_death2,Math.min(1,r/m_),t):Om(g_.mc_death,Math.min(1,r/p_),t);break}CS.on&&e.clip!==`fall`?Om(n.clips.kneel2,Math.min(1,r/1.15),t):Om(e.clip===`fall`?n.clips.fall:n.clips.kneel,Math.min(1,r/.7),t);break}case`victory`:Om(n.clips.victory,Math.min(1,e.st/.5),t);break;case`feat`:if(e.clip===`dare`){Om(n.clips.dare,Math.min(1,e.u*1.1),t);break}if(this.mocap){Om(g_.mc_roar,e.u,t);break}Om(n.clips.victory,Math.min(1,e.u*1.6),t)}if(this.defT<Mv&&e.armed&&(e.state===`block`||e.state===`free`)){let e=n.clips[`wd_`+this.defDir];e&&Om(e,this.defT/Mv,t)}}update(e,t){this.bare=!e.armed,t>0&&(this.fixW=Math.max(0,Math.min(1,this.fixW+(this.fixOn?t:-t)/UC)));let n=this.m;this.time+=t,t>0&&(this.stepDt=t),e.state===`kneel`&&FS.on?this.wasState===`kneel`?this.deadT+=t:(this.deadT=0,this.landed=!1,this.lieDead=this.wasState===`down`||this.wasState!==``&&n.hips.position.y<DC):this.lieDead=!1,this.wasState=e.state;let r=e.state+`:`+e.clip;if(r!==this.key&&(CS.on&&(e.state===`hit`||(e.state===`stagger`||e.state===`kneel`||e.state===`down`)&&this.hitDir)&&this.thrown(this.hitDir,(e.state===`hit`?e.hard?1.25:1.1:e.state===`kneel`?.9:.4)*Math.min(c.on?Fe.most:1.3,this.hitK)),(e.state===`hit`||e.state===`stagger`||e.state===`kneel`||e.state===`down`&&this.hitDir)&&ig(n,e.state===`hit`?e.hard?1.3:1:1.5),this.react=e.state===`hit`?this.reactIn:null,this.reactIn=null,e.state===`hit`&&(this.hitClip=this.hitDir===`left`||this.hitDir===`right`||this.hitDir===`high`||this.hitDir===`thrust`?`hit_`+this.hitDir:this.hits++%2?`hitR`:`hit`),e.state===`kneel`&&(this.prone=PS.on&&(this.hitDir===`high`||this.hitDir===`right`),this.deathRec&&e.clip!==`fall`&&(bS.on=!0)),this.hitDir=``,Cm(this.from,this.pose),this.fadeT=0,this.fadeDur=T_[e.state],this.easeT<.05&&(this.fadeDur=Math.max(this.fadeDur,vx)),MS.on&&e.state===`dodge`&&e.clip===`rise`&&(this.fadeDur=.16),NS.on&&e.state===`down`&&(this.fadeDur=.2),this.lieDead&&(this.fadeDur=kC),this.freshIn&&=(this.fadeDur=0,!1),this.key=r,this.raised=!1),yx.on&&e.state===`block`&&e.armed&&!e.shielded){let t=e.guard??``;this.wardG!==null&&t!==this.wardG&&(Cm(this.from,this.pose),this.fadeT=0,this.fadeDur=Math.max(this.fadeDur,yx.fade)),this.wardG=t}else this.wardG=null;if(this.defT+=t,t>0&&e.state===`free`){let n=this.feet[0],r=this.feet[1],i=Math.hypot(e.vx,e.vz)>.3,a=n.planted?r.planted?i?this.gait<.5?.5:1:-1:.5+.45*r.t:.45*n.t;if(a>=0){let e=a-this.gait;e-=Math.floor(e),e<.6&&(this.gait=(this.gait+Math.min(e,t*(n.planted&&r.planted?1.2:6)))%1)}}this.pick(e,this.target),this.carried||(this.fadeT+=t);let i=this.meetHand>=0?this.meetHand:e.guard?n.hold?.grip===`pair`&&n.offhand&&(e.guard===`left`||e.guard===`thrust`)?0:1:this.pullHand;if(i!==this.pullHand&&(this.pullHand=i,this.pull.set(0,0,0)),this.meetW>0&&e.armed&&!this.raisedSwordGuard?.fixedTarget){let e=i===0?n.offhand:n.sword;if(Mx.set(0,this.meetStrike?Math.max(.15,(n.hold?.at??0)+.15):jv(n.hold),0).applyMatrix4(e.matrixWorld),Nx.set(0,n.hold?.hi??.87,0).applyMatrix4(e.matrixWorld),!this.meetStrike&&this.meetPart){let t=jv(n.hold),r=n.hold?.hi??.87;Mx.set(0,t+(r-t)*this.meetPart[0],0).applyMatrix4(e.matrixWorld),Nx.set(0,t+(r-t)*this.meetPart[1],0).applyMatrix4(e.matrixWorld)}let r=Ix(Mx,Nx,this.meetA,this.meetB,Px,Fx),a=sn.on&&!this.bare&&(n.hold?.grip===`two`||n.hold?.grip===`pole`)?Math.max(0,r-this.meetStand)/(r||1):1;Fx.sub(Px).multiplyScalar(this.meetW*a);let o=t>0?t:c.on&&this.meetStrike?this.stepDt:0;(!this.meetStrike||c.on)&&o>0&&Fx.length()>7*o&&Fx.setLength(7*o),yx.on&&this.paused&&!this.meetStrike&&t<=0&&Fx.set(0,0,0),this.pull.add(Fx);let s=this.meetStrike?this.meetGive:Nv;this.pull.length()>s&&this.pull.setLength(s),this.pull.sub(this.short),this.meetStrike||this.lean.addScaledVector(this.short,.6*this.meetW),this.lean.y=0,this.lean.length()>(Fv.on&&this.sinkOn?Fv.lean:Pv)&&this.lean.setLength(Fv.on&&this.sinkOn?Fv.lean:Pv),Fv.on&&this.sinkOn&&this.mc2&&!this.meetStrike&&t>0&&(this.sink=Math.min(Fv.most,Math.max(0,this.sink-this.short.y*Fv.k*this.meetW)))}else if(this.carried)this.pull.copy(this.pull0).add(this.carryD),this.pull.length()>Nv&&this.pull.setLength(Nv);else{let e=t>0?Math.exp(-t*12):1;this.pull.multiplyScalar(e),this.lean.multiplyScalar(e)}!(this.sinkOn&&this.meetW>0&&e.armed)&&t>0&&(this.sink*=Math.exp(-t*Fv.back)),this.sOn&&e.shielded?t>0&&(Fx.copy(this.sWant).sub(this.sPull),Fx.length()>7*1.6*t&&Fx.setLength(7*1.6*t),this.sPull.add(Fx)):t>0&&this.sPull.multiplyScalar(Math.exp(-t*10)),this.short.set(0,0,0),Tm(this.pose,this.from,this.target,this.fadeDur>0?Em(Math.min(1,this.fadeT/this.fadeDur)):1);let a=this.work;if(Cm(a,this.pose),this.lean.lengthSq()>1e-6&&(Px.copy(this.lean).applyQuaternion(jx.copy(n.root.quaternion).invert()),a.hip[0]+=Px.x,a.hip[2]-=Px.z),this.sink>1e-4&&(a.hip[1]-=this.sink),this.nudge.lengthSq()>1e-10&&(Px.copy(this.nudge).applyQuaternion(jx.copy(n.root.quaternion).invert()),a.hip[0]+=Px.x*Cx,a.hip[1]+=Px.y*Cx,a.hip[2]-=Px.z*Cx),e.limp&&(e.state===`free`||e.state===`block`)){let t=Math.min(1,Math.hypot(e.vx,e.vz)/1.5);a.hipRot[2]+=.07,a.chest[2]-=.05,a.hip[1]-=.02+.05*t*Math.abs(Math.sin(this.time*7))}if(this.parryT>=0&&(this.parryT+=t,Cm(this.tmp,a),Tm(a,this.tmp,this.book.parry,Math.sin(Math.min(1,this.parryT/.3)*Math.PI)),this.parryT>.3&&(this.parryT=-1)),this.dareT>-900){this.dareT+=t;let n=e.state===`free`&&Math.hypot(e.vx,e.vz)<.6&&this.dareT<hS;this.dareW+=((n&&this.dareT>0?1:0)-this.dareW)*Math.min(1,t*10),this.dareT>0&&!n&&this.dareW<.01?(this.dareT=-999,this.dareW=0):this.dareW>.001&&(Om(this.book.clips.dare,Math.max(0,this.dareT)/hS,this.reb),Cm(this.tmp,a),Tm(a,this.tmp,this.reb,this.dareW))}ye.on&&CS.on&&e.armed&&(e.state===`attack`||e.state===`charge`)&&!/^(bash|shove|kick|gkick|shoulder|punch|hook)/.test(e.clip)?this.heft(e,a):this.cocked=!1,this.beatT<bx.secs&&e.armed&&this.beaten(a),this.openT<this.openSecs&&e.armed&&this.opening(a);let o=this.time,s=Math.cos(e.yaw),l=Math.sin(e.yaw),u=Math.hypot(e.vx,e.vz),d=e.vx*s-e.vz*l,f=-e.vx*l-e.vz*s,p=Math.sin(o*1.9);if((e.state===`free`||e.state===`block`||e.state===`charge`)&&(a.chest[1]+=p*.014,a.rh[1]+=p*.006,a.lh[1]+=p*.005,a.hip[1]+=p*.004,a.blade[0]+=Math.sin(o*1.3)*.03,a.off[0]-=Math.sin(o*1.3+1)*.03),e.state===`free`&&u<.4&&!this.mocap){let e=Math.sin(o*.85),t=Math.sin(o*1.9-.6);a.hip[0]+=e*.016,a.hipRot[2]+=e*.022,a.chest[2]-=e*.018,a.hip[1]-=Math.abs(e)*.006,a.chest[1]+=p*.01,a.rh[1]+=t*.007,a.lh[1]+=t*.008,a.head[0]+=Math.sin(o*.47)*.06,a.shield[0]+=Math.sin(o*.7)*.04}if(this.joltT+=t,this.beatT+=t,this.openT+=t,this.bounceT+=t,this.missT+=t,this.giveT+=t,this.aimW=this.aimOn?Math.min(1,this.aimW+t/SS.inS):Math.max(0,this.aimW-t/SS.outS),t>0&&!this.strikeMode&&(this.strikeW=Math.max(0,this.strikeW-t/(Bv.on?Bv.out:zv))),!CS.on&&this.joltT<.5){let t=this.joltK*Math.min(1,this.joltT/.035)*Math.exp(-this.joltT*10);a.hip[2]-=.08*t,a.hip[1]-=.03*t,a.hipRot[1]-=.1*t,a.chest[1]-=.16*t,a.head[1]-=.1*t,e.shielded&&(a.lh[2]-=.12*t,a.lh[1]-=.04*t)}if(this.bounceT<.45&&(e.state===`attack`||e.state===`free`)){let e=this.bounceK*Math.min(1,this.bounceT/.035)*Math.exp(-this.bounceT*9);a.rh[2]-=.2*e,a.rh[1]+=.1*e,a.blade[1]+=.7*e,a.blade[2]-=.3*e,a.chest[0]+=.14*e,a.chest[1]-=.08*e}if(this.missT<.6&&(e.state===`attack`||e.state===`free`)){let e=this.missK*Math.min(1,this.missT/.08)*Math.exp(-this.missT*6);a.hip[2]+=.12*e,a.hip[1]-=.06*e,a.hipRot[1]+=.2*e,a.chest[1]+=.24*e,a.head[1]+=.12*e,a.rh[1]-=.08*e}if(e.state===`stagger`&&e.clip!==`buckle`&&(a.hipRot[2]+=Math.sin(o*5.2)*.1,a.chest[0]+=Math.sin(o*3.4)*.16,a.head[2]+=Math.sin(o*4.1)*.15,a.rh[1]+=Math.sin(o*4.4)*.04,a.hip[0]+=Math.sin(o*2.6)*.03),e.state===`victory`){let e=Math.sin(o*7);a.rh[1]+=e*.035,a.lh[1]+=e*.02,a.hip[1]+=Math.max(0,e)*.02,a.chest[1]-=Math.max(0,e)*.03}if(e.state===`dodge`){let t=NS.on&&e.clip===`rise`?0:MS.on&&e.clip===`rise`?Em(Math.min(1,Math.max(0,(e.u-.45)/.3))):1;a.hipRot[1]+=(.1+e.dodgeF*.32-a.hipRot[1])*t,a.hipRot[2]+=e.dodgeR*.4*t,a.chest[2]+=e.dodgeR*.15*t}let m=Math.max(-1,Math.min(1,f/4.5)),h=Math.max(-1,Math.min(1,d/4.5));if(a.hipRot[1]+=m*.1,a.hipRot[2]+=h*.1,a.chest[1]+=m*.05,this.floor=e.state===`kneel`&&(FS.on||this.mocap&&e.clip!==`fall`)?OC:-9,NS.on&&(e.state===`down`||e.state===`attack`&&e.clip===`gkick`||e.state===`dodge`&&e.clip===`rise`)&&(this.floor=Math.max(this.floor,IC)),this.cine&&this.cineK>0)for(let e in this.cine){let t=this.cine[e],n=a[e];for(let e=0;e<3;e++)n[e]+=(t[e]-n[e])*this.cineK}if(CS.on&&this.phys(e,a,t),MS.on&&this.weigh(e,a,t),FS.on&&e.state===`kneel`&&(!this.landed&&V.hipY+a.hip[1]<=.29&&(this.landed=!0,this.landX=a.hip[0],this.landZ=a.hip[2]),this.landed&&(a.hip[0]=this.landX+(a.hip[0]-this.landX)*AC,a.hip[2]=this.landZ+(a.hip[2]-this.landZ)*AC)),n.root.position.set(e.x,0,e.z),n.root.rotation.y=e.yaw,t>0){this.acc+=t;let n=Math.min(48,Math.floor(this.acc/w_));for(let r=1;r<=n;r++){let n=Math.max(0,Math.min(1,1-(this.acc-r*w_)/t));this.keep(),this.tick(e,a,this.rx+(e.x-this.rx)*n,this.rz+(e.z-this.rz)*n,this.ryaw+ow(e.yaw-this.ryaw)*n,w_,!1)}this.acc-=n*w_,this.acc>w_&&(this.acc=0)}this.rx=e.x,this.rz=e.z,this.ryaw=e.yaw;let g=Math.min(1,this.acc/w_),_=this.odrop+(this.drop-this.odrop)*g,v=this.osway+(this.sway-this.osway)*g;n.hips.position.set(a.hip[0]+v,Math.max(this.floor,V.hipY+a.hip[1]-_),-a.hip[2]),n.hips.rotation.set(-a.hipRot[1],-a.hipRot[0],-a.hipRot[2]),n.hips.updateMatrix();let y=Fd.on&&a.kick[1]>.004&&this.kickPlan(e,a,s,l);y||(this.kSlide=0,this.kThrust=0),this.inv.copy(n.hips.matrix).invert();let b=this.ball,x=this.ankle,S=[0,0],C=[0,0],w=0;for(let t=0;t<2;t++){let r=this.feet[t],i=r.ox+(r.x-r.ox)*g,o=r.oz+(r.z-r.oz)*g,c=i-e.x,u=o-e.z;if(b[t].set(c*s-u*l,r.oby+(r.by-r.oby)*g,c*l+u*s),S[t]=r.oyaw+ow(r.yaw-r.oyaw)*g-e.yaw,C[t]=r.opitch+(r.pitch-r.opitch)*g,t===1&&a.kick[1]>.004&&(w=Em(Math.min(1,a.kick[1]/.25)),y?(Y_.setFromEuler(Q_.set(-C[1],S[1],0)),b[1].lerp(this.kBall,w),Y_.slerp(this.kQ,w),S[1]=0,C[1]=0):(b[1].x+=(a.kick[0]-b[1].x)*w,b[1].y+=(a.kick[1]-b[1].y)*w,b[1].z+=(-a.kick[2]-b[1].z)*w,S[1]*=1-w,C[1]+=(-.75-C[1])*w)),this.floor>-9){let e=1;gv.on&&(hv.set((t===0?-1:1)*V.hipX,-V.hipDrop,0).applyMatrix4(n.hips.matrix),e=Em(Math.min(1,Math.max(0,(Math.hypot(b[t].x-hv.x,b[t].z-hv.z)-.55)/.25))));let r=a.hipRot[1],i=e*Em(Math.min(1,Math.max(0,(Math.abs(r)-.75)/.5)));i>0&&(C[t]+=((r>0?2.6:-1.25)-C[t])*i,b[t].y+=((r>0?.08:.17)-b[t].y)*i,S[t]*=1-i)}t===1&&y&&w>0?x[1].copy(A_).applyQuaternion(Y_).add(b[1]):mS(b[t],S[t],C[t],x[t])}let T=0;for(let e=0;e<2;e++){if(!this.feet[e].planted||e===1&&w>0)continue;Z.set((e===0?-1:1)*V.hipX,-V.hipDrop,0).applyMatrix4(n.hips.matrix);let t=Z.y-x[e].y,r=Math.hypot(Z.x-x[e].x,Z.z-x[e].z),i=O_*.998;T=Math.max(T,r<i?t-Math.sqrt(i*i-r*r):.3)}T>0&&(n.hips.position.y=Math.max(this.floor,n.hips.position.y-Math.min(.3,T)),n.hips.updateMatrix(),this.maxDrop=Math.max(this.maxDrop,_+Math.min(.3,T))),this.inv.copy(n.hips.matrix).invert();let E=this.floor>-9&&gv.on?Em(Math.min(1,Math.max(0,(Math.abs(a.hipRot[1])-.5)/.4))):0;E>0&&pv.set(0,0,-1).applyQuaternion(n.hips.quaternion);let D=0,O=0;for(let t=0;t<2;t++){let r=this.feet[t],i=t===0?-1:1;if(Z.set(i*V.hipX,-V.hipDrop,0).applyMatrix4(n.hips.matrix),yv.set(-Math.sin(S[t])*.6+i*.14,.05,-Math.cos(S[t])*.6-.4),E>0&&yv.lerp(mv.copy(pv).addScaledVector(hv.set(i*.14,0,0).applyQuaternion(n.hips.quaternion),1),E),t===1&&y&&w>0&&yv.set(.08,.5*w+.05,-1),Ev(Z,x[t],V.thigh,V.shin,yv,_v,vv),Q.copy(vv).sub(x[t]),b[t].add(Q),n.thigh[t].position.copy(Z),Sv(n.thigh[t].quaternion,iv.copy(_v).sub(Z),yv),n.shin[t].position.copy(_v),Sv(n.shin[t].quaternion,iv.copy(vv).sub(_v),yv),n.foot[t].position.copy(b[t]),t===1&&y&&w>0?n.foot[1].quaternion.copy(Y_):n.foot[t].rotation.set(-C[t],S[t],0),r.planted&&!(t===1&&w>0)){let n=e.x+b[t].x*s+b[t].z*l,i=e.z-b[t].x*l+b[t].z*s;r.drift=Math.max(r.drift,Math.hypot(n-r.sx,i-r.sz))}Q.copy(_v).applyMatrix4(this.inv);let a=Q.y+V.hipDrop,o=Q.z;Q.x-=i*V.hipX,Q.y-=V.flapUp-V.hipDrop,Q.z>0&&(Q.z*=.2),Sv(n.flap[t].quaternion,Q,iv.set(0,0,-1));let c=Math.atan2(-o,-a);this.thighA[t]=c,t===0?(D=c,O=-c):(D=Math.max(D,c),O=Math.max(O,-c))}let k=t>0?1-Math.exp(-t*16):1;if(this.tabF+=(Math.max(0,Math.min(1.5,D))*.82-this.tabF)*k,this.tabB+=(Math.max(0,Math.min(1.3,O))*.9-this.tabB)*k,n.tabF.rotation.x=this.tabF,n.tabB.rotation.x=-this.tabB,n.rim)for(let e=0;e<2;e++)this.rimA[e]+=(Math.max(0,Math.min(b_,this.thighA[e])-v_)*y_-this.rimA[e])*k,n.rim[e].rotation.x=this.rimA[e];n.chest.rotation.set(-a.chest[1],-a.chest[0],-a.chest[2]),n.chest.updateMatrix(),n.head.rotation.set(-a.head[1]+(a.hipRot[1]+a.chest[1])*.55,-a.head[0]+(a.hipRot[0]+a.chest[0])*.85,-a.head[2]+(a.hipRot[2]+a.chest[2])*.5),this.mChest.multiplyMatrices(n.hips.matrix,n.chest.matrix),this.qChest.setFromRotationMatrix(this.mChest),xv.set(0,0,-1).applyQuaternion(this.qChest);let ee=n.hold,te=ee?.grip??`shield`,A=(te===`two`||te===`pole`)&&!this.bare,j=ee?.at??0;this.invChest.copy(this.mChest).invert();let M=j;for(let r=0;r<2;r++){let i=1-r,o=i===0?-1:1,s=i===0?a.lh:a.rh,c=i===1&&!!this.raisedSwordGuard?.clearArm,l=c?(.04+.015*(1-Em(this.acrossW)))*Em(Math.min(1,this.fadeT/yx.fade)):0;bv.set(o*V.shoulderX+l,V.shoulderY,-.5*l).applyMatrix4(this.mChest),i===0&&A?Z.copy(this.rHand).addScaledVector(this.bDir,M):aw(Z,s).applyQuaternion(this.qChest).add(bv);let u=i===this.pullHand&&(i===1||!A)&&this.pull.lengthSq()>1e-8;if(u&&(Z.add(Ax.copy(this.pull).applyQuaternion(jx.copy(n.root.quaternion).invert())),kx.copy(Z)),i===this.nudgeHand&&(i===1||!A)&&this.nudge.lengthSq()>1e-10&&(Z.add(Ax.copy(this.nudge).multiplyScalar(.5).applyQuaternion(jx.copy(n.root.quaternion).invert())),u&&kx.copy(Z)),i===0&&!A&&this.sPull.lengthSq()>1e-8&&Z.add(Ax.copy(this.sPull).applyQuaternion(jx.copy(n.root.quaternion).invert())),i===1){aw(this.bDir,a.blade).applyQuaternion(this.qChest).normalize();{let e=!A&&!this.bare&&this.pullHand===1&&this.acrossOn&&this.meetW>0&&!this.meetStrike?Math.min(1,this.meetW):0;if(t>0&&(this.acrossW+=Math.max(-t/Rv,Math.min(t/Rv,e-this.acrossW))),this.acrossW>.001&&!A&&!this.bare&&(X.copy(this.acrossDir).applyQuaternion(jx.copy(n.root.quaternion).invert()),this.bDir.lerp(X,Lv*Em(this.acrossW)).normalize(),this.raisedSwordGuard&&this.meetPart&&this.meetW>0)){let e=jv(ee),t=e+((ee?.hi??.87)-e)*(this.meetPart[0]+this.meetPart[1])*.5;n.root.worldToLocal(X.lerpVectors(this.meetA,this.meetB,.5)),X.addScaledVector(this.bDir,-t),X.y=Math.max(X.y,this.raisedSwordGuard.minHand),Z.lerp(X,Em(this.acrossW))}}if(A&&sn.on&&this.meetW>0&&!this.meetStrike&&(X.copy(this.meetB).sub(this.meetA).applyQuaternion(jx.copy(n.root.quaternion).invert()),X.lengthSq()>1e-8)){X.normalize(),C_.copy(this.bDir).addScaledVector(X,-this.bDir.dot(X));let e=C_.length();e<.5&&(S_.set(0,1,0).cross(X),S_.lengthSq()<1e-6&&S_.set(1,0,0),S_.normalize(),S_.dot(this.bDir)<0&&S_.negate(),S_.multiplyScalar(1-__.up),S_.y+=__.up,S_.addScaledVector(X,-S_.dot(X)).normalize(),e>1e-6?C_.divideScalar(e):C_.copy(S_),C_.lerp(S_,1-e/.5)),C_.lengthSq()>1e-8&&this.bDir.lerp(C_.normalize(),__.k*Math.min(1,this.meetW)).normalize()}if(A&&this.fixW>0){let e=Em(Math.min(1,this.fixW));Z.lerp(this.fixL,e),this.bDir.lerp(this.fixD,e).normalize()}if(this.aimW>0&&!this.bare&&this.aimBlade(Z),(this.strikeMode||this.strikeW>.001)&&!A&&!this.bare){X.copy(this.strikeT),n.root.worldToLocal(X),X.sub(Z);let r=X.length(),i=Math.max(0,Math.min(1,(this.strikeFar-r)/(this.strikeFar-this.strikeNear))),a=this.strikeMode===2?1:this.strikeMode===1?Math.max(this.strikeW,i*i*(3-2*i)):0;t>0&&this.strikeMode&&(this.strikeW=a);let o=this.strikeMode?a:this.strikeW;t>0&&this.strikeMode===2&&(this.strikeD=r,this.strikeB=1);let s=!1;if($.on&&this.strikeMode===1&&this.strikeMeet>1.02&&r>.01&&!e.heavy){let r=Math.min($.sweepU0,this.strikeMeet-.15);if(e.u>=r&&this.sweepFrom.lengthSq()>.5&&(C_.copy(this.strikeG).applyQuaternion(jx.copy(n.root.quaternion).invert()),X.addScaledVector(C_,-X.dot(C_)*this.strikeSq),X.lengthSq()>1e-4)){X.normalize();let i=$.sweepAt1,a=Math.max(0,Math.min(1,(e.u-r)/Math.max(.001,1-r))),o=Math.max(0,Math.min(1,(e.u-1)/Math.max(.001,this.strikeMeet-1))),c=e.u<=1?i*a*a*(3-2*a):i+(1-i)*o,l=Wv(e.clip);Kv(bv,Z,this.qChest,this.sweepFrom,this.bDir,!1),l?Gv(this.bDir,X,c,l):Vv(this.bDir,X,c),this.pivotOnGuard(n,C_,t,c),t>0&&(Kv(bv,Z,this.qChest,X,this.strikeDir,!0),this.strikeFace=1),s=!0}}if(!s){if(!this.strikeMode&&Bv.on){let e=$.on?Math.max(0,Math.min(1,1-(r-this.strikeD)/$.backSpan)):1;$.on&&(e=Math.max(Math.min(e,this.strikeB),this.strikeB-(t>0?t:0)*$.backRate),t>0&&(this.strikeB=e));let i=o*e*e*(3-2*e);$.on&&this.pivotTh!==0&&this.pivotOnGuard(n,C_.copy(this.strikeG).applyQuaternion(jx.copy(n.root.quaternion).invert()),t,-1),i>.001&&this.strikeDir.lengthSq()>.5&&Vv(this.bDir,Kv(bv,Z,this.qChest,this.strikeDir,C_,!1),i)}else if(r>.01&&o>.001&&(C_.copy(this.strikeG).applyQuaternion(jx.copy(n.root.quaternion).invert()),X.addScaledVector(C_,-X.dot(C_)*this.strikeSq),X.lengthSq()>1e-4)){X.normalize();let r=o,i=this.strikeMode===2?1:-1;if($.on&&this.strikeMode===1&&!e.heavy){let e=Math.max(0,Math.min(1,(this.bDir.dot(X)-$.faceFrom)/($.faceTo-$.faceFrom))),n=e*e*(3-2*e);t>0&&(this.strikeFace=Math.max(this.strikeFace,Math.min(n,this.strikeFace+t*$.faceRate))),r=o*(t>0?this.strikeFace:Math.max(this.strikeFace,n))}Bv.on?Vv(this.bDir,X,r):this.bDir.lerp(X,r).normalize(),$.on&&this.pivotOnGuard(n,C_,t,i),t>0&&Kv(bv,Z,this.qChest,$.on&&this.strikeMode===2?this.bDir:X,this.strikeDir,!0)}}}if(t>0&&this.strikeMode!==1&&(this.strikeFace=0),t>0&&this.strikeMode!==2&&(this.pivotWas=!1),$.on&&!A&&!this.bare&&(e.state===`free`||e.state===`attack`&&!e.heavy&&e.u<$.coneU)){n.chest.getWorldPosition(Nb),n.root.worldToLocal(Nb),Nb.sub(Z);let e=Nb.length();if(e>.05){Nb.divideScalar(e);let r=Math.asin(Math.min(.95,$.coneR/e)),i=this.bDir.dot(Nb);Pb.copy(this.bDir).addScaledVector(Nb,-i);let a=Pb.length(),o=i>Math.cos(r);if(!this.coneOn&&o&&this.coneHas&&(this.coneSide.copy(this.conePrev).addScaledVector(Nb,-this.conePrev.dot(Nb)),this.coneSide.lengthSq()<1e-6&&this.coneSide.copy(a>1e-4?Pb:Fb.set(0,1,0).addScaledVector(Nb,-Nb.y)),this.coneSide.normalize(),this.coneOn=!0),this.coneOn){this.coneSide.addScaledVector(Nb,-this.coneSide.dot(Nb)),this.coneSide.lengthSq()<1e-6&&this.coneSide.set(0,1,0).addScaledVector(Nb,-Nb.y),this.coneSide.normalize(),a>1e-4?Pb.divideScalar(a):Pb.copy(this.coneSide);let e=Math.atan2(Fb.crossVectors(this.coneSide,Pb).dot(Nb),this.coneSide.dot(Pb));if(this.foeChest.y>-50&&(kb.copy(this.foeChest),n.root.worldToLocal(kb),kb.sub(Z),kb.addScaledVector(Nb,-kb.dot(Nb)),kb.lengthSq()>1e-6)){let t=e-Math.sign(e)*2*Math.PI,n=e=>Fb.copy(this.coneSide).applyQuaternion(Ib.setFromAxisAngle(Nb,e/2)).dot(kb);Math.abs(e)>.3&&n(t)>n(e)&&(e=t)}let s=t>0?Math.max(-$.coneRate*t,Math.min($.coneRate*t,e)):0;s&&this.coneSide.applyQuaternion(Ib.setFromAxisAngle(Nb,s)).normalize();let c=Math.abs(e-s);if(!o&&c<.05)t>0&&(this.coneOn=!1);else{let e=Math.max(Math.acos(Math.max(-1,Math.min(1,i))),r);this.bDir.copy(Nb).multiplyScalar(Math.cos(e)).addScaledVector(this.coneSide,Math.sin(e)).normalize()}}}t>0&&(this.conePrev.copy(this.bDir),this.coneHas=!0)}else t>0&&(this.coneOn=!1,this.coneHas=!1);if(t>0&&$.on&&!A&&!this.bare&&!(this.strikeMode===1&&this.strikeMeet>1.02&&!e.heavy&&e.u>=Math.min($.sweepU0,this.strikeMeet-.15))&&Kv(bv,Z,this.qChest,this.bDir,this.sweepFrom,!0),A){iv.set(-V.shoulderX,V.shoulderY,0).applyMatrix4(this.mChest);let e=(V.upper+V.fore)*.97,n=ee.lo,r=ee.hi;for(let t=0;t<3;t++){Q.copy(Z).sub(bv);let t=Q.length();if(t>e&&Z.addScaledVector(Q,-(t-e)/t),M=j,j>iS)for(;M>iS&&Q.copy(Z).addScaledVector(this.bDir,M).distanceTo(iv)>e;)M-=.02;Q.copy(Z).addScaledVector(this.bDir,M).sub(iv);let i=Q.length();i>e&&Z.addScaledVector(Q,-(i-e)/i);let a=0;for(let e=n;e<=r;e+=.06){let t=this.clear(Q.copy(Z).addScaledVector(this.bDir,e),Ov,dS.set(0,0,0),!0);t>a&&(a=t,fS.copy(dS))}if(a===0)break;Z.add(fS)}let i=()=>{Q.copy(Z).sub(bv);let t=Q.length();if(t>e&&Z.addScaledVector(Q,-(t-e)/t),M=j,j>iS)for(;M>iS&&Q.copy(Z).addScaledVector(this.bDir,M).distanceTo(iv)>e;)M-=.02;Q.copy(Z).addScaledVector(this.bDir,M).sub(iv);let n=Q.length();n>e&&Z.addScaledVector(Q,-(n-e)/n)};Lx.copy(Z);let o=0,s=1/0,c=0;for(let e of Av){Z.copy(Lx).addScaledVector(xv,e),i(),aw(yv,a.rElb).applyQuaternion(this.qChest);let t=this.least(bv,Z,yv);if(aw(yv,a.lElb).applyQuaternion(this.qChest),t+=this.least(iv,Q.copy(Z).addScaledVector(this.bDir,M),yv),e===0&&(c=t),t<s-1e-4&&(e===0||t<c*.5)&&(s=t,o=e),t<.004)break}this.out+=(o-this.out)*(t>0?1-Math.exp(-t*20):1),Z.copy(Lx).addScaledVector(xv,this.out),i();let l=0;for(let e=n;e<=r;e+=.06){let t=this.clear(Q.copy(Z).addScaledVector(this.bDir,e),Ov,dS.set(0,0,0),!0);t>l&&(l=t,fS.copy(dS))}l>0&&Z.add(fS)}}if(!A&&(te!==`pair`||Be.on)&&!e.shielded&&R.on&&this.clear(Z,te===`pair`?GC:WC,dS.set(0,0,0))>0&&Z.add(dS),this.fixW>0&&!A){let t=Em(Math.min(1,this.fixW));i===1?(Z.lerp(this.fixL,t),this.bDir.lerp(this.fixD,t).normalize()):!e.shielded&&te!==`pair`&&Z.lerp(Q.copy(this.rHand).addScaledVector(this.bDir,-.1),t)}aw(yv,i===0?a.lElb:a.rElb).applyQuaternion(this.qChest),this.fixW>0&&!A&&R.on&&yv.lerp(qC.set(o*KC[0],KC[1],KC[2]).applyQuaternion(this.qChest),Em(Math.min(1,this.fixW))).normalize();let d=0;if(A&&te===`pole`&&i===1){let e=(V.upper+V.fore)*.995;(t=>{Ev(bv,Z,V.upper,V.fore,yv,_v,vv);for(let n=0;n<3;n++){this.wristOf(_v,vv);let r=Math.abs(Q.copy(vv).sub(_v).normalize().dot(this.bDir)),i=Math.max(0,Math.min(1,(r-.3)/.4));for(d=t*i*i*(3-2*i);d>0&&nS.copy(Z).addScaledVector(rS,-d).distanceTo(bv)>e;d=Math.max(0,d-.01));nS.copy(Z).addScaledVector(rS,-d),n<2&&Ev(bv,nS,V.upper,V.fore,yv,_v,vv)}})(tS),this.arm(i,bv,nS,yv,t,_v,vv);let n=this.inBody(bv,_v,vv);cS.copy(_v),lS.copy(vv);for(let e=0;e<2;e++)this.wristOf(_v,vv),nS.copy(Z).addScaledVector(rS,-d),uS.copy(nS).sub(bv).normalize(),Ev(bv,nS,V.upper,V.fore,sS.copy(yv).applyAxisAngle(uS,this.swivel[i]),_v,vv);this.inBody(bv,_v,vv)>n+1e-4&&(_v.copy(cS),vv.copy(lS),nS.set(1e9,0,0))}else A?this.arm(i,bv,Z,yv,t,_v,vv):c?(this.raisedSwordArm(bv,Z,yv,_v,vv),!this.raisedSwordGuard?.fixedTarget&&this.acrossW>.001&&this.meetPart&&this.meetW>0&&(n.root.worldToLocal(X.lerpVectors(this.meetA,this.meetB,.5)),X.sub(vv),X.y>0&&X.lengthSq()>1e-6&&this.bDir.lerp(X.normalize(),Em(this.acrossW)).normalize())):Ev(bv,Z,V.upper,V.fore,yv,_v,vv);if(n.upper[i].position.copy(bv),Sv(n.upper[i].quaternion,iv.copy(_v).sub(bv),xv),n.fore[i].position.copy(_v),Q.copy(vv).sub(_v).normalize(),Sv(n.fore[i].quaternion,Q,xv),n.hand[i].position.copy(vv),A&&te===`pole`&&i===1&&(vv.distanceTo(nS)<.004?n.hand[i].position.copy(Z):(this.wristOf(_v,vv),n.hand[i].position.addScaledVector(rS,d))),u&&this.short.copy(kx).sub(n.hand[i].position).applyQuaternion(n.root.quaternion),i===1?(Cv(n.hand[1].quaternion,this.bDir,Q),this.rHand.copy(n.hand[1].position)):(this.off.has(`shield`)||(aw(iv,a.shield).applyQuaternion(this.qChest).normalize(),wv(n.shield.quaternion,iv,Q),n.shield.position.copy(_v).addScaledVector(Q,V.fore*.62).addScaledVector(iv,.07)),te===`shield`?n.hand[0].quaternion.copy(n.fore[0].quaternion):(te===`pair`?aw(iv,a.off).applyQuaternion(this.qChest):iv.copy(this.bDir),Tv(n.hand[0].quaternion,iv,Q))),n.hair&&(n.hair.visible=this.off.has(`helmet`)||!!n.bareHead),n.shirt&&i===0){let e=n.shirt.open||this.off.has(`chest`);for(let t of n.shirt.loose)t.visible=e;for(let t of n.shirt.fit)t.visible=!e}this.off.has(`pauldrons`)||(n.pauldron[i].position.set(o*(V.shoulderX+.012)+l,V.shoulderY+.03,-.5*l).applyMatrix4(this.mChest),n.pauldron[i].quaternion.copy(this.qChest).slerp(dv.copy(n.upper[i].quaternion),.3))}let ne=0;if(this.mc2&&_S.on){if(this.armPlan&&e.state===`attack`&&e.armed&&!this.bare){let n=Math.max(0,Math.min(1,(e.u-_S.from)/(_S.to-_S.from))),r=n*n*(3-2*n);ne=t>0?Math.min(r,this.armKeep+t/_S.in):r}else ne=t>0?Math.max(0,this.armKeep-t/_S.out):this.armKeep;t>0&&(this.armKeep=ne)}if(this.mc2&&(this.mc2.own=ne),this.mc2&&(this.mc2.great=ko.on&&!this.bare&&this.m.hold?.book===`great`),this.mc2&&(this.cmuBare(e)||this.mocap||this.fistRec(e)||this.mc2.great)&&!Na.paused&&(this.mc2.apply({state:e.state,clip:e.clip,u:e.u,hitU:e.hitU,st:e.state===`kneel`?this.deadAt(e):e.st,touch:e.touch,hitDir:this.hitDir,prone:this.prone,lie:this.lieDead,shielded:e.shielded,armed:e.armed,x:n.root.position.x,z:n.root.position.z,yaw:e.yaw,hard:e.hard,aw:e.aw??0,aa:e.aa??0,ar:e.ar??0,cmu:e.cmu??-1,react:this.react},t,this.foe,this.off.has(`shield`),this.off.has(`pauldrons`)),Yy.on&&this.foe?.gs&&this.foe.gsAim===`high`&&this.foe.shield&&!this.mc2.great&&this.mc2.w>0&&this.mc2.meetAt>0?eb(n,this.mc2,this.foe.shield,this.foe.x,this.foe.z,this.haK,t):this.haK.k=0,tb.on&&this.foe?.gs&&this.foe.gsAim===`thrust`&&this.foe.shield&&!this.mc2.great&&this.mc2.w>0&&this.mc2.meetAt>0?nb(n,this.mc2,this.foe.shield,this.taK,t):this.taK.k=0,G.on&&this.mc2.great&&this.mc2.w>0&&(this.mc2.now===`gsblk`||this.mc2.now===`gsblkI`||this.mc2.now===`gsimp`)?(Ay(n,this.mc2,this.gsM,t,this.foe?.x??0,this.foe?.z??0,!1),Ay(n,this.mc2,this.gsM,t,this.foe?.x??0,this.foe?.z??0,!0)):(this.gsM.on=!1,this.gsM.k=0,this.gsM.pk=0,this.gsM.fine.set(0,0,0),this.gsM.tr=-1),_y.on&&this.mc2.great&&this.mc2.w>0&&this.mc2.now.startsWith(`gs`)?vb(n,this.mc2,this.goSt,t):(this.goSt.t.set(0,0,0),this.goSt.q.identity()),yy.spotLate&&this.gsM.on&&this.gsM.pk>.5&&this.gsM.sh!=null&&((this.gsM.aim||this.gsM.last)===`right`||By.on&&(this.gsM.aim||this.gsM.last)===`high`)&&this.mc2.great&&this.mc2.w>0&&this.mc2.now.startsWith(`gs`))){n.sword.updateWorldMatrix(!0,!1);let e=n.hold?.hi??1.3,t=this.gsM.spot.set(0,.14+(e-.14)*this.gsM.sh,0).applyMatrix4(n.sword.matrixWorld),r=(this.foe?.x??t.x)-t.x,i=(this.foe?.z??t.z)-t.z,a=Math.hypot(r,i),o=(this.gsM.aim||this.gsM.last)===`high`?yy.spotOffHi:this.gsM.close?yy.spotOff:yy.spotOffBack;a>.001&&(t.x+=r/a*o,t.z+=i/a*o)}if(IS.on&&this.mc2?.now.startsWith(`cmu`)&&this.mc2.w>0&&EC(n,this.mc2.w),gv.on&&(e.state===`down`||e.state===`kneel`)&&wC(n),this.shakeShield(t),e.shielded&&!this.off.has(`shield`)&&(e.state===`down`||this.mc2?.now.startsWith(`cmu`)||Math.abs(this.sTurn)>.001)?this.shieldUp(e.state===`down`||!!this.mc2?.now.startsWith(`cmu`),t):this.sTurn=0,this.kicK=-1,this.kicHand=-1,$.on&&e.armed&&!this.bare&&n.hold?.grip!==`two`&&n.hold?.grip!==`pole`&&e.state!==`down`&&!this.override){let e=n.sword.parent,r=-1;for(;e&&r<0;)r=n.hand.indexOf(e),e=e.parent;this.kicHand=r,this.kicHold&&(this.kic.arm.identity(),this.kic.wrist.identity(),r=-1),r>=0&&mx(n,r,this.kic,t),this.kicK=r}let re=n.glint,ie=re.material;ie.opacity=e.warn,re.scale.setScalar(.01+e.warn*(e.heavy?.75:.45)*(.85+.15*Math.sin(o*40))),ie.color.setHex(e.heavy?16747068:16777215),t>0&&ag(n,t,this.off.has(`chest`))}keep(){for(let e of this.feet)e.ox=e.x,e.oz=e.z,e.oyaw=e.yaw,e.oby=e.by,e.opitch=e.pitch;this.odrop=this.drop,this.osway=this.sway}tick(e,t,n,r,i,a,o){let s=this.m,c=Math.cos(i),l=Math.sin(i),u=Math.hypot(e.vx,e.vz),d=e.vx*c-e.vz*l,f=.3-.1*Math.min(1,u/4.5),p=u>.01?e.vx/u:0,m=u>.01?e.vz/u:0,h=u>.01?Math.abs(d)/u:0,g=TS.on&&e.state===`block`,_=Math.min(.42,u*f*.62)*(1-.28*h)*(g?TS.len:1),v=[t.homeL,t.homeR],y=[0,0],b=[0,0],x=[0,0],S=[0,0],C=[0,0],w=[0,0],T=e.air>0,E=-1;for(let e=0;e<2;e++){let t=v[e],a=t[0],o=-(t[1]+D_);y[e]=n+a*c+o*l,b[e]=r-a*l+o*c,x[e]=i-t[2];let s=this.feet[e];if(!s.planted){E=e;continue}let d=s.x-y[e],f=s.z-b[e],h=Math.hypot(d,f),g=Math.abs(ow(s.yaw-x[e])),T=-(d*p+f*m);S[e]=(u>.35?Math.max(T/Math.max(_,.1),h/.5):h/.13)+g/.7,C[e]=T,w[e]=h}let D=(e,t,n)=>{let r=this.feet[e];this.slip.push(r.drift),r.planted=!1,r.fx=r.x,r.fz=r.z,r.fyaw=r.yaw,r.t=0,r.liftPitch=r.pitch,r.dur=t,r.h=n,E=e},O=(u>.35?f:.24)*(g?TS.dur:1),k=Math.min(.2,.055+.03*u)*(g?TS.lift:1),ee=this.need[0]>this.need[1]?0:1;if(NS.on&&(e.state===`down`||e.state===`attack`&&e.clip===`gkick`||e.state===`dodge`&&e.clip===`rise`&&e.u<LC))for(let e=0;e<2;e++){let t=this.feet[e];t.planted||(t.planted=!0,t.t=1,t.by=0),t.x+=(y[e]-t.x)*1,t.z+=(b[e]-t.z)*1,t.yaw+=ow(x[e]-t.yaw)*1,t.sx=t.x,t.sz=t.z,t.drift=0}else if(T)for(let t=0;t<2;t++)this.feet[t].planted&&D(t,Math.max(.05,e.air),e.state===`dodge`?.2:.12);else if(E<0&&this.need[ee]>.004&&w[ee]>.1)D(ee,Math.min(O,.2),k);else if(E>=0&&this.feet[1-E].planted&&this.need[1-E]>.05)D(1-E,Math.min(O,.18),k);else if(E<0){let e=S[0]>S[1]+.02||Math.abs(S[0]-S[1])<=.02&&this.lastLanded===1?0:1;(S[e]>=1||u>.35&&C[0]>.07&&C[1]>.07)&&D(e,O,k)}else{let e=1-E;this.feet[e].planted&&(u>3.2&&S[e]>=1.3||w[e]>.52)&&D(e,O,k)}for(let t=0;t<2;t++){let n=this.feet[t];if(n.planted)continue;n.t=Math.min(1,n.t+a/n.dur);let r=g&&n.t>=TS.land,i=n.dur*(1-n.t),o=Em(g?Math.min(1,n.t/TS.land):n.t),s=r?n.x:y[t]+e.vx*i+p*_*.95,c=r?n.z:b[t]+e.vz*i+m*_*.95;r||(n.x=n.fx+(s-n.fx)*o,n.z=n.fz+(c-n.fz)*o),n.yaw=n.fyaw+ow(x[t]-n.fyaw)*o,n.t>=1&&(n.planted=!0,n.x=s,n.z=c,n.sx=s,n.sz=c,n.drift=0,n.pitch=0,n.by=0,this.lastLanded=t,this.onStep?.(s,c,u))}let te=this.feet[0].planted?this.feet[1].planted?0:-.028:.028;this.sway+=(te-this.sway)*Math.min(1,a*9),s.hips.position.set(t.hip[0]+this.sway,Math.max(this.floor,V.hipY+t.hip[1]-this.drop),-t.hip[2]),s.hips.rotation.set(-t.hipRot[1],-t.hipRot[0],-t.hipRot[2]),s.hips.updateMatrix();let A=-1;for(let e=0;e<2;e++){let t=this.feet[e],u=e===0?-1:1,d=t.x-n,f=t.z-r,p=t.yaw-i;if(Z.set(u*V.hipX,-V.hipDrop,0).applyMatrix4(s.hips.matrix),t.planted){Q.set(d*c-f*l,0,d*l+f*c);let n=0;for(;n<1.15&&mS(Q,p,n,iv).distanceTo(Z)>O_*.975;)n+=.06;o?t.pitch=n:(t.pitch+=(n-t.pitch)*Math.min(1,a*20),n>t.pitch+.25&&(t.pitch=n-.25)),mS(Q,p,t.pitch,iv);let r=Z.y-iv.y,i=Math.hypot(Z.x-iv.x,Z.z-iv.z),s=i<O_?r-Math.sqrt(O_*O_-i*i):.3;A=Math.max(A,Math.min(.3,s)),this.need[e]=s+this.drop}else{this.need[e]=0;let n=t.t;t.by=Math.sin(Math.PI*n)*t.h,t.pitch=t.liftPitch*(1-n)*(1-n)+.55*Math.sin(Math.PI*n)*(1-n)-.22*Math.sin(Math.PI*Math.min(1,Math.max(0,(n-.5)/.5)))}}A>0?this.drop=Math.min(.32,this.drop+(o?A:Math.min(A,a*5))):this.drop>0&&(this.drop-=Math.min(this.drop,A>-1?-A:1,a*.9)),this.maxDrop=Math.max(this.maxDrop,this.drop)}slipAll(){return[...this.slip,...this.feet.filter(e=>e.planted).map(e=>e.drift)]}nodes(e){return qt(this.m,e)}};function cw(e){let t=new Oa({canvas:e,antialias:!0,powerPreference:`high-performance`});return t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=2,t.toneMapping=7,t.toneMappingExposure=.95,t.outputColorSpace=ee,t}function lw(e){try{let t=e.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`);return String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER)??``)}catch{return``}}function uw(e){let t=e.toLowerCase();return/\barc\b|nvidia|geforce|quadro|radeon (rx|pro|r\d|hd)|\brx \d/.test(t)?!1:/swiftshader|llvmpipe|softpipe|software|microsoft basic/.test(t)||/intel|iris|\buhd\b|\bhd graphics/.test(t)||/radeon\(tm\) graphics|radeon graphics|vega \d+ graphics/.test(t)||/mali|adreno|powervr|immortalis|xclipse|videocore/.test(t)?!0:/apple/.test(t)?typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches:!1}function dw(){return{x:0,z:0,yaw:0,vx:0,vz:0,state:`free`,st:0,clip:``,u:0,locked:!0,dodgeR:0,dodgeF:0,warn:0,heavy:!1,hitU:0,hitKind:0,air:0,hard:!1,armed:!0,shielded:!0,limp:!1,guard:``}}var fw=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2;function pw(e,t,n,r){let i=n?1:t,a=n?0:t*Ze-Ze;r.x=e.px+(e.x-e.px)*i,r.z=e.pz+(e.z-e.pz)*i,r.yaw=e.pyaw+fw(e.yaw-e.pyaw)*i,r.vx=e.vx+e.kx,r.vz=e.vz+e.kz,r.state=e.state,r.st=Math.max(0,e.st+a),r.clip=e.state===`attack`&&e.atk?e.atk.clip:e.state===`dodge`&&e.rose?`rise`:e.state===`kneel`&&e.fell?`fall`:e.state===`feat`?e.featClip:``,r.armed=e.armed,r.shielded=e.has(`shield`),r.limp=e.wounds.leg,r.guard=e.guard,r.weight=e.wpn.time,r.touch=e.atk?.touch??.5,r.aw=e.atkWind,r.aa=e.atk?.active??0,r.ar=e.atkRec,r.u=e.phase(Math.max(-e.st,a)),r.locked=e.locked||!e.isPlayer;let o=Math.cos(r.yaw),s=Math.sin(r.yaw);if(r.dodgeR=e.dodgeX*o-e.dodgeZ*s,r.dodgeF=-e.dodgeX*s-e.dodgeZ*o,r.heavy=!!e.atk?.heavy||e.state===`charge`,r.hitU=e.state===`attack`?e.hitU:0,r.hitKind=e.hitKind,r.follow=e.state===`attack`?e.follow:0,r.air=0,r.hard=e.state===`hit`&&e.dur>.42,r.cmu=e.state===`down`?e.cmu:-1,e.state===`dodge`&&!(e.rose&&NS.on)&&r.u>.12&&r.u<.62)r.air=(iw-r.u)*e.dur;else if(e.state===`attack`&&e.atk?.spin){let t=e.atkWind*.5,n=e.atkWind+e.atk.active*.85;r.st>t&&r.st<n&&(r.air=n-r.st)}return r.warn=0,e.state===`attack`&&e.atk&&r.u<1?e.isPlayer?e.atk.heavy&&(r.warn=.8):r.warn=e.atk.heavy?.35+.65*r.u:Math.max(0,1-Math.abs(r.st-.14)/.14):e.state===`charge`&&(r.warn=Math.max(0,(e.chargeT-.25)/.15)*.8),r}var mw=[{id:`missio`,fight:1,bout:`s1`,line:`rule.missio`,crowd:!0},{id:`mud`,fight:2,bout:`s3`,line:`rule.mud`},{id:`sword`,fight:3,bout:`s4`,line:`rule.sword`}],hw=(e,t)=>t>0||!e?void 0:mw.find(t=>t.bout===e),gw=e=>mw.find(t=>t.id===e),_w={need:.6,most:1,hold:1.2},vw={to:1.85,secs:75},yw={x:2.6,z:.9,cut:.45,most:1.3,sink:.2,tilt:[-.25,.16]};function bw(e){switch(e){case`missio`:return{id:e,used:0,spare(e){return this.used>=_w.most||!(e.ovations>0||e.favour>=it.full*_w.need)?!1:(this.used++,e.spareHold=_w.hold,!0)}};case`mud`:return{id:e,used:0,begin(e){e.mudScale=1},tick(e){e.mudScale=1+(vw.to-1)*Math.min(1,Math.max(0,e.time-e.startedAt)/vw.secs),this.used=+(e.mudScale>1.001)}};case`sword`:{let t=!1;return{id:e,used:0,begin(n){let r=n.p;r.armed=!1,r.disarmed=!0,r.dropX=yw.x,r.dropZ=yw.z,t=!1,n.events.push({type:`rule`,a:r,skill:e})},tick(e){!t&&e.p.armed&&(t=!0,e.p.disarmed=!1,this.used++)},steer(e,t,n){let r=e.p;if(r.armed||!t.armed||e.e2)return;let i=r.x-r.dropX,a=r.z-r.dropZ,o=Math.hypot(i,a);if(o<.3)return;let s=Math.min(yw.most,o*yw.cut)/o,c=r.dropX+i*s-t.x,l=r.dropZ+a*s-t.z,u=Math.hypot(c,l);u<.4||Math.hypot(r.x-t.x,r.z-t.z)<1.7||(t.wishX=c/u*n*1.05,t.wishZ=l/u*n*1.05)}}}}}var xw={hook:null};export{wl as A,o_ as C,xl as D,pl as E,G as F,Na as I,La as L,il as M,Kc as N,vl as O,al as P,Ma as R,kg as S,ll as T,jv as _,hw as a,Qg as b,cw as c,bS as d,sw as f,CS as g,_S as h,gw as i,Sl as j,Cl as k,pw as l,$ as m,xw as n,dw as o,vy as p,bw as r,lw as s,yw as t,uw as u,Ix as v,Fd as w,$g as x,e_ as y,Fn as z};