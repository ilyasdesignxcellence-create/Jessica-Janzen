(globalThis.webpackChunkextract_css = globalThis.webpackChunkextract_css || []).push([
    ["65103"], {
        416722: function(l, O, t) {
            "use strict";
            t.d(O, {
                Z: () => S
            });
            var E = t(392338),
                v = t(675523),
                p = t.n(v),
                P = t(668595),
                C = t.n(P),
                M = t(910575),
                g = t.n(M),
                c = t(892232),
                R = t.n(c),
                L = t(590670),
                o = t.n(L),
                s = t(20104),
                r = t.n(s),
                n = t(848664),
                i = t.n(n),
                e = t(642979),
                u = t.n(e),
                x = t(898173);
            const b = `
attribute vec3 aPosition;

uniform mat3 uvMatrix;
uniform float uAmount;
uniform vec2 uAngle;
uniform float uZoomStart;
uniform float uZoomEnd;
uniform float uProgress;
uniform vec2 uOrigin;

varying vec2 vUv;

void main(){
  gl_Position = vec4(aPosition, 1.);
  vec2 uv = gl_Position.xy * .5 + .5;

  vUv = (uvMatrix * vec3(uv, 1.)).xy;
  vUv -= uOrigin;
  vUv *= 1.0 - uAmount - mix(uZoomStart, uZoomEnd, uProgress);
  vUv -= uAngle * mix(
    (vec2(1.0) - uOrigin) * -uAmount,
    uOrigin * uAmount,
    uProgress
  );
  vUv += uOrigin;
}
`;

            function D(m, y) {
                var f = Object.keys(m);
                if (Object.getOwnPropertySymbols) {
                    var d = Object.getOwnPropertySymbols(m);
                    y && (d = d.filter(function(h) {
                        return Object.getOwnPropertyDescriptor(m, h).enumerable
                    })), f.push.apply(f, d)
                }
                return f
            }

            function U(m) {
                for (var y = 1; y < arguments.length; y++) {
                    var f = arguments[y] != null ? arguments[y] : {};
                    y % 2 ? D(Object(f), !0).forEach(function(d) {
                        u()(m, d, f[d])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(m, Object.getOwnPropertyDescriptors(f)) : D(Object(f)).forEach(function(d) {
                        Object.defineProperty(m, d, Object.getOwnPropertyDescriptor(f, d))
                    })
                }
                return m
            }

            function z(m) {
                var y = A();
                return function() {
                    var d = i()(m),
                        h;
                    if (y) {
                        var a = i()(this).constructor;
                        h = Reflect.construct(d, arguments, a)
                    } else h = d.apply(this, arguments);
                    return r()(this, h)
                }
            }

            function A() {
                if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return !1;
                if (typeof Proxy == "function") return !0;
                try {
                    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {})), !0
                } catch {
                    return !1
                }
            }
            var S = function(m) {
                o()(f, m);
                var y = z(f);

                function f(d, h) {
                    var a;
                    return p()(this, f), a = y.call(this, d, U({
                        programKey: "parallax-program",
                        vert: b,
                        uniforms: {
                            uOrigin: [.5, .5],
                            uProgress: 0
                        }
                    }, h)), u()(g()(a), "targetProgress", 0), u()(g()(a), "isImmediate", !0), u()(g()(a), "onIntersection", function(I) {
                        I && (a.isImmediate = !0)
                    }), u()(g()(a), "onScrollProgress", function(I) {
                        a.isImmediate && (a.uniforms.uProgress = I, a.isDirty = !0, a.isImmediate = !1), a.targetProgress = I
                    }), a.autoUpdate = !1, a
                }
                return C()(f, [{
                    key: "getUniformsFromProps",
                    value: function() {
                        var h = this.props,
                            a = h.intensity,
                            I = h.rotation,
                            _ = h.zoomStart,
                            W = h.zoomEnd,
                            j = h.focalPoint;
                        return {
                            uAmount: a * .01 * .5,
                            uAngle: [Math.cos(I * Math.PI / 180), Math.sin(I * Math.PI / 180)],
                            uZoomStart: _ * .01,
                            uZoomEnd: W * .01,
                            uOrigin: [j.x, 1 - j.y]
                        }
                    }
                }, {
                    key: "update",
                    value: function() {
                        var h = this.uniforms.uProgress,
                            a = this.targetProgress;
                        if (this.props.scrollProgress >= 0 && (a = this.props.scrollProgress * .01), h !== a) {
                            var I = a - h;
                            I < .01 ? this.uniforms.uProgress = a : this.uniforms.uProgress = h + I * .1, this.isDirty = !0
                        }
                    }
                }, {
                    key: "onRefresh",
                    value: function() {
                        R()(i()(f.prototype), "onRefresh", this).call(this), this.isImmediate = !0
                    }
                }]), f
            }(x.Z);
            u()(S, "defaultProps", {
                intensity: 0,
                rotation: 0,
                zoomStart: 0,
                zoomEnd: 0,
                scrollProgress: -1
            })
        },
        536040: function(l, O, t) {
            "use strict";
            t.d(O, {
                Z: () => s
            });
            var E = t(392338),
                v = t.n(E),
                p = t(675523),
                P = t.n(p),
                C = t(668595),
                M = t.n(C),
                g = t(642979),
                c = t.n(g),
                R = t(749189);

            function L(r, n) {
                var i = Object.keys(r);
                if (Object.getOwnPropertySymbols) {
                    var e = Object.getOwnPropertySymbols(r);
                    n && (e = e.filter(function(u) {
                        return Object.getOwnPropertyDescriptor(r, u).enumerable
                    })), i.push.apply(i, e)
                }
                return i
            }

            function o(r) {
                for (var n = 1; n < arguments.length; n++) {
                    var i = arguments[n] != null ? arguments[n] : {};
                    n % 2 ? L(Object(i), !0).forEach(function(e) {
                        c()(r, e, i[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(i)) : L(Object(i)).forEach(function(e) {
                        Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(i, e))
                    })
                }
                return r
            }
            var s = function() {
                function r(n, i, e) {
                    var u = this,
                        x = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
                    P()(this, r), c()(this, "isPaused", !1), c()(this, "isIntersecting", !1), c()(this, "onIntersection", function(b) {
                        u.isIntersecting = b, u.updatePlayState(), u.instance.onIntersection && u.instance.onIntersection(b), u.isIntersecting && u.isPaused && u.instance.renderFrame()
                    }), c()(this, "setPaused", function(b) {
                        u.isPaused = b, u.updatePlayState()
                    }), c()(this, "togglePaused", function() {
                        u.setPaused(!u.isPaused)
                    }), c()(this, "onResize", function() {
                        u.instance.refresh()
                    }), this.instance = new n(i, e), this.node = i, this.options = o(o({}, r.defaultOptions), x), this.options.reduceMotion === !0 && (this.isPaused = !0), this.bindListeners()
                }
                return M()(r, [{
                    key: "bindListeners",
                    value: function() {
                        this.intersectionScroll = new R.Z(this.node, {
                            onIntersection: this.onIntersection,
                            onProgress: this.instance.onScrollProgress,
                            normalize: this.options.normalizeScroll,
                            windowRef: this.options.scrollWindowRef
                        }), this.resizeObserver = new ResizeObserver(this.onResize), this.resizeObserver.observe(this.node)
                    }
                }, {
                    key: "unbindListeners",
                    value: function() {
                        this.intersectionScroll.destroy(), this.resizeObserver.disconnect()
                    }
                }, {
                    key: "detach",
                    value: function() {
                        this.unbindListeners(), this.instance.detach(), this.node = null
                    }
                }, {
                    key: "attach",
                    value: function(i) {
                        this.node = i, this.bindListeners(), this.instance.attach(i)
                    }
                }, {
                    key: "updatePlayState",
                    value: function() {
                        if (this.isIntersecting && !this.isPaused) {
                            this.instance.start();
                            return
                        }
                        this.instance.stop()
                    }
                }, {
                    key: "setProps",
                    value: function(i) {
                        this.instance.setProps(i)
                    }
                }, {
                    key: "refresh",
                    value: function() {
                        this.instance.refresh()
                    }
                }, {
                    key: "destroy",
                    value: function() {
                        this.unbindListeners(), this.instance.destroy()
                    }
                }, {
                    key: "props",
                    get: function() {
                        return this.instance.props
                    }
                }, {
                    key: "autoUpdate",
                    get: function() {
                        return this.instance.autoUpdate
                    }
                }, {
                    key: "isSupported",
                    get: function() {
                        return this.instance.isSupported
                    }
                }]), r
            }();
            c()(s, "defaultOptions", {
                scrollWindowRef: window,
                normalizeScroll: !0,
                reduceMotion: !1
            })
        },
        867384: function(l, O, t) {
            "use strict";
            t.d(O, {
                Z: () => L
            });
            var E = t(536040),
                v = t(328957),
                p = t(175424);
            const P = (o, s) => (o.addEventListener ? o.addEventListener("change", s) : o.addListener(s), s),
                C = (o, s) => (o.removeEventListener ? o.removeEventListener("change", s) : o.removeListener(s), s),
                M = (o, s) => {
                    const r = window.matchMedia(o),
                        n = {},
                        i = P(r, e => {
                            n.matches = e.matches, s == null || s(n.matches)
                        });
                    return n.matches = r.matches, n.destroy = () => {
                        C(r, i)
                    }, n
                },
                g = o => M("(prefers-reduced-motion: reduce)", o);

            function c(o, s, r) {
                return s in o ? Object.defineProperty(o, s, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : o[s] = r, o
            }
            const R = o => !!(o.complete && o.src);
            class L {
                prepareImage() {
                    this.image.addEventListener("load", this.onImageLoaded), this.image.style.visibility = "hidden", R(this.image) && this.onImageLoaded()
                }
                getFocalPoint() {
                    if (this.effectProps.focalPoint) return this.effectProps.focalPoint;
                    const [s, r] = window.getComputedStyle(this.image).objectPosition.split(" ");
                    return {
                        x: parseFloat(s) / 100,
                        y: parseFloat(r) / 100
                    }
                }
                destroyComponent() {
                    var s;
                    (s = this.component) === null || s === void 0 || s.destroy(), this.component = null, this.image && (this.image.style.visibility = "", this.image.removeEventListener("load", this.onImageLoaded))
                }
                removeListeners() {
                    this.prefersReducedMotionHandler.destroy()
                }
                constructor({
                    image: s,
                    container: r,
                    effectProps: n,
                    WebGLComponent: i
                }) {
                    c(this, "currentImageSrc", ""), c(this, "onPrefersReducedMotionChange", e => {
                        if (e) {
                            this.destroyComponent();
                            return
                        }
                        this.prepareImage()
                    }), c(this, "onContainerResize", () => {
                        var e;
                        (e = this.component) === null || e === void 0 || e.refresh()
                    }), c(this, "onImageLoaded", () => {
                        var e;
                        if (this.currentImageSrc = this.image.src, this.component) {
                            this.component.setProps({
                                image: this.image,
                                imageNeedsUpdate: !0
                            });
                            return
                        }
                        this.component = new E.Z(this.WebGLComponent, this.container, {
                            image: this.image,
                            pixelRatio: ((e = window) === null || e === void 0 ? void 0 : e.devicePixelRatio) || 1,
                            ...this.effectProps,
                            focalPoint: this.getFocalPoint()
                        }, {
                            scrollWindowRef: (0, p.V6)() || window,
                            normalizeScroll: !1
                        })
                    }), c(this, "updateImage", e => {
                        this.component && (this.image === e && this.currentImageSrc === e.src || (this.image.removeEventListener("load", this.onImageLoaded), this.image = e, this.image.addEventListener("load", this.onImageLoaded), R(this.image) && this.component.setProps({
                            image: this.image,
                            imageNeedsUpdate: !0
                        })))
                    }), c(this, "updateProps", e => {
                        this.component && this.component.setProps(e)
                    }), c(this, "getType", () => this.component.props.type), c(this, "destroy", () => {
                        this.destroyComponent(), this.removeListeners()
                    }), this.image = s, this.container = r, this.effectProps = n, this.WebGLComponent = i, v.Z && (this.prefersReducedMotionHandler = g(this.onPrefersReducedMotionChange), !this.prefersReducedMotionHandler.matches && this.prepareImage())
                }
            }
        },
        335002: function(l, O, t) {
            "use strict";
            t.r(O), t.d(O, {
                default: () => p
            });
            var E = t(416722),
                v = t(867384);
            class p extends v.Z {
                constructor(C) {
                    super({ ...C,
                        WebGLComponent: E.Z
                    })
                }
            }
        },
        892232: function(l, O, t) {
            var E = t(953327);

            function v() {
                return l.exports = v = typeof Reflect < "u" && Reflect.get ? Reflect.get.bind() : function(p, P, C) {
                    var M = E(p, P);
                    if (M) {
                        var g = Object.getOwnPropertyDescriptor(M, P);
                        return g.get ? g.get.call(arguments.length < 3 ? p : C) : g.value
                    }
                }, l.exports.__esModule = !0, l.exports.default = l.exports, v.apply(null, arguments)
            }
            l.exports = v, l.exports.__esModule = !0, l.exports.default = l.exports
        },
        953327: function(l, O, t) {
            var E = t(848664);

            function v(p, P) {
                for (; !{}.hasOwnProperty.call(p, P) && (p = E(p)) !== null;);
                return p
            }
            l.exports = v, l.exports.__esModule = !0, l.exports.default = l.exports
        }
    }
]);

//# sourceMappingURL=https://sourcemaps.squarespace.net/universal/scripts-compressed/sourcemaps/4fd1775d62d9ecbe/image-effect-parallax-1c71a39cc75b5fcc-min.en-US.js.map