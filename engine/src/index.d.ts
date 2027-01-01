// Copyright 2020-2023 the .NET Foundation
// Licensed under the MIT License
//
// TypeScript definitions for the WWT WebGL engine. Base data types that do not
// strictly depend on the engine implementation should go in the
// `@wwtelescope/engine-types` package.
//
// Try to keep everything alphabetized.

export as namespace wwtlib;

import {
  AltTypes,
  AltUnits,
  BandPass,
  BaseEngineSetting,
  BaseImageSetLayerSetting,
  BaseLayerSetting,
  BaseSpreadSheetLayerSetting,
  BaseVoTableLayerSetting,
  Classification,
  ConstellationFilterInterface,
  CoordinatesType,
  // DataTypes,
  FadeType,
  FolderGroup,
  FolderRefreshType,
  FolderType,
  ImageSetType,
  MarkerScales,
  PointScaleTypes,
  PlotTypes,
  ProjectionType,
  RAUnits,
  // ReferenceFrames,
  // ReferenceFrameTypes,
  Thumbnail,
  ScaleTypes,
  SolarSystemObjects,
  SettingsInterface,
} from "@wwtelescope/engine-types";


// First: interfaces for settings (state)
//
// These are implicitly defined by the engine. We extract their definitions from
// main WWT classes because our Pinia implementation needs to mirror this state
// within the Pinia data store pattern.
//
// Along with these interfaces, see SettingsInterface defined in engine-types.
// We have to define these interfaces here because some of their methods depend
// on types that are only defined in this package.

/** Interface for querying generic Annotation settings.
 *
 * The `RO` is short for "read-only".
 * */
export interface AnnotationSettingsInterfaceRO {
  //get_center
  get_id(): string;
  get_label(): string;
  get_opacity(): number;
  get_showHoverLabel(): boolean;
  get_tag(): string;
}

/** Interface for controlling generic Annotation settings. */
export interface AnnotationSettingsInterface extends AnnotationSettingsInterfaceRO {
  set_id(v: string): string;
  set_label(v: string): string;
  set_opacity(v: number): number;
  set_showHoverLabel(v: boolean): boolean;
  set_tag(v: string): string;
}

export interface CircleAnnotationSettingsInterfaceRO extends AnnotationSettingsInterfaceRO {
  get_fill(): boolean;
  get_fillColor(): string;
  get_lineColor(): string;
  get_lineWidth(): number;
  get_radius(): number;
  get_skyRelative(): boolean;
}

export interface CircleAnnotationSettingsInterface extends AnnotationSettingsInterface, CircleAnnotationSettingsInterfaceRO {
  set_fill(v: boolean): boolean;
  set_fillColor(v: string): string;
  set_lineColor(v: string): string;
  set_lineWidth(v: number): number;
  set_radius(v: number): number;
  set_skyRelative(v: boolean): boolean;
}

export type EngineSettingsInterfaceRO = SettingsInterface;

export interface EngineSettingsInterface extends EngineSettingsInterfaceRO {
  set_actualPlanetScale(v: boolean): boolean;
  set_constellationArtFilter(v: ConstellationFilter): ConstellationFilter;
  set_constellationBoundariesFilter(v: ConstellationFilter): ConstellationFilter;
  set_constellationFigureColor(v: string): string;
  set_constellationFiguresFilter(v: ConstellationFilter): ConstellationFilter;
  set_constellationBoundryColor(v: string): string;
  set_constellationNamesFilter(v: ConstellationFilter): ConstellationFilter;
  set_constellations(v: boolean): boolean;
  set_constellationSelectionColor(v: string): string;
  set_constellationsEnabled(v: string): string;
  set_crosshairsColor(v: string): string;
  set_earthCutawayView(v: boolean): boolean;
  set_galacticMode(v: boolean): boolean;
  set_localHorizonMode(v: boolean): boolean;
  set_locationAltitude(v: number): number;
  set_locationLat(v: number): number;
  set_locationLng(v: number): number;
  set_milkyWayModel(v: boolean): boolean;
  set_minorPlanetsFilter(v: number): number;
  set_planetOrbitsFilter(v: number): number;
  set_renderBackgroundSmooth(v: boolean): boolean;
  set_renderForegroundSmooth(v: boolean): boolean;
  set_showAltAzGrid(v: boolean): boolean;
  set_showAltAzGridText(v: boolean): boolean;
  set_showConstellationBoundries(v: boolean): boolean;
  set_showConstellationFigures(v: boolean): boolean;
  set_showConstellationLabels(v: boolean): boolean;
  set_showConstellationPictures(v: boolean): boolean;
  set_showConstellations(v: boolean): boolean;
  set_showConstellationSelection(v: boolean): boolean;
  set_showCrosshairs(v: boolean): boolean;
  set_showEarthSky(v: boolean): boolean;
  set_showEcliptic(v: boolean): boolean;
  set_showEclipticGrid(v: boolean): boolean;
  set_showEclipticGridText(v: boolean): boolean;
  set_showEclipticOverviewText(v: boolean): boolean;
  set_showElevationModel(v: boolean): boolean;
  set_showEquatorialGridText(v: boolean): boolean;
  set_showGalacticGrid(v: boolean): boolean;
  set_showGalacticGridText(v: boolean): boolean;
  set_showGrid(v: boolean): boolean;
  set_showHorizon(v: boolean): boolean;
  set_showISSModel(v: boolean): boolean;
  set_showPrecessionChart(v: boolean): boolean;
  set_showSkyGrids(v: boolean): boolean;
  set_showSkyOverlays(v: boolean): boolean;
  set_showSkyOverlaysIn3d(v: boolean): boolean;
  set_showSkyNode(v: boolean): boolean;
  set_showSolarSystem(v: boolean): boolean;
  set_smoothPan(v: boolean): boolean;
  set_solarSystemCMB(v: boolean): boolean;
  set_solarSystemCosmos(v: boolean): boolean;
  set_solarSystemLighting(v: boolean): boolean;
  set_solarSystemMilkyWay(v: boolean): boolean;
  set_solarSystemMinorPlanets(v: boolean): boolean;
  set_solarSystemMultiRes(v: boolean): boolean;
  set_solarSystemOrbits(v: boolean): boolean;
  set_solarSystemOverlays(v: boolean): boolean;
  set_solarSystemPlanets(v: boolean): boolean;
  set_solarSystemScale(v: number): number;
  set_solarSystemStars(v: boolean): boolean;
  set_solarSystemMinorOrbits(v: boolean): boolean;
}

/** Interface for querying {@link ImageSetLayer} settings.
 *
 * The `RO` is short for "read-only".
 * */
export interface ImageSetLayerSettingsInterfaceRO extends LayerSettingsInterfaceRO {
  get_colorMapperName(): string;
  get_overrideDefaultLayer(): boolean;
}

/** Interface for controlling {@link ImageSetLayer} settings. */
export interface ImageSetLayerSettingsInterface extends LayerSettingsInterface, ImageSetLayerSettingsInterfaceRO {
  set_colorMapperName(v: string): string;
  set_overrideDefaultLayer(v: boolean): boolean;
}

/** Interface for querying generic Layer settings.
 *
 * The `RO` is short for "read-only".
 * */
export interface LayerSettingsInterfaceRO {
  get_astronomical(): boolean;
  get_color(): Color;
  get_enabled(): boolean;
  get_endTime(): Date;
  get_fadeSpan(): number;
  get_fadeType(): FadeType;
  get_name(): string;
  get_opacity(): number;
  get_opened(): boolean;
  get_referenceFrame(): string;
  get_startTime(): Date;
  get_version(): number;
}

/** Interface for controlling generic Layer settings. */
export interface LayerSettingsInterface extends LayerSettingsInterfaceRO {
  set_astronomical(v: boolean): boolean;
  set_color(v: Color): Color;
  set_enabled(v: boolean): boolean;
  set_endTime(v: Date): Date;
  set_fadeSpan(v: number): number;
  set_fadeType(v: FadeType): FadeType;
  set_name(v: string): string;
  set_opacity(v: number): number;
  set_opened(v: boolean): boolean;
  set_referenceFrame(v: string): string;
  set_startTime(v: Date): Date;
  set_version(v: number): number;
}

export class Matrix3d {
  static create(
    m11: number, m12: number, m13: number, m14: number,
    m21: number, m22: number, m23: number, m24: number,
    m31: number, m32: number, m33: number, m34: number,
    offsetX: number, offsetY: number, offsetZ: number, m44: number,
  ): Matrix3d;
  static get_identity(): Matrix3d;
  static multiplyMatrix(matrix1: Matrix3d, matrix2: Matrix3d): Matrix3d;
  static equals(matrix1: Matrix3d, matrix2: Matrix3d): boolean;
  static rotationYawPitchRoll(heading: number, pitch: number, roll: number): Matrix3d;
  static invertMatrix(matrix: Matrix3d): Matrix3d;
  static translation(vector: Vector3d): Matrix3d;
  static addMatrices(matrix1: Matrix3d, matrix2: Matrix3d): Matrix3d;
  static lookAtLH(cameraPosition: Vector3d, cameraTarget: Vector3d, cameraUpVector: Vector3d): Matrix3d;

  clone(): Matrix3d;
  setIdentity(): void;
  set(matrix: Matrix3d): void;
  scale(value: Vector3d): void;
  translate(value: Vector3d): void;
  transform(vector: Vector3d): Vector3d;
  transformArray(points: Vector3d[]): void;
  get_determinant(): number;
  invert(): void;
  transpose(): void;
  multiplyVector(vector: Vector3d): void;

  get_m11(): number;
  get_m12(): number;
  get_m13(): number;
  get_m14(): number;
  get_m21(): number;
  get_m22(): number;
  get_m23(): number;
  get_m24(): number;
  get_m31(): number;
  get_m32(): number;
  get_m33(): number;
  get_m34(): number;
  get_m41(): number;
  get_m42(): number;
  get_m43(): number;
  get_m44(): number;
  get_offsetX(): number;
  get_offsetY(): number;
  get_offsetZ(): number;

  set_m11(value: number): number;
  set_m12(value: number): number;
  set_m13(value: number): number;
  set_m14(value: number): number;
  set_m21(value: number): number;
  set_m22(value: number): number;
  set_m23(value: number): number;
  set_m24(value: number): number;
  set_m31(value: number): number;
  set_m32(value: number): number;
  set_m33(value: number): number;
  set_m34(value: number): number;
  set_m41(value: number): number;
  set_m42(value: number): number;
  set_m43(value: number): number;
  set_m44(value: number): number;
  set_offsetX(value: number): number;
  set_offsetY(value: number): number;
  set_offsetZ(value: number): number;
}

export interface PolyAnnotationSettingsInterfaceRO extends AnnotationSettingsInterfaceRO {
  get_fill(): boolean;
  get_fillColor(): string;
  get_lineColor(): string;
  get_lineWidth(): number;
}

export interface PolyAnnotationSettingsInterface extends AnnotationSettingsInterface, PolyAnnotationSettingsInterfaceRO {
  set_fill(v: boolean): boolean;
  set_fillColor(v: string): string;
  set_lineColor(v: string): string;
  set_lineWidth(v: number): number;
}

export interface PolyLineAnnotationSettingsInterfaceRO extends AnnotationSettingsInterfaceRO {
  get_lineColor(): string;
  get_lineWidth(): number;
}

export interface PolyLineAnnotationSettingsInterface extends AnnotationSettingsInterface, PolyLineAnnotationSettingsInterfaceRO {
  set_lineColor(v: string): string;
  set_lineWidth(v: number): number;
}

/** Interface for querying {@link SpreadSheetLayer} settings.
 *
 * The `RO` is short for "read-only".
 * */
export interface SpreadSheetLayerSettingsInterfaceRO extends LayerSettingsInterfaceRO {
  get_altColumn(): number;
  get_altType(): AltTypes;
  get_altUnit(): AltUnits;
  get_barChartBitmask(): number;
  get_beginRange(): Date;
  get_cartesianCustomScale(): number;
  get_cartesianScale(): AltUnits;
  // get_colorMap
  get_colorMapColumn(): number;
  get_colorMapperName(): string;
  get_coordinatesType(): CoordinatesType;
  get_decay(): number;
  get_depthBuffered(): boolean | null;
  get_dynamicColor(): boolean;
  get_dynamicData(): boolean;
  get_endDateColumn(): number;
  get_endRange(): Date;
  get_geometryColumn(): number;
  get_hyperlinkColumn(): number;
  get_hyperlinkFormat(): string;
  get_latColumn(): number;
  get_lngColumn(): number;
  get_markerColumn(): number;
  get_markerIndex(): number;
  // get_markerMix
  get_markerScale(): MarkerScales;
  get_nameColumn(): number;
  get_normalizeColorMap(): boolean;
  get_normalizeColorMapMax(): number;
  get_normalizeColorMapMin(): number;
  get_normalizeSize(): boolean;
  get_normalizeSizeClip(): boolean;
  get_normalizeSizeMax(): number;
  get_normalizeSizeMin(): number;
  get_plotType(): PlotTypes;
  get_pointScaleType(): PointScaleTypes;
  get_raUnits(): RAUnits;
  get_scaleFactor(): number;
  get_showFarSide(): boolean;
  get_sizeColumn(): number;
  get_startDateColumn(): number;
  get_timeSeries(): boolean;
  get_xAxisColumn(): number;
  get_xAxisReverse(): boolean;
  get_yAxisColumn(): number;
  get_yAxisReverse(): boolean;
  get_zAxisColumn(): number;
  get_zAxisReverse(): boolean;
}

/** Interface for controlling {@link SpreadSheetLayer} settings. */
export interface SpreadSheetLayerSettingsInterface extends LayerSettingsInterface, SpreadSheetLayerSettingsInterfaceRO {
  set_altColumn(v: number): number;
  set_altType(v: AltTypes): AltTypes;
  set_altUnit(v: AltUnits): AltUnits;
  set_barChartBitmask(v: number): number;
  set_beginRange(v: Date): Date;
  set_cartesianCustomScale(v: number): number;
  set_cartesianScale(v: AltUnits): AltUnits;
  // get_colorMap
  set_colorMapColumn(v: number): number;
  set_colorMapperName(v: string): string;
  set_coordinatesType(v: CoordinatesType): CoordinatesType;
  set_decay(v: number): number;
  set_dynamicColor(v: boolean): boolean;
  get_depthBuffered(): boolean | null;
  set_depthBuffered(v: boolean | null): boolean | null;
  set_dynamicData(v: boolean): boolean;
  set_endDateColumn(v: number): number;
  set_endRange(v: Date): Date;
  set_geometryColumn(v: number): number;
  set_hyperlinkColumn(v: number): number;
  set_hyperlinkFormat(v: string): string;
  set_latColumn(v: number): number;
  set_lngColumn(v: number): number;
  set_markerColumn(v: number): number;
  set_markerIndex(v: number): number;
  // get_markerMix
  set_markerScale(v: MarkerScales): MarkerScales;
  set_nameColumn(v: number): number;
  set_normalizeColorMap(v: boolean): boolean;
  set_normalizeColorMapMax(v: number): number;
  set_normalizeColorMapMin(v: number): number;
  set_normalizeSize(v: boolean): boolean;
  set_normalizeSizeClip(v: boolean): boolean;
  set_normalizeSizeMax(v: number): number;
  set_normalizeSizeMin(v: number): number;
  set_plotType(v: PlotTypes): PlotTypes;
  set_pointScaleType(v: PointScaleTypes): PointScaleTypes;
  set_raUnits(v: RAUnits): RAUnits;
  set_scaleFactor(v: number): number;
  set_showFarSide(v: boolean): boolean;
  set_sizeColumn(v: number): number;
  set_startDateColumn(v: number): number;
  set_timeSeries(v: boolean): boolean;
  set_xAxisColumn(v: number): number;
  set_xAxisReverse(v: boolean): boolean;
  set_yAxisColumn(v: number): number;
  set_yAxisReverse(v: boolean): boolean;
  set_zAxisColumn(v: number): number;
  set_zAxisReverse(v: boolean): boolean;
}

/** Interface for querying {@link VoTableLayer} settings.
 *
 * The `RO` is short for "read-only".
 * */
export interface VoTableLayerSettingsInterfaceRO extends LayerSettingsInterfaceRO {
  get_altColumn(): number;
  get_altType(): AltTypes;
  get_altUnit(): AltUnits;
  get_autoUpdate(): boolean;
  get_beginRange(): Date;
  get_cartesianCustomScale(): number;
  get_cartesianScale(): AltUnits;
  // get_colorMap
  get_colorMapColumn(): number;
  get_coordinatesType(): CoordinatesType;
  get_dataSourceUrl(): string;
  get_decay(): number;
  get_dynamicData(): boolean;
  get_endDateColumn(): number;
  get_endRange(): Date;
  get_hyperlinkColumn(): number;
  get_hyperlinkFormat(): string;
  get_latColumn(): number;
  get_lngColumn(): number;
  get_markerColumn(): number;
  get_markerIndex(): number;
  // get_markerMix
  get_markerScale(): MarkerScales;
  get_nameColumn(): number;
  get_plotType(): PlotTypes;
  get_pointScaleType(): PointScaleTypes;
  get_raUnits(): RAUnits;
  get_scaleFactor(): number;
  get_showFarSide(): boolean;
  get_sizeColumn(): number;
  get_startDateColumn(): number;
  // get_table()
  get_timeSeries(): boolean;
  get_xAxisColumn(): number;
  get_xAxisReverse(): boolean;
  get_yAxisColumn(): number;
  get_yAxisReverse(): boolean;
  get_zAxisColumn(): number;
  get_zAxisReverse(): boolean;
}

/** Interface for controlling {@link VoTableLayer} settings. */
export interface VoTableLayerSettingsInterface extends LayerSettingsInterface, VoTableLayerSettingsInterfaceRO {
  set_altColumn(v: number): number;
  set_altType(v: AltTypes): AltTypes;
  set_altUnit(v: AltUnits): AltUnits;
  set_autoUpdate(v: boolean): boolean;
  set_beginRange(v: Date): Date;
  set_cartesianCustomScale(v: number): number;
  set_cartesianScale(v: AltUnits): AltUnits;
  // get_colorMap
  set_colorMapColumn(v: number): number;
  set_coordinatesType(v: CoordinatesType): CoordinatesType;
  set_dataSourceUrl(v: string): string;
  set_decay(v: number): number;
  set_dynamicData(v: boolean): boolean;
  set_endDateColumn(v: number): number;
  set_endRange(v: Date): Date;
  set_hyperlinkColumn(v: number): number;
  set_hyperlinkFormat(v: string): string;
  set_latColumn(v: number): number;
  set_lngColumn(v: number): number;
  set_markerColumn(v: number): number;
  set_markerIndex(v: number): number;
  // get_markerMix
  set_markerScale(v: MarkerScales): MarkerScales;
  set_nameColumn(v: number): number;
  set_plotType(v: PlotTypes): PlotTypes;
  set_pointScaleType(v: PointScaleTypes): PointScaleTypes;
  set_raUnits(v: RAUnits): RAUnits;
  set_scaleFactor(v: number): number;
  set_showFarSide(v: boolean): boolean;
  set_sizeColumn(v: number): number;
  set_startDateColumn(v: number): number;
  set_timeSeries(v: boolean): boolean;
  set_xAxisColumn(v: number): number;
  set_xAxisReverse(v: boolean): boolean;
  set_yAxisColumn(v: number): number;
  set_yAxisReverse(v: boolean): boolean;
  set_zAxisColumn(v: number): number;
  set_zAxisReverse(v: boolean): boolean;
}

// Now the actual types implemented in WWT.

/** A generic callback type. */
export interface Action {
  (): void;
}

/**
 * The base class for WWT annotations.
 * Annotations are draw by being added to an AnnotationBatch. Note that a given annotation
 * can be included in multiple annotation batches, though each batch will then create its own
 * set of graphics primitives for that annotation.
 *
 * Annotations have a `coordinateTransform` field which define how their (2D) coordinates are mapped
 * into 3D space. By default, annotations assume that they have equatorial coordinates (RA/Dec).
 * For convenience, we provide the transform for drawing annotations in galactic coordinates.
 */
export class Annotation implements AnnotationSettingsInterface {
  static readonly equatorialTo3dTransform: AnnotationCoordinateTransform;
  static readonly galacticTo3dTransform: AnnotationCoordinateTransform;

  //get_center
  get_id(): string;
  set_id(v: string): string;
  get_label(): string;
  set_label(v: string): string;
  /** Ranges between 0 and 1. */
  get_opacity(): number;
  set_opacity(v: number): number;
  get_showHoverLabel(): boolean;
  set_showHoverLabel(v: boolean): boolean;
  get_tag(): string;
  set_tag(v: string): string;
  get_coordinateTransform(): AnnotationCoordinateTransform;
  set_coordinateTransform(transform: AnnotationCoordinateTransform): void;

  hitTest(renderContext: RenderContext, ra: number, dec: number, x: number, y: number): boolean;
}

/**
 * An annotation batch is a container for a set of annotations, which will all be
 * "batched" and send to the GPU together. This improves performance
 * by reducing the number of draw calls.
 * Annotation batches all share a set of supporting primitives. Each time any
 * annotation in the batch changes, they must be regenerated if they have been
 * drawn already. It is best to group annotations that are likely to change together
 * into the same batch.
 *
 * Annotation batches support "transforms" which modify the current value of the render
 * context when drawing. This allows us to specify annotations in coordinates other than
 * equatorial (e.g. in alt/az) and only need to do this transformation once for the batch.
 * These transforms can either be static matrices, or functions with the signature
 * (context: RenderContext) => Matrix3d
 * to facilitate coordinate frames that are time-varying relative to equatorial, such as
 * horizontal coordinates.
 * We provide convenience functions for generating annotation batches in horizontal coordinates,
 * and for drawing annotations that are world-space "overlays", meaning that their position is
 * static relative to the viewport center, but their sizing is zoom-aware.
 */
export class AnnotationBatch {
    static createHorizontalBatch(): AnnotationBatch;
    static createOverlayBatch(position: Coordinates, roll: number, rollWithCamera: boolean): AnnotationBatch;

    readonly items: Annotation[];
    get_viewTransform(): BatchTransform;
    set_viewTransform(transform: BatchTransform): void;
    get_worldTransform(): BatchTransform;
    set_worldTransform(transform: BatchTransform): void;
    get_projectionTransform(): BatchTransform;
    set_projectionTransform(transform: BatchTransform): void;

    add(annotation: Annotation): void;
    remove(annotation: Annotation): void;
}

export type AnnotationCoordinateTransform = (x: number, y: number) => Vector3d;

/** Possible settings that can be applied to generic annotations.
 *
 * Specific annotation instances (e.g. Circles) can have additional settings.
 */
export type AnnotationSetting =
  // NOTE: isAnnotationSetting in engine-helpers needs to be kept in sync.
  ["id", string] |
  ["label", string] |
  ["opacity", number] |
  ["showHoverLabel", boolean] |
  ["tag", string];

export class ArrivedEventArgs {
  /** Get the current right ascension of the view, in hours. */
  get_RA(): number;

  /** Get the current declination of the view, in degrees. */
  get_dec(): number;

  /** Get the current viewport height, in degrees. */
  get_zoom(): number;
}

export interface ArrivedEventCallback {
  /** Called when the WWT view has arrived at a commanded position. */
  (si: ScriptInterface, args: ArrivedEventArgs): void;
}

export type BatchTransform = Matrix3d | ((rc: RenderContext) => Matrix3d);

export class CameraParameters {
  lat: number;
  lng: number;
  zoom: number;
  rotation: number;
  angle: number;
  raDec: boolean;
  opacity: number;
  target: SolarSystemObjects;
  targetReferenceFrame: string | null;
  //viewTarget: Vector3d;

  copy(): CameraParameters;
  get_RA(): number;
  set_RA(v: number): number;
  get_dec(): number;
  set_dec(v: number): number;
}

/** A simple circular annotation. */
export class Circle extends Annotation implements CircleAnnotationSettingsInterface {
  get_fill(): boolean;
  set_fill(v: boolean): boolean;
  get_fillColor(): string;
  /** The color is parsed using {@link Color.fromName}. */
  set_fillColor(v: string): string;
  get_lineColor(): string;
  /** The color is parsed using {@link Color.load}. */
  set_lineColor(v: string): string;
  /** This parameter currently DOES NOTHING because the WebGL renderer doesn't yet support parametrizable line widths. */
  get_lineWidth(): number;
  /** This parameter currently DOES NOTHING because the WebGL renderer doesn't yet support parametrizable line widths. */
  set_lineWidth(v: number): number;
  get_radius(): number;
  set_radius(v: number): number;
  get_skyRelative(): boolean;
  set_skyRelative(v: boolean): boolean;

  /** Set the position of this circle's center. */
  setCenter(xDeg: number, yDeg: number): void;
}

/** Possible settings that can be applied to Circle annotations. */
export type CircleAnnotationSetting =
  // NOTE: isCircleAnnotationSetting in engine-helpers needs to be kept in sync.
  AnnotationSetting |
  ["fill", boolean] |
  ["fillColor", string] |
  ["lineColor", string] |
  ["lineWidth", number] |
  ["radius", number] |
  ["skyRelative", boolean];

export class CollectionLoadedEventArgs {
  /** Get the URL of the collection that was just loaded. */
  get_url(): string;
}

export interface CollectionLoadedEventCallback {
  /** Called when the WWT engine has loaded a new collection.
   *
   * The collection is associated with a `Folder` object in the engine, but this
   * callback only provides the URL that was loaded.
   */
  (si: ScriptInterface, args: CollectionLoadedEventArgs): void;
}

export class Color {
  /** The alpha channel value, in the range 0 to 255 (inclusive). */
  a: number;

  /** The red channel value, in the range 0 to 255 (inclusive). */
  r: number;

  /** The green channel value, in the range 0 to 255 (inclusive). */
  g: number;

  /** The blue channel value, in the range 0 to 255 (inclusive). */
  b: number;

  /** The color name, if defined; otherwise an empty string. */
  name: string;

  /** If the color's *name* is non-empty, return that. Otherwise return its
   * textualization in the form `rgb(R,G,B)`. The alpha channel is ignored.
   */
  toFormat(): string;

  /** If the color's *name* is non-empty, return that. Otherwise return its
   * textualization in the form `#RRGGBB`, with hexadecimal values. The alpha
   * channel is ignored.
   */
  toString(): string;

  /** If the color's *name* is non-empty, return that. Otherwise return its
   * textualization in the form `AARRGGBB`, with hexadecimal values.
   */
  toSimpleHex(): string;
}

export namespace Color {
  /** Create a new color from individual ARGB components, each in the range 0-255. */
  export function fromArgb(a: number, r: number, g: number, b: number): Color;

  /** Create a color from its name, as defined by the following schemes:
   *
   * - A string of the form `x:A:R:G:B`, where `x` is any text not containing a colon,
   *   and ARGB are integers between 0 and 255.
   * - A string of the form `x:name`, where `x` is as above and `name` is lowercased
   *   and re-evaluated by this function.
   * - A hex code of the form `#RRGGBB`. Alpha is 255.
   * - A hex code of the form `AARRGGBB`, with no hash mark.
   * - The name of one of the HTML Known Colors in lowercase (https://www.w3schools.com/colors/colors_names.asp)
   * - Otherwise, white.
   */
  export function fromName(name: string): Color;

  /** Create a color from a hex string `RRGGBB` with alpha=255. */
  export function fromHex(hex: string): Color;

  /** Create a color from a hex string `AARRGGBB`. */
  export function fromSimpleHex(hex: string): Color;

  /** This function is the same as {@link Color.fromName}. */
  export function load(name: string): Color;
}

/** A mapping from scalar values to colors. */
export class ColorMapContainer {
  
  /** The list of colors that define the colormap */
  colors: Color[];

  /** Find the color in this map closest to the input scalar.
   *
   * The input value should be between 0 and 1. Zero maps to the first color in
   * the list; one to the last. Intermediate values map linearly. Out-of-bounds
   * values are clamped.
   */
  findClosestColor(value: number): Color;
}

export namespace ColorMapContainer {
  /** Create a new ColorMapContainer from the specified list of ARGB colors. */
  export function fromArgbList(colors: [number, number, number, number][]): ColorMapContainer;

  /** Create a new ColorMapContainer from the specified list of color hex codes,
   * each having the form `#rrggbb`. */
  export function fromStringList(colors: string[]): ColorMapContainer;

  /** Create a new ColorMapContainer from the named preset value.
   *
   * The presets are extracted from Matplotlib. Accepted built-in values include:
   *
   * - viridis
   * - plasma
   * - inferno
   * - magma
   * - cividis
   * - greys
   * - gray
   * - purples
   * - blues
   * - greens
   * - oranges
   * - reds
   * - rdylbu
   */
  export function fromNamedColormap(name: string): ColorMapContainer;

  /** Register a new named colormap. This colormap can then be retrieved from `fromNamedColormap`.
   *
   * Note that if you use an existing colormap name (including one of the defaults) as the
   * value of `name`, this will overwrite that entry in the colormap registry (and it will
   * no longer be accessible via `fromNamedColormap`).
   */
  export function registerNamedColormap(name: string, colormap: ColorMapContainer): void;

  /** Deregister the colormap with the given name, if one exists.
   *
   * Note that it is possible to deregister one of the build-in colormaps from the registry.
   */
  export function deregisterNamedColormap(name: string): void;
}

/** A class describing rise/set/transit details */
export class RiseSetDetails {
  constructor(bValid: boolean, rise: number, transit: number, set: number, neverRises: boolean);
  /** Whether the set of information is valid */
  bValid: boolean;
  /** The rise time */
  rise: number;
  /** The transit time */
  transit: number;
  /** The set time */
  set: number;
  /** If true, this means that the object never rises/sets */
  bNeverRises: boolean;
}

export class AstroCalc {
  /** Calculate rise/set/transit details given a time, location, and ra/dec values */
  static getRiseTransitSet(jd: number, lat: number, lng: number,
                           ra1: number, dec1: number, ra2: number,
                           dec2: number, ra3: number, dec3: number,
                           type: number): RiseSetDetails;
}

export class ConstellationFilter implements ConstellationFilterInterface {
  clone(): ConstellationFilter;
}

export class Constellations {
  static containment: Constellations;
  static fullNames: Record<string, string>;

  findConstellationForPoint(ra: number, dec: number): string;
}

export class Coordinates {
  constructor(ra: number, dec: number);
  get_RA(): number;
  set_RA(ra: number): void;
  get_dec(): number;
  set_dec(dec: number): void;
  get_lat(): number;
  set_lat(lat: number): void;
  get_lng(): number;
  set_lng(lng: number): void;
  get_alt(): number;
  set_alt(alt: number): void;
  get_az(): number;
  set_az(az: number): void;
  static fromRaDec(raHrs: number, decDeg: number): Coordinates;
  static fromLatLng(latDeg: number, lngDeg: number): Coordinates;
  static raDecTo3d(ra: number, dec: number): Vector3d;
  static equitorialToHorizon(equitorial: Coordinates, location: Coordinates, utc: Date): Coordinates;
}

/** The full EngineSetting type, which augments engine-types' BaseEngineSetting
 * with types that are only provided within the engine itself.
 */
// NOTE: isEngineSetting in engine-helpers needs to be kept in sync.
export type EngineSetting = BaseEngineSetting |
["altAzGridColor", Color] |
["constellationArtFilter", ConstellationFilter] |
["constellationBoundariesFilter", ConstellationFilter] |
["constellationBoundryColor", Color] |
["constellationFigureColor", Color] |
["constellationFiguresFilter", ConstellationFilter] |
["constellationNamesFilter", ConstellationFilter] |
["constellationSelectionColor", Color] |
["eclipticColor", Color] |
["eclipticGridColor", Color] |
["equatorialGridColor", Color] |
["galacticGridColor", Color] |
["precessionChartColor", Color];

export class FitsImage extends WcsImage {
  histogramMaxCount: number;
  width: number;
  height: number;
  numAxis: number;
  fitsProperties: FitsProperties;

  computeHistogram(count: number): number[];
}

export class FitsProperties {
  bZero: number;
  bScale: number;
  containsBlanks: boolean;
  blankValue: number;
  maxVal: number;
  minVal: number;
  lowerCut: number;
  upperCut: number;
  transparentBlack: boolean;
  colorMapName: string;
  scaleType: ScaleTypes;
}

export class Folder implements Thumbnail {
  get_browseable(): boolean;
  set_browseable(v: boolean): boolean;
  get_browseableSpecified(): boolean;
  set_browseableSpecified(v: boolean): boolean;
  get_children(): Thumbnail[] | null;
  get_dirty(): boolean;
  set_dirty(v: boolean): boolean;
  get_folders(): Folder[];
  set_folders(v: Folder[]): Folder[];
  get_group(): FolderGroup;
  set_group(v: FolderGroup): FolderGroup;
  get_imagesets(): Imageset[];
  set_imagesets(v: Imageset[]): Imageset[];
  get_isCloudCommunityItem(): boolean;
  get_isFolder(): boolean;
  get_isImage(): boolean;
  get_isTour(): boolean;
  get_msrCommunityId(): number;
  set_msrCommunityId(v: number): number;
  get_msrComponentId(): number;
  set_msrComponentId(v: number): number;
  get_name(): string;
  set_name(name: string): string;
  get_permission(): number;
  set_permission(v: number): number;
  get_places(): Place[];
  set_places(v: Place[]): Place[];
  get_readOnly(): boolean;
  set_readOnly(v: boolean): boolean;
  get_refreshInterval(): string;
  set_refreshInterval(v: string): string;
  get_refreshType(): FolderRefreshType;
  set_refreshType(v: FolderRefreshType): FolderRefreshType;
  get_refreshTypeSpecified(): boolean;
  set_refreshTypeSpecified(v: boolean): boolean;
  get_searchable(): boolean;
  set_searchable(v: boolean): boolean;
  get_subType(): string;
  set_subType(v: string): string;
  get_thumbnailUrl(): string;
  set_thumbnailUrl(url: string): string;
  //get_tours()
  //set_tours()
  get_type(): FolderType;
  set_type(v: FolderType): FolderType;
  get_url(): string;
  set_url(url: string): string;
  get_versionDependent(): boolean;
  set_versionDependent(v: boolean): boolean;

  loadFromUrl(url: string, complete: Action): void;
  addChildFolder(child: Folder): void;
  removeChildFolder(child: Folder): void;
  addChildPlace(place: Place): void;
  removeChildPlace(place: Place): void;
  refresh(): void;
  childLoadCallback(callback: Action): void;
}

export class FolderUp implements Thumbnail {
  get_name(): string;
  get_thumbnail(): Thumbnail;
  set_thumbnail(thumbnail: Thumbnail): Thumbnail;
  get_thumbnailUrl(): string;
  set_thumbnailUrl(url: string): string;
  get_isImage(): boolean;
  get_isTour(): boolean;
  get_isFolder(): boolean;
  get_isCloudCommunityItem(): boolean;
  get_readOnly(): boolean;
  get_children(): Thumbnail[] | null;
  parent: Folder;
}

/** An simple Version 4 GUID.
 *
 * Note that in WWT, GUID contents are not validated in any way upon creation.
 * The stringification of a {@link Guid} may therefore not follow the UUID4 standard
 * form.
 */
export class Guid {
  toString(): string;
}

export namespace Guid {
  /** Create a new, random GUID string (not an instance of the GUID class) */
  export function create(): string;

  /** Create a new GUID with a random value. */
  export function newGuid(): Guid;

  /** Create an instance of the GUID class from its string representation.
   *
   * In WWT, the input does not need to actually have the standard UUID4 format.
   * You can actually pass this function any string you want! It had really
   * better be globally unique, though, or you're going to run into problems.
   * */
  export function fromString(id: string): Guid;

  /** Create a v5 UUID from the given string.
   * The namespace used is a constant UUID specified in the implementation of the Guid class.
   */
  export function createFrom(Value: string): Guid;
}

/** Properties of HiPS imagesets */

export class HipsProperties {
  get_properties(): { [index: string]: string };

  get_catalogColumnInfo(): VoTable | null;
  set_catalogColumnInfo(vt: VoTable | null): VoTable | null;

  // Note: this is actually a CatalogSpreadSheetLayer subclass, but it doesn't
  // add any new APIs that we care about. But let's not expose the setter.
  get_catalogSpreadSheetLayer(): SpreadSheetLayer;
}

/** Imagery that can be displayed in WWT. */
export class Imageset implements Thumbnail {
  get_altUrl(): string;
  set_altUrl(url: string): string;

  get_bandPass(): BandPass;
  set_bandPass(bp: BandPass): BandPass;

  get_baseLevel(): number;
  set_baseLevel(bl: number): number;

  get_baseTileDegrees(): number;
  set_baseTileDegrees(v: number): number;

  get_bottomsUp(): boolean;
  set_bottomsUp(bu: boolean): boolean;

  get_centerX(): number;
  set_centerX(cx: number): number;

  get_centerY(): number;
  set_centerY(cy: number): number;

  get_children(): Thumbnail[];

  get_creditsText(): string;
  set_creditsText(ct: string): string;

  get_creditsUrl(): string;
  set_creditsUrl(cu: string): string;

  get_dataSetType(): ImageSetType;
  set_dataSetType(st: ImageSetType): ImageSetType;

  get_defaultSet(): boolean;
  set_defaultSet(ds: boolean): boolean;

  get_demUrl(): string;
  set_demUrl(url: string): string;

  get_elevationModel(): boolean;
  set_elevationModel(em: boolean): boolean;

  get_extension(): string;
  set_extension(ext: string): string;

  get_fitsProperties(): FitsProperties;

  get_generic(): boolean;
  set_generic(g: boolean): boolean;

  get_hipsProperties(): HipsProperties | null;

  get_imageSetID(): number;
  set_imageSetID(id: number): number;

  get_isCloudCommunityItem(): boolean;
  get_isFolder(): boolean;
  get_isImage(): boolean;
  get_isTour(): boolean;

  get_levels(): number;
  set_levels(levels: number): number;

  get_meanRadius(): number;
  set_meanRadius(mr: number): number;

  get_mercator(): boolean;
  set_mercator(m: boolean): boolean;

  get_name(): string;
  set_name(name: string): string;

  get_offsetX(): number;
  set_offsetX(ox: number): number;

  get_offsetY(): number;
  set_offsetY(oy: number): number;

  get_projection(): ProjectionType;
  set_projection(pt: ProjectionType): ProjectionType;

  get_readOnly(): boolean;

  get_referenceFrame(): string;
  set_referenceFrame(rf: string): string;

  get_rotation(): number;
  set_rotation(r: number): number;

  get_quadTreeTileMap(): string;
  set_quadTreeTileMap(qttm: string): string;

  get_singleImage(): boolean;
  set_singleImage(si: boolean): boolean;

  get_sparse(): boolean;
  set_sparse(s: boolean): boolean;

  get_thumbnailUrl(): string;
  set_thumbnailUrl(url: string): string;

  get_url(): string;
  set_url(url: string): string;

  get_wcsImage(): WcsImage | null;
  set_wcsImage(w: WcsImage | null): WcsImage | null;

  get_widthFactor(): number;
  set_widthFactor(f: number): number;

  get_activeUrl(): string;

  get_mirrorUrls(): string[];
  set_mirrorUrls(urls: string[]): string[];
  add_mirrorUrl(url: string): void;
  remove_mirrorUrl(url: string): void;

  getHashCode(): number;

  add_urlResolved(fn: (activeUrl: string) => void): void;
  get_urlResolvedFired(): boolean;
}

export namespace Imageset {
  export function create(
    name: string,
    url: string,
    dataSetType: ImageSetType,
    bandPass: BandPass,
    projection: ProjectionType,
    imageSetID: number,
    baseLevel: number,
    levels: number,
    unused_tileSize: null,
    baseTileDegrees: number,
    extension: string,
    bottomsUp: boolean,
    quadTreeMap: string,
    centerX: number,
    centerY: number,
    rotation: number,
    sparse: boolean,
    thumbnailUrl: string,
    defaultSet: boolean,
    elevationModel: boolean,
    widthFactor: number,
    offsetX: number,
    offsetY: number,
    creditsText: string,
    creditsUrl: string,
    demUrl: string,
    altUrl: string,
    meanRadius: number,
    referenceFrame: string
  ): Imageset;

  export function clone(): Imageset;
}

/** An imageset renderable as its own independent layer. */
export class ImageSetLayer extends Layer implements ImageSetLayerSettingsInterface {
  colorMapperName: string;

  // get_colorMapper(): ColorMapContainer
  get_colorMapperName(): string;
  set_colorMapperName(v: string): string;
  get_imageSet(): Imageset;
  set_imageSet(v: Imageset): Imageset;
  get_overrideDefaultLayer(): boolean;
  set_overrideDefaultLayer(v: boolean): boolean;
  get_renderSmooth(): boolean;
  set_renderSmooth(v: boolean): boolean;

  getFitsImage(): FitsImage | null;
  setImageScalePhysical(st: ScaleTypes, min: number, max: number): void;
  setImageScaleRaw(st: ScaleTypes, min: number, max: number): void;
  setImageZ(z: number): void;
}

export namespace ImageSetLayer {
  /** Create a new ImageSetLayer for the specified imageset. */
  export function create(set: Imageset): ImageSetLayer;
}

/** The full ImageSetLayerSetting type, which augments engine-types' BaseImageSetLayerSetting
 * with types that are only provided within the engine itself.
 */
export type ImageSetLayerSetting = LayerSetting | BaseImageSetLayerSetting;

export interface ImagesetLoadedCallback {
  (layer: ImageSetLayer): void;
}

/** Data returned when querying for dynamic catalog data within the current
 * view.
 *
 * See {@link RenderContext.getCatalogHipsDataInView}.
 * */
export interface InViewReturnMessage {
  /** The table data, as tab-separated values with Windows (\r\n) newlines. */
  table: string;

  /** A flag indicating whether the data-fetch operation was aborted,
   * potentially due to a timeout or hitting a limit on the amount of data to be
   * returned at once.
   * */
  aborted: boolean;
}

/** A callback for querying dynamic catalog data within the current view. */
export interface InViewReturnMessageCallback {
  (msg: InViewReturnMessage): void;
}

/** An abstract class for graphical layers that are incorporated into the WWT
 * rendering engine. */
export class Layer implements LayerSettingsInterface {
  id: Guid;
  loadedFromTour: boolean;
  tourDocument: TourDocument | null;
  /** The layer opacity, between 0 and 1. */
  opacity: number;
  opened: boolean;
  version: number;
  color: Color;
  enabled: boolean;
  astronomical: boolean;

  getFileStreamUrl(filename: string): string | null;

  get_astronomical(): boolean;
  set_astronomical(v: boolean): boolean;
  get_color(): Color;
  set_color(v: Color): Color;
  get_enabled(): boolean;
  set_enabled(v: boolean): boolean;
  get_endTime(): Date;
  set_endTime(v: Date): Date;
  get_fadeSpan(): number;
  set_fadeSpan(v: number): number;
  get_fadeType(): FadeType;
  set_fadeType(v: FadeType): FadeType;
  get_name(): string;
  set_name(v: string): string;
  get_opacity(): number;
  set_opacity(v: number): number;
  get_opened(): boolean;
  set_opened(v: boolean): boolean;
  get_referenceFrame(): string;
  set_referenceFrame(v: string): string;
  get_startTime(): Date;
  set_startTime(v: Date): Date;
  get_version(): number;
  set_version(v: number): number;
}

export namespace LayerManager {
  export function get_tourLayers(): boolean;
  export function set_tourLayers(v: boolean): boolean;

  /** Get the hierarchy of layers registered with the engine.
   *
   * This function returns a dictionary of {@link LayerMap} instances that define
   * the engine’s rendering hierarchy. This top-level dictionary contains only
   * the root reference frames used by the engine — typically, it has only two
   * entries, named `"Sun"` and `"Sky"`. Below the `"Sun"` map (in its
   * {@link LayerMap.childMaps} field) are found maps for the planets, and below
   * those are maps for their moons.
   *
   * See also {@link get_allMaps}, which returns the same collection of layer maps
   * but in a flattened hierarchy.
   */
  export function get_layerMaps(): { [name: string]: LayerMap }

  /** Get the flattened hierarchy of layers registered with the engine.
   *
   * This function returns a dictionary of {@link LayerMap} instances that define
   * the engine’s rendering hierarchy. The dictionary contains an entry for
   * every {@link LayerMap} registered with the engine. This is unlike the
   * `get_layerMaps()` interface, which only returns the “root” layer maps.
   * Because there is a layer map for every solar system planet and every known
   * moon thereof, this dictionary is quite large.
   *
   * The keying is done such that `allMaps[map.get_name()] = map`.
   */
  export function get_allMaps(): { [name: string]: LayerMap }

  /** Get the collection of all layers registered with the engine.
   *
   * The layer "list" is really an unordered dictionary of all registered
   * layers, keyed by each layer's stringified GUID. Given a {@link Layer} object,
   * you can get its key with `layer.id.toString()`. This list includes layers
   * that have been registered for all engine rendering modes, while only one
   * rendering mode is currently active at a time. So there are inevitably
   * layers in the collection that are not currently being rendered.
   */
  export function get_layerList(): { [guidtext: string]: Layer };

  export function add(layer: Layer, updateTree: boolean): void;
  export function addFitsImageSetLayer(imageset: ImageSetLayer, title: string): ImageSetLayer;
  export function addImageSetLayer(imageset: Imageset, title: string): ImageSetLayer;
  export function addSpreadsheetLayer(layer: SpreadSheetLayer, frame: string): void;
  export function createSpreadsheetLayer(frame: string, name: string, data: string): SpreadSheetLayer;
  export function deleteLayerByID(id: Guid, removeFromParent: boolean, updateTree: boolean): void;

  /** Add a new {@link VoTableLayer} to the manager with a default plot type.
   *
   * This is the same as {@link addVoTableLayerWithPlotType} with the plot type
   * defaulted to `PlotTypes.Circle`.
   * */
  export function addVoTableLayer(table: VoTable, title: string): VoTableLayer;

  /** Add a new {@link VoTableLayer} to the manager.
   *
   * @param table The {@link VoTable} that will underlie the new layer.
   * @param title The name that will be given to the new layer.
   * @param plotType The point plotting type that the new layer will use.
   * @returns The newly-created layer.
   * */
  export function addVoTableLayerWithPlotType(table: VoTable, title: string, plotType: PlotTypes): VoTableLayer;

  export function addObject3dLayerFromUrl(frame: string, name: string, url: string, format?: string): Object3dLayer;

  export function getMoonFile(url: string): void;
  export function initLayers(): void;
  export function mergeToursLayers(): void;
}

/** An alias for the type implicitly defined by the static
 * {@link LayerManager} namespace. */
export type LayerManagerObject = typeof LayerManager;

/** A collection of layers in a hierarchical tree.
 *
 * Each map includes a collection of zero or more {@link Layer}s rooted in its
 * reference frame (the {@link layers} list) as well as a collection of zero or more
 * child {@link LayerMap}s, which have reference frames that are defined relative to
 * this layer's reference frame (the {@link childMaps} dictionary).
 **/
export class LayerMap {
  childMaps: { [childName: string]: LayerMap };
  parent: LayerMap | null;
  layers: Layer[];
  open: boolean;
  enabled: boolean;
  loadedFromTour: boolean;
  //frame: ReferenceFrame;

  addChild(child: LayerMap): void;

  get_name(): string;
  set_name(v: string): string;
}

/** The full LayerSetting type, which augments engine-types' BaseLayerSetting
 * with types that are only provided within the engine itself.
 */
// NOTE: isLayerSetting in engine-helpers needs to be kept in sync.
export type LayerSetting = BaseLayerSetting |
["color", Color];

export class Object3d {
    flipHandedness: boolean;
    flipV: boolean;
    smooth: true;
    color: Color;
}

export class Object3dLayer extends Layer {
    objType: boolean;
    object3d: Object3d | null;

    get_heading(): number;
    set_heading(heading: number): number;
    get_pitch(): number;
    set_pitch(pitch: number): number;
    get_roll(): number;
    set_roll(roll: number): number;
    get_scale(): Vector3d;
    set_scale(scale: Vector3d): Vector3d;
    get_translate(): Vector3d;
    set_translate(translate: Vector3d): Vector3d;
}

export namespace Object3dLayer {
    export function fromUrl(url: string, format: string): Object3dLayer;
}

export class Place implements Thumbnail {
  annotation: string;
  angularSize: number;
  htmlDescription: string;

  get_annotation(): string;
  set_annotation(v: string): string;
  get_backgroundImageset(): Imageset | null;
  set_backgroundImageset(v: Imageset | null): Imageset | null;
  get_camParams(): CameraParameters;
  set_camParams(v: CameraParameters): CameraParameters;
  get_children(): Thumbnail[];
  get_classification(): Classification;
  set_classification(v: Classification): Classification;
  get_constellation(): string;
  set_constellation(v: string): string;
  get_dec(): number;
  set_dec(v: number): number;
  get_distance(): number;
  set_distance(v: number): number;
  get_elevation(): number;
  set_elevation(v: number): number;
  get_isCloudCommunityItem(): boolean;
  get_isFolder(): boolean;
  get_isImage(): boolean;
  get_isTour(): boolean;
  get_lat(): number;
  set_lat(v: number): number;
  get_lng(): number;
  set_lng(v: number): number;
  get_location3d(): Vector3d;
  get_magnitude(): number;
  set_magnitude(v: number): number;
  get_name(): string;
  get_names(): string[];
  set_names(v: string[]): string[];
  get_opacity(): number;
  set_opacity(v: number): number;
  get_RA(): number;
  set_RA(v: number): number;
  get_readOnly(): boolean;
  get_searchDistance(): number;
  set_searchDistance(v: number): number;
  get_studyImageset(): Imageset | null;
  set_studyImageset(v: Imageset | null): Imageset | null;
  //get_tag()
  //set_tag()
  get_target(): SolarSystemObjects;
  set_target(v: SolarSystemObjects): SolarSystemObjects;
  get_thumbnailUrl(): string;
  set_thumbnailUrl(v: string): string;
  get_type(): ImageSetType;
  set_type(v: ImageSetType): ImageSetType;
  get_url(): string;
  set_url(v: string): string;
  get_zoomLevel(): number;
  set_zoomLevel(v: number): number;

  updatePlanetLocation(jNow: number): void;
  asXml(elementName?: string): string;
}


/** A polygonal annotation. */
export class Poly extends Annotation implements PolyAnnotationSettingsInterface {
  get_fill(): boolean;
  set_fill(v: boolean): boolean;
  get_fillColor(): string;
  /** The color is parsed using {@link Color.fromName}. */
  set_fillColor(v: string): string;
  get_lineColor(): string;
  /** The color is parsed using {@link Color.load}. */
  set_lineColor(v: string): string;
  /** This parameter currently DOES NOTHING because the WebGL renderer doesn't yet support parametrizable line widths. */
  get_lineWidth(): number;
  /** This parameter currently DOES NOTHING because the WebGL renderer doesn't yet support parametrizable line widths. */
  set_lineWidth(v: number): number;

  /** Add a point to this annotation's definition. */
  addPoint(xDeg: number, yDeg: number): void;
}

/** Possible settings that can be applied to Poly annotations. */
export type PolyAnnotationSetting =
  // NOTE: isPolyAnnotationSetting in engine-helpers needs to be kept in sync.
  AnnotationSetting |
  ["fill", boolean] |
  ["fillColor", string] |
  ["lineColor", string] |
  ["lineWidth", number];

/** An annotation composed of a sequence of lines. */
export class PolyLine extends Annotation implements PolyLineAnnotationSettingsInterface {
  get_lineColor(): string;
  /** The color is parsed using {@link Color.load}. */
  set_lineColor(v: string): string;
  /** This parameter currently DOES NOTHING because the WebGL renderer doesn't yet support parametrizable line widths. */
  get_lineWidth(): number;
  /** This parameter currently DOES NOTHING because the WebGL renderer doesn't yet support parametrizable line widths. */
  set_lineWidth(v: number): number;

  /** Add a point to this annotation's definition. */
  addPoint(xDeg: number, yDeg: number): void;
}

/** Possible settings that can be applied to PolyLine annotations. */
export type PolyLineAnnotationSetting =
  // NOTE: isPolyLineAnnotationSetting in engine-helpers needs to be kept in sync.
  AnnotationSetting |
  ["lineColor", string] |
  ["lineWidth", number];

export interface ReadyEventCallback {
  /** Called when the WWT engine has finished its initialization. */
  (si: ScriptInterface): void;
}

export interface FrameCallback {
  /** A function that can be called on each frame */
  (si: ScriptInterface): void;
}

/** The core state of the WWT rendering engine.
 *
 * This class contains most of the information about the WWT camera, view
 * configuration, and core datasets being rendered.
 *
 * ### The Camera
 *
 * - {@link viewCamera}
 * - {@link targetCamera}
 *
 * ### Core Datasets
 *
 * - {@link get_backgroundImageset}, {@link set_backgroundImageset}
 * - {@link get_foregroundImageset}, {@link set_foregroundImageset}
 * - {@link get_catalogHipsImagesets}
 * - {@link addCatalogHips}, {@link removeCatalogHips}
 * - {@link getCatalogHipsDataInView}
 *
 * ### The Viewport
 *
 * - {@link width}, {@link height}
 */
export class RenderContext {
  height: number;
  width: number;
  lighting: boolean;
  space: boolean;
  viewCamera: CameraParameters;
  targetCamera: CameraParameters;
  alt: number;
  az: number;
  targetAlt: number;
  targetAz: number;
  targetAltitude: number;
  customTrackingParams: CameraParameters;
  perspectiveFov: number;
  nearPlane: number;

  get_backgroundImageset(): Imageset | null;
  set_backgroundImageset(v: Imageset | null): Imageset | null;

  /** Get a list of all active "catalog HiPS" imagesets.
   *
   * These are the items that have been added with the {@link addCatalogHips} API.
   *
   * @returns The list of active catalog HiPS imagesets
   * */
  get_catalogHipsImagesets(): Imageset[];

  get_dec(): number;
  get_foregroundImageset(): Imageset | null;
  set_foregroundImageset(v: Imageset | null): Imageset | null;
  get_fovAngle(): number;
  get_fovLocal(): number;
  set_fovLocal(): number;
  get_fovScale(): number;
  set_fovScale(v: number): number;
  get_nominalRadius(): number;
  set_nominalRadius(v: number): number;
  get_RA(): number;
  get_sandboxMode(): boolean;
  get_solarSystemCameraDistance(): number;
  get_solarSystemTrack(): SolarSystemObjects;
  set_solarSystemTrack(v: SolarSystemObjects): SolarSystemObjects;
  get_trackingFrame(): string;
  set_trackingFrame(v: string): string;
  get_twoSidedLighting(): boolean;
  set_twoSidedLighting(v: boolean): boolean;

  /** Add a new "catalog HiPS" imageset to the view.
   *
   * Each catalog HiPS imageset is associated with a {@link SpreadSheetLayer} that
   * is updated with dynamically-loaded data as the WWT camera moves around.
   * This API adds this layer to the {@link LayerManager} and invokes the *onLoad*
   * callback when the imageset's initial loading has completed.
   *
   * The caller must ensure that the *imageset* argument actually does
   * correspond to a "catalog HiPS" dataset.
   *
   * @param imageset The imageset to load.
   * @param onLoad An optional callback to invoke after the initial load is completed.
   * */
  addCatalogHips(imageset: Imageset, onLoad: Action | null): void;

  /** Fetch the subset of catalog HiPS data contained within the current view.
   *
   * The imageset should have been loaded with the {@link addCatalogHips} call. The
   * *limit* parameter should almost always be true, since if false the
   * data-fetch operation can potentially attempt to download and return
   * gigabytes of data.
   *
   * @param imageset The catalog HiPS imageset to query
   * @param limit If true, limit the amount of data returned
   * @param onComplete A callback to be invoked when the data have been fetched.
   * */
  getCatalogHipsDataInView(imageset: Imageset, limit: boolean, onComplete: InViewReturnMessageCallback): void;

  /** Remove a "catalog HiPS" imageset from the view.
   *
   * The argument must be an imageset previously passed to {@link addCatalogHips}.
   *
   * @param imageset The imageset to remove.
   * */
  removeCatalogHips(imageset: Imageset): void;

  getAltitudeForLatLongForPlanet(
    planetID: number,
    viewLat: number,
    viewLong: number
  ): number;
  onTarget(place: Place): boolean;

  get_view(): Matrix3d;
  get_world(): Matrix3d;
  get_projection(): Matrix3d;
}

export class ScriptInterface {
  /** The rendering settings associated with the viewer. */
  settings: Settings;

  /** Get the current right ascension of the view, in hours. */
  getRA(): number;

  /** Get the current declination of the view, in degrees. */
  getDec(): number;

  /** Check whether the engine is using the most optimal rendering technology (WebGL 2.0). */
  isUsingWebGl2(): boolean;

  /** Register a callback to be called when the WWT view arrives at a commanded
   * position.
   * */
  add_arrived(callback: ArrivedEventCallback): void;

  /** Deregister an "arrive" callback.
   *
   * The deregistration is performed by object equality check. Since the
   * callback in question is a function, if you want to use this function you
   * probably need to save the callback in some kind of variable for future
   * retrieval.
   */
  remove_arrived(callback: ArrivedEventCallback): void;

  /** Register a callback to be called when the engine completes loading a
   * WTML collection document that it was told to download.
   */
  add_collectionLoaded(callback: CollectionLoadedEventCallback): void;

  /** Deregister a "collectionLoaded" callback.
   *
   * The deregistration is performed by object equality check. Since the
   * callback in question is a function, if you want to use this function you
   * probably need to save the callback in some kind of variable for future
   * retrieval.
   */
  remove_collectionLoaded(callback: CollectionLoadedEventCallback): void;

  /** Register a callback to be called when the WWT engine has finished its
   * initialization.
   */
  add_ready(callback: ReadyEventCallback): void;

  /** Deregister a "ready" callback. */
  remove_ready(callback: ReadyEventCallback): void;

  /** Register a callback to be run on each frame */
  add_on_frame(callback: FrameCallback): void;

  /** Deregister a "frame" callback */
  remove_on_frame(callback: FrameCallback): void;

  /** Register a callback to be called when {@link WWTControl.loadTour} or
   * {@link WWTControl.playTour} have finished loading a tour.
   */
  add_tourReady(callback: ScriptInterfaceCallback): void;

  /** Deregister a "tourReady" callback. */
  remove_tourReady(callback: ScriptInterfaceCallback): void;

  /** Load a WTML collection and the imagesets that it contains.
   *
   * This function triggers a download of the specified URL, which should return
   * an XML document in the [WTML collection][wtml] format. Any `ImageSet`
   * entries in the collection, or `Place` entries containing image sets, will
   * be added to the WWT instance’s list of available imagery. Subsequent calls
   * to functions like {@link WWTControl.setForegroundImageByName} will be able to
   * locate the new imagesets and display them to the user.
   *
   * If the URL is not accessible due to CORS restrictions, the request will
   * automatically be routed through the WWT’s CORS proxying service.
   *
   * After the collection is successfully loaded, a `collectionLoaded` event
   * will be issued, which you can listen for using the {@link add_collectionLoaded}
   * method.
   *
   * [wtml]: https://docs.worldwidetelescope.org/data-guide/1/data-file-formats/collections/
   *
   * @param url The URL of the WTML collection file to load.
   * @param loadChildFolders Optional, Recursively load any child folders.
   * Defaults to False
   */
  loadImageCollection(url: string, loadChildFolders?: boolean): void;

  /** Set the opacity with which the foreground imageset is rendered.
   *
   * @param opacity The opacity, between 0 (invisible) and 100 (fully opaque).
   */
  setForegroundOpacity(opacity: number): void;

  /** Initiate the loading of a image set or single-file FITS layer.
   *
   * If the specified URL already exists in the image set collection, i.e. it
   * has previously been created with {@link loadImageCollection}, then this image set
   * is added to the view.
   *
   * If the specified URL is pointing to a FITS file, it will be downloaded and parsed.
   * This API is therefore insufficient for large datasets, since they become
   * impractical to download as whole files.
   *
   * Although this function will return an ImageSetLayer object immediately, the
   * FITS / image set information won't be ready until the FITS file / image set
   * is downloaded and parsed. The callback will be called after this completes.
   *
   * @param url The URL of a single-file FITS or
   * the URL of an image set as specified in the WTML used in loadImageCollection.
   * @param mode Tell WWT what type of layer you are Adding.
   * OR let WWT try to autodetect the type of the data.
   * @param name The name of the image set layer.
   * @param goto If true, camera will move to the center position of the image.
   */
  addImageSetLayer(
    url: string,
    mode: string,
    name: string,
    goto: boolean,
    callback: ImagesetLoadedCallback
  ): ImageSetLayer;

  /** Change the ImageSetLayer position in the layer stack. */
  setImageSetLayerOrder(id: string, order: number): void;

  /** Create a circle annotation.
   *
   * It is *not* automatically added to the renderer. Use {@link addAnnotation} to do that.
   */
  createCircle(fill: boolean): Circle;

  /** Create a polygonal annotation.
   *
   * It is *not* automatically added to the renderer. Use {@link addAnnotation} to do that.
   */
  createPolygon(fill: boolean): Poly;

  /** Create a multi-line annotation.
   *
   * It is *not* automatically added to the renderer. Use {@link addAnnotation} to do that.
   */
  createPolyLine(unused: boolean): PolyLine;

  /** Add an annotation batch to the renderer */
  addAnnotationBatch(batch: AnnotationBatch, name: string): void;

  /** Remove an annotation batch from the renderer */
  removeAnnotationBatch(batch: string | AnnotationBatch): void;

  /** Add an annotation to the renderer. */
  addAnnotation(ann: Annotation, batch?: string | AnnotationBatch): void;

  /** Remove an annotation from the renderer. */
  removeAnnotation(ann: Annotation, batch?: string | AnnotationBatch): void;

  /** Remove annotations from the renderer. 
    * If a batch is specified, only the annotations from that batch are removed.
    * Otherwise, all annotations are removed.
    */
  clearAnnotations(batch?: string | AnnotationBatch): void;

  addTextBatch(batch: Text3dBatch, name: string): void;
  removeTextBatch(batch: string | Text3dBatch): void;
  clearTextBatches(): void;
  applyTextBatchSetting(batch: string | Text3dBatch, setting: TextBatchSetting): void;
  getTextBatches(): Record<string, TextBatchData>;
  getTextItems(batch: string | Text3dBatch): Text3d[];

  addText(text: string, position: Vector3d, up: Vector3d, scale: number, batch: string | Text3dBatch): Text3d | null;
  removeText(text3d: Text3d, batch: string | Text3dBatch): void;
}

/** A generic {@link ScriptInterface} callback. */
export interface ScriptInterfaceCallback {
  (si: ScriptInterface): void;
}

/** A variety of settings for the WWT rendering engine. */
export class Settings implements EngineSettingsInterface {
  get_constellationFigureColor(): string;
  set_constellationFigureColor(v: string): string;
  get_constellationBoundryColor(): string;
  set_constellationBoundryColor(v: string): string;
  get_constellationSelectionColor(): string;
  set_constellationSelectionColor(v: string): string;
  get_constellationLabelsColor(): string;
  set_constellationLabelsColor(v: string): string;
  get_showCrosshairs(): boolean;
  set_showCrosshairs(v: boolean): boolean;
  get_smoothPan(): boolean;
  set_smoothPan(v: boolean): boolean;
  get_crosshairsColor(): string;
  set_crosshairsColor(v: string): string;
  get_actualPlanetScale(): boolean;
  set_actualPlanetScale(v: boolean): boolean;
  get_fovCamera(): number;
  get_fovEyepiece(): number;
  get_fovTelescope(): number;
  get_locationAltitude(): number;
  set_locationAltitude(v: number): number;
  get_locationLat(): number;
  set_locationLat(v: number): number;
  get_locationLng(): number;
  set_locationLng(v: number): number;
  get_showClouds(): boolean;
  get_showConstellationBoundries(): boolean;
  set_showConstellationBoundries(v: boolean): boolean;
  get_showConstellationFigures(): boolean;
  set_showConstellationFigures(v: boolean): boolean;
  get_showConstellationSelection(): boolean;
  set_showConstellationSelection(v: boolean): boolean;
  get_showEcliptic(): boolean;
  set_showEcliptic(v: boolean): boolean;
  get_showEclipticCircle(): boolean;
  set_showEclipticCircle(v: boolean): boolean;
  get_showElevationModel(): boolean;
  set_showElevationModel(v: boolean): boolean;
  get_showFieldOfView(): boolean;
  get_showGrid(): boolean;
  set_showGrid(v: boolean): boolean;
  get_showHorizon(): boolean;
  set_showHorizon(v: boolean): boolean;
  get_showHorizonPanorama(): boolean;
  get_showMoonsAsPointSource(): boolean;
  get_showSolarSystem(): boolean;
  set_showSolarSystem(v: boolean): boolean;
  get_localHorizonMode(): boolean;
  set_localHorizonMode(v: boolean): boolean;
  get_galacticMode(): boolean;
  set_galacticMode(v: boolean): boolean;
  get_solarSystemStars(): boolean;
  set_solarSystemStars(v: boolean): boolean;
  get_solarSystemMilkyWay(): boolean;
  set_solarSystemMilkyWay(v: boolean): boolean;
  get_solarSystemCosmos(): boolean;
  set_solarSystemCosmos(v: boolean): boolean;
  get_solarSystemOrbits(): boolean;
  set_solarSystemOrbits(v: boolean): boolean;
  get_solarSystemOverlays(): boolean;
  set_solarSystemOverlays(v: boolean): boolean;
  get_solarSystemLighting(): boolean;
  set_solarSystemLighting(v: boolean): boolean;
  get_solarSystemMultiRes(): boolean;
  set_solarSystemMultiRes(v: boolean): boolean;
  get_solarSystemScale(): number;
  set_solarSystemScale(v: number): number;
  get_showEquatorialGridText(): boolean;
  set_showEquatorialGridText(v: boolean): boolean;
  get_equatorialGridColor(): Color;
  set_equatorialGridColor(v: Color): Color;
  get_showGalacticGrid(): boolean;
  set_showGalacticGrid(v: boolean): boolean;
  get_showGalacticGridText(): boolean;
  set_showGalacticGridText(v: boolean): boolean;
  get_galacticGridColor(): Color;
  set_galacticGridColor(v: Color): Color;
  get_showEclipticGrid(): boolean;
  set_showEclipticGrid(v: boolean): boolean;
  get_showEclipticGridText(): boolean;
  set_showEclipticGridText(v: boolean): boolean;
  get_eclipticGridColor(): Color;
  set_eclipticGridColor(v: Color): Color;
  get_showEclipticOverviewText(): boolean;
  set_showEclipticOverviewText(v: boolean): boolean;
  get_eclipticColor(): Color;
  set_eclipticColor(v: Color): Color;
  get_showAltAzGrid(): boolean;
  set_showAltAzGrid(v: boolean): boolean;
  get_showAltAzGridText(): boolean;
  set_showAltAzGridText(v: boolean): boolean;
  get_altAzGridColor(): Color;
  set_altAzGridColor(v: Color): Color;
  get_showPrecessionChart(): boolean;
  set_showPrecessionChart(v: boolean): boolean;
  get_precessionChartColor(): Color;
  set_precessionChartColor(v: Color): Color;
  get_showConstellationPictures(): boolean;
  set_showConstellationPictures(v: boolean): boolean;
  get_showConstellationLabels(): boolean;
  set_showConstellationLabels(v: boolean): boolean;
  get_constellationLabelsHeight(): number;
  set_constellationLabelsHeight(v: number): number;
  get_solarSystemCMB(): boolean;
  set_solarSystemCMB(v: boolean): boolean;
  get_solarSystemMinorPlanets(): boolean;
  set_solarSystemMinorPlanets(v: boolean): boolean;
  get_solarSystemPlanets(): boolean;
  set_solarSystemPlanets(v: boolean): boolean;
  get_showEarthSky(): boolean;
  set_showEarthSky(v: boolean): boolean;
  get_solarSystemMinorOrbits(): boolean;
  set_solarSystemMinorOrbits(v: boolean): boolean;
  get_constellationsEnabled(): string;
  set_constellationsEnabled(v: string): string;
  get_constellationFiguresFilter(): ConstellationFilter;
  set_constellationFiguresFilter(v: ConstellationFilter): ConstellationFilter;
  get_constellationBoundariesFilter(): ConstellationFilter;
  set_constellationBoundariesFilter(v: ConstellationFilter): ConstellationFilter;
  get_constellationNamesFilter(): ConstellationFilter;
  set_constellationNamesFilter(v: ConstellationFilter): ConstellationFilter;
  get_constellationArtFilter(): ConstellationFilter;
  set_constellationArtFilter(v: ConstellationFilter): ConstellationFilter;
  get_showSkyOverlays(): boolean;
  set_showSkyOverlays(v: boolean): boolean;
  get_showConstellations(): boolean;
  set_showConstellations(v: boolean): boolean;
  get_showSkyNode(): boolean;
  set_showSkyNode(v: boolean): boolean;
  get_showSkyGrids(): boolean;
  set_showSkyGrids(v: boolean): boolean;
  get_showSkyOverlaysIn3d(): boolean;
  set_showSkyOverlaysIn3d(v: boolean): boolean;
  get_earthCutawayView(): boolean;
  set_earthCutawayView(v: boolean): boolean;
  get_showISSModel(): boolean;
  set_showISSModel(v: boolean): boolean;
  get_milkyWayModel(): boolean;
  set_milkyWayModel(v: boolean): boolean;
  get_minorPlanetsFilter(): number;
  set_minorPlanetsFilter(v: number): number;
  get_planetOrbitsFilter(): number;
  set_planetOrbitsFilter(v: number): number;
  get_constellations(): boolean;
  set_constellations(v: boolean): boolean;
  get_renderBackgroundSmooth(): boolean;
  set_renderBackgroundSmooth(v: boolean): boolean;
  get_renderForegroundSmooth(): boolean;
  set_renderForegroundSmooth(v: boolean): boolean;

  static get_active(): Settings;
}

export namespace SpaceTimeController {
  /** Have the WWT clock immediately lock onto to the system clock.
   *
   * This function not only has the effect of calling {@link set_syncToClock} with a
   * true argument, it also sets the offset between the two clocks to be zero.
   */
  export function syncTime(): void;

  /** Get the current time as a JavaScript Date in the UTC timescale. */
  export function get_now(): Date;

  /** Set the current time as a JavaScript Date in the UTC timescale.
   *
   * @param date The date.
   * @returns The date that was just set.
   */
  export function set_now(date: Date): Date;

  /** Get the current internal time of the WWT clock as a JavaScript Date.
   *
   * In some situations (such as frame-dumping mode for video capture), this will
   * not be in sync with the current actual time.
   */
  export function get_metaNow(): Date;

  /** Get whether the WWT clock moves at the same rate as the system clock.
   *
   * Note that this value may be true but there may still be a constant offset
   * between the two clocks.
   */
  export function get_syncToClock(): boolean;

  /** Set whether the WWT clock moves at the same rate as the system clock.
   *
   * @param sync Whether the clock rates are to be synchronized.
   * @returns The input argument.
   *
   * If set to false, the WWT clock will stop advancing, ignoring the value of
   * {@link get_timeRate}. If set to true, the WWT clock will resume advancing from
   * where it left off, possibly inducing an offset between the WWT clock and
   * the system clock.
   */
  export function set_syncToClock(sync: boolean): boolean;

  /** Get the rate at which the WWT clock advances relative to the system time.
   *
   * A value of 1 means that the two clocks stay in sync. A value of 10 means
   * that time in WWT proceeds 10 times faster than system time. The rate may be
   * negative.
   */
  export function get_timeRate(): number;

  /** Set the rate at which the WWT clock advances relative to the system time.
   *
   * @param rate The rate factor.
   * @returns The input argument.
   *
   * A value of 1 means that the two clocks stay in sync. A value of 10 means
   * that time in WWT proceeds 10 times faster than system time. The rate may be
   * negative.
   *
   * Do not set the rate to zero. Instead, call {@link set_syncToClock} with a false
   * argument.
   */
  export function set_timeRate(rate: number): number;

  /** Get the current time as a Julian date in the UTC timescale (which is
   * problematic)
   *
   * Julian dates measure time as a continuous number of days since a reference
   * point far in the past. Dates around the present will be numbers larger than
   * 2.4 million.
   *
   * Note that it is not rigorously correct to express UTC times as Julian
   * dates, because it is not well-defined how to handle leap seconds. As such,
   * the accuracy of time-dependent computations in WWT should only be
   * trusted to granularities of about a minute.
   */
  export function get_jNow(): number;

  /** Convert a Julian date to a JavaScript UTC datetime.
   *
   * @param jdate The Julian date, usually a number around 2.4 million.
   * @returns A Javascript datetime.
   *
   * See {@link get_jNow} for commentary on this conversion, which is not rigorously
   * correct and can only be trusted to granularities of less than around a
   * minute.
   */
  export function julianToUtc(jdate: number): Date;

  /** Convert a JavaScript UTC datetime to a Julian date.
   *
   * @param date The datetime.
   * @returns A Julian date.
   *
   * See {@link get_jNow} for commentary on this conversion, which is not rigorously
   * correct and can only be trusted to granularities of less than around a
   * minute.
   */
  export function utcToJulian(date: Date): number;
}

/** An alias for the type implicitly defined by the static
 * {@link SpaceTimeController} namespace. */
export type SpaceTimeControllerObject = typeof SpaceTimeController;


/**
 * A type defining the function signature for a filter function to be used in {@link SpreadSheetLayer.set_filter}.
 *
 * @param row An array of string values representing the current item. The order matches the order of columns in the table data.
 * @param header The header row (column names) for the layer's data
 * @param index The index of the row in the table layer data.
 * @param layer A reference to the layer.
 * @returns Whether the point should be displayed.
 */
export type SpreadSheetLayerFilter = (row: string[], header: string[], index: number, layer: SpreadSheetLayer) => boolean;

/** A tabular data layer. */
export class SpreadSheetLayer extends Layer implements SpreadSheetLayerSettingsInterface {
  colorMapperName: string;

  get_altColumn(): number;
  set_altColumn(v: number): number;
  get_altType(): AltTypes;
  set_altType(v: AltTypes): AltTypes;
  get_altUnit(): AltUnits;
  set_altUnit(v: AltUnits): AltUnits;
  get_barChartBitmask(): number;
  set_barChartBitmask(v: number): number;
  get_beginRange(): Date;
  set_beginRange(v: Date): Date;
  /** 
    * Note: borders are only supported by the "filled" plot types.
    * When using other plot types, this setting will have no effect
    */
  get_bordered(): boolean;
  set_bordered(v: boolean): boolean;
  get_cartesianCustomScale(): number;
  set_cartesianCustomScale(v: number): number;
  get_cartesianScale(): AltUnits;
  set_cartesianScale(v: AltUnits): AltUnits;
  // get_colorMap
  get_colorMapColumn(): number;
  set_colorMapColumn(v: number): number;
  get_colorMapper(): ColorMapContainer;
  get_colorMapperName(): string;
  set_colorMapperName(v: string): string;
  get_coordinatesType(): CoordinatesType;
  set_coordinatesType(v: CoordinatesType): CoordinatesType;
  get_decay(): number;
  set_decay(v: number): number;
  get_depthBuffered(): boolean | null;
  set_depthBuffered(v: boolean | null): boolean | null;
  get_dynamicColor(): boolean;
  set_dynamicColor(v: boolean): boolean;
  get_dynamicData(): boolean;
  set_dynamicData(v: boolean): boolean;
  get_endDateColumn(): number;
  set_endDateColumn(v: number): number;
  get_endRange(): Date;
  set_endRange(v: Date): Date;
  get_geometryColumn(): number;
  set_geometryColumn(v: number): number;
  get_header(): string[];
  get_hyperlinkColumn(): number;
  set_hyperlinkColumn(v: number): number;
  get_hyperlinkFormat(): string;
  set_hyperlinkFormat(v: string): string;
  get_latColumn(): number;
  set_latColumn(v: number): number;
  get_lngColumn(): number;
  set_lngColumn(v: number): number;
  get_markerColumn(): number;
  set_markerColumn(v: number): number;
  get_markerIndex(): number;
  set_markerIndex(v: number): number;
  // get_markerMix
  get_markerScale(): MarkerScales;
  set_markerScale(v: MarkerScales): MarkerScales;
  get_nameColumn(): number;
  set_nameColumn(v: number): number;
  get_normalizeColorMap(): boolean;
  set_normalizeColorMap(v: boolean): boolean;
  get_normalizeColorMapMax(): number;
  set_normalizeColorMapMax(v: number): number;
  get_normalizeColorMapMin(): number;
  set_normalizeColorMapMin(v: number): number;
  get_normalizeSize(): boolean;
  set_normalizeSize(v: boolean): boolean;
  get_normalizeSizeClip(): boolean;
  set_normalizeSizeClip(v: boolean): boolean;
  get_normalizeSizeMax(): number;
  set_normalizeSizeMax(v: number): number;
  get_normalizeSizeMin(): number;
  set_normalizeSizeMin(v: number): number;
  get_plotType(): PlotTypes;
  set_plotType(v: PlotTypes): PlotTypes;
  get_pointScaleType(): PointScaleTypes;
  set_pointScaleType(v: PointScaleTypes): PointScaleTypes;
  get_raUnits(): RAUnits;
  set_raUnits(v: RAUnits): RAUnits;
  get_scaleFactor(): number;
  set_scaleFactor(v: number): number;
  get_showFarSide(): boolean;
  set_showFarSide(v: boolean): boolean;
  get_sizeColumn(): number;
  set_sizeColumn(v: number): number;
  get_startDateColumn(): number;
  set_startDateColumn(v: number): number;
  get_timeSeries(): boolean;
  set_timeSeries(v: boolean): boolean;
  get_xAxisColumn(): number;
  set_xAxisColumn(v: number): number;
  get_xAxisReverse(): boolean;
  set_xAxisReverse(v: boolean): boolean;
  get_yAxisColumn(): number;
  set_yAxisColumn(v: number): number;
  get_yAxisReverse(): boolean;
  set_yAxisReverse(v: boolean): boolean;
  get_zAxisColumn(): number;
  set_zAxisColumn(v: number): number;
  get_zAxisReverse(): boolean;
  set_zAxisReverse(v: boolean): boolean;

  /** Return the data in this table that are within the current camera view, as
   * tab-separated values with Windows (\r\n) newlines. All columns defined in
   * the table header are returned.
   *
   * This function is useful for HiPS catalog layers, which will responsively
   * update their contents as the camera moves around. You can use this function
   * to enable workflows where the user interactively zooms in on an area of
   * interest, then wishes to "export" the selected data for further analysis.
   *
   * @return The data, as tab-separated values with Windows (\r\n) newlines.
   */
  getTableDataInView(): string;

  /** Guess header semantics using a {@link VoTable} with similarly named columns as
   * a reference. This can exploit the typed "UCD" annotations associated with
   * such tables.
   *
   * @param votable The table template to use.
   **/
  guessHeaderAssignmentsFromVoTable(votable: VoTable): void;

  updateData(data: string, purgeOld: boolean, purgeAll: boolean, hasHeader: boolean): boolean;

  /**
   * Set a filter to allow masking a subset of the layer's points.
   * At a low level, setting a filter writes to a separate WebGL buffer that stores the layer's mask.
   * This means that setting a filter does not involve re-creating the primary buffer.
   * Due to the practical impossibility of serializing an arbitrary JavaScript function,
   * the filter will not be serialized with the layer.
   *
   * @param filter The filter function that determines which points are rendered. Only points for
   * which the filter returns true are rendered.
   * @param dynamic Whether the filter should be evaluated once when set (false) or on each frame (true)
   */
  set_filter(filter: SpreadSheetLayerFilter, dynamic: boolean): void;

  /**
   * Unset the filter for the layer. This is the same as calling `set_filter(null, false)`.
   */
  remove_filter(): void;
}

/** The full SpreadSheetLayerSetting type, which augments engine-types'
 * BaseSpreadSheetLayerSetting with types that are only provided within the
 * engine itself.
 */
export type SpreadSheetLayerSetting = LayerSetting | BaseSpreadSheetLayerSetting;

export class Text3d {
    constructor(center: Vector3d, up: Vector3d, text: string, fontsize?: number, scale?: number);

    center: Vector3d;
    up: Vector3d;
    text: string;
}

export class Text3dBatch {
    constructor(height: number);
    static createHorizontalBatch(height: number): Text3dBatch;
    static createOverlayBatch(height: number, position: Coordinates, roll: number, rollWithCamera: boolean): Text3dBatch;

    get_viewTransform(): BatchTransform;
    set_viewTransform(transform: BatchTransform): void;
    get_worldTransform(): BatchTransform;
    set_worldTransform(transform: BatchTransform): void;
    get_projectionTransform(): BatchTransform;
    set_projectionTransform(transform: BatchTransform): void;

    add(item: Text3d): void;
    draw(renderContext: RenderContext, opacity: number, color: Color): void;
    clear(): void;
}

export interface TextBatchData {
  batch: Text3dBatch;
  color?: string;
  size?: string;
}

export type TextBatchSetting = ["size", number] | ["color", Color] | ["opacity", number];

/** A class that represents the current cache of loaded tiles. */
export class TileCache {
  /** Clear the current cache of tiles */
  static clearCache(): void;
}

/** A WWT tour. */
export class TourDocument {
  /** Get this tour's "attributes and credits" text.
   *
   * TODO: determine and document any markup / formatting semantics.
   */
  get_attributesAndCredits(): string;

  /** Set this tour's "attributes and credits" text". */
  set_attributesAndCredits(aandc: string): string;

  /** Get the "author URL" of this tour. */
  get_authorUrl(): string;

  /** Set the "author URL" of this tour. */
  set_authorUrl(title: string): string;

  /** Get the index number of the currently active tour stop.
   *
   * In principle, this should maybe be a property of a tour player, not a tour
   * document, but here we are. This will be negative if the tour isn't
   * currently playing.
   */
  get_currentTourstopIndex(): number;

  /** Get this tour's description.
   *
   * TODO: document any markup semantics, etc.
   */
  get_description(): string;

  /** Set this tour's description. */
  set_description(desc: string): string;

  /** Get the tour's run-time, in milliseconds. An integer. */
  get_runTime(): number;

  /** Get this tour's title. */
  get_title(): string;

  /** Set this tour's title. */
  set_title(title: string): string;

  /** Get the set of stops that comprise this tour. */
  get_tourStops(): TourStop[];

  //get_author();
  //get_authorContactText();
  //get_authorEmailOther();
  //get_authorEmail();
  //get_authorImageUrl();
  //get_authorImage();
  //get_authorPhone();
  //get_authorThumbnailFilename();
  //get_editMode();
  //get_fileName();
  //get_id();
  //get_keywords(): string;
  //get_level(): UserLevel;
  //get_objects(): string;
  //get_organizationUrl();
  //get_orgName();
  //get_orgUrl();
  //get_tagId();
  //get_taxonomy(): string;
  //get_tourDirty();
  //get_tourThumbnailFilename();
  //get_type(): Classification;
  //get_workingDirectory();

  /** Calculate how much time must elapse in the tour playback to reach
   * the specified tour stop.
   *
   * @param index The index number of the tour stop to query
   * @returns The amount of time, in seconds.
   */
  elapsedTimeTillTourstop(index: number): number;

  /** Get the stop index of a tour stop, given its identifier.
   *
   * If the ID is the empty string or "Next", the current tour stop index *will
   * be incremented* and returned.
   *
   * @param id The tour stop ID, or an empty string or "Next"
   * @returns The tour stop index
   */
  getTourStopIndexByID(id: string): number;

  /** Get the tour document as an XML string */
  getTourXML(): string;

  /** Get a representation of the tour as a blob */
  saveToBlob(): Blob;
}

/** A class that manages editing a tour.
 *
 * Currently, only a small amount of this class's functionality
 * is exposed to TypeScript.
 */
export class TourEditTab {

  /** Add a slide to the current tour.
   *
   * @param insert Whether to insert the new slide after the current tour stop.
   * If false, the slide is added to the end of the tour.
  */
  addSlide(insert: boolean): void;

  /** Get the current tour. */
  get_tour(): TourDocument | null;
}

export interface TourEndedCallback {
  /** Called when a {@link TourPlayer} has finished playing its tour. */
  (player: TourPlayer): void;
}


/** An object that manages the playback of a tour.
 *
 * Each {@link TourPlayer} may be associated with an underlying {@link TourDocument},
 * which defines the tour in question. It may be accessed using the {@link get_tour}
 * method.
 */
export class TourPlayer implements UiController {
  /** Get the tour associated with this tour player, if there is one. */
  get_tour(): TourDocument | null;

  /** Set the tour associated with this tour player. */
  set_tour(tour: TourDocument | null): TourDocument | null;

  /** Get whether this player will leave slide {@link Settings} applied when it stops. */
  get_leaveSettingsWhenStopped(): boolean;

  /** Set whether this player will leave slide {@link Settings} applied when it stops. */
  set_leaveSettingsWhenStopped(v: boolean): boolean;

  /** Force the currently playing tour to advance to the next slide. */
  nextSlide(): void;

  /** Start or resume playing the current tour.
   *
   * TODO: clarify semantics about where we start from. Beginning of the current
   * slide, I think?
   */
  play(): void;

  /** Start playing the current tour from the beginning of the specified stop.
   */
  playFromTourstop(stop: TourStop): void;

  /** Stop playing the current tour.
   *
   * TODO: clarify how this differs from `pauseTour`.
   */
  stop(ignored: boolean): void;

  /** Stop playing the current tour, if needed, and clear the current tour document. */
  close(): void;

  /** Toggle the playback state of the current tour, to or from paused. */
  pauseTour(): void;
}

// Static TourPlayer methods.
export namespace TourPlayer {
  /** Get whether a player is currently actually playing its tour.
   *
   * Note that this is a static method on the TourPlayer class, even though most
   * player state is associated with class instances.
   */
  export function get_playing(): boolean;

  //export function set_playing(v: boolean): boolean;

  /** Register a callback to be called when a tour player finishes playing its
   * tour. Note that this function is static.
   */
  export function add_tourEnded(callback: TourEndedCallback): void;

  /** Deregister a "tourEnded" callback.
   *
   * The deregistration is performed by object equality check. Since the
   * callback in question is a function, if you want to use this function you
   * probably need to save the callback in some kind of variable for future
   * retrieval.
   */
  export function remove_tourEnded(callback: TourEndedCallback): void;
}


/** A stop in a {@link TourDocument}. */
export class TourStop implements SettingsInterface {
  get_description(): string;
  set_description(desc: string): string;
  /** Get the stop duration, in integer milliseconds */
  get_duration(): number;
  set_duration(value: number): number;
  /** Get the place that defines the ending camera position of this stop. */
  get_endTarget(): Place;
  set_endTarget(p: Place): Place;
  get_id(): string;
  set_id(id: string): string;
  get_name(): string;
  set_name(name: string): string;
  /** Get the place that defines the starting camera position of this stop. */
  get_target(): Place;
  set_target(p: Place): Place;
  get_tourStopType(): ImageSetType;
  get_tweenPosition(): number;
  set_tweenPosition(value: number): number;

  // get_overlays()
  // layers: Guid=>LayerInfo dict

  // SettingsInterface:
  get_actualPlanetScale(): boolean;
  get_constellationArtFilter(): ConstellationFilterInterface;
  get_constellationBoundariesFilter(): ConstellationFilterInterface;
  get_constellationFiguresFilter(): ConstellationFilterInterface;
  get_constellationNamesFilter(): ConstellationFilterInterface;
  get_constellationsEnabled(): string;
  get_earthCutawayView(): boolean;
  get_fovCamera(): number;
  get_fovEyepiece(): number;
  get_fovTelescope(): number;
  get_galacticMode(): boolean;
  get_localHorizonMode(): boolean;
  get_locationAltitude(): number;
  get_locationLat(): number;
  get_locationLng(): number;
  get_milkyWayModel(): boolean;
  get_minorPlanetsFilter(): number;
  get_planetOrbitsFilter(): number;
  get_showAltAzGrid(): boolean;
  get_showAltAzGridText(): boolean;
  get_showClouds(): boolean;
  get_showConstellationBoundries(): boolean;
  get_showConstellationFigures(): boolean;
  get_showConstellationLabels(): boolean;
  get_showConstellationPictures(): boolean;
  get_showConstellationSelection(): boolean;
  get_showConstellations(): boolean;
  get_showEarthSky(): boolean;
  get_showEcliptic(): boolean;
  get_showEclipticGrid(): boolean;
  get_showEclipticGridText(): boolean;
  get_showEclipticOverviewText(): boolean;
  get_showElevationModel(): boolean;
  get_showEquatorialGridText(): boolean;
  get_showFieldOfView(): boolean;
  get_showGalacticGrid(): boolean;
  get_showGalacticGridText(): boolean;
  get_showGrid(): boolean;
  get_showHorizon(): boolean;
  get_showHorizonPanorama(): boolean;
  get_showISSModel(): boolean;
  get_showMoonsAsPointSource(): boolean;
  get_showPrecessionChart(): boolean;
  get_showSkyGrids(): boolean;
  get_showSkyNode(): boolean;
  get_showSkyOverlays(): boolean;
  get_showSkyOverlaysIn3d(): boolean;
  get_showSolarSystem(): boolean;
  get_solarSystemCMB(): boolean;
  get_solarSystemCosmos(): boolean;
  get_solarSystemLighting(): boolean;
  get_solarSystemMilkyWay(): boolean;
  get_solarSystemMinorOrbits(): boolean;
  get_solarSystemMinorPlanets(): boolean;
  get_solarSystemMultiRes(): boolean;
  get_solarSystemOrbits(): boolean;
  get_solarSystemOverlays(): boolean;
  get_solarSystemPlanets(): boolean;
  get_solarSystemScale(): number;
  get_solarSystemStars(): boolean;
}

export class Transforms {
    static readonly horizontalToEquatorialWorldTransform: BatchTransform;
    static overlayToEquatorialWorldTransform(position: Coordinates): BatchTransform;
    static overlayToEquatorialViewTransform(rotation: number): BatchTransform;
}

/** Items implementing IUiController in WWT can, well, control the UI. It's
 * implemented by Object3d, TourEditor, and TourPlayer.
 *
 * This interface doesn't implement any methods that are generically useful to
 * library consumers.
 * */
export interface UiController { }

/** A helper class for rewriting URLs. We might need to proxy for CORS headers
 * and/or HTTPS support, *and* we sometimes also want to change the host and/or
 * path.
* */
export namespace URLHelpers {
  /** Rewrite URL to deal with CORS issues, HTTPS issues, or similar issues.
 *
 * @param url The URL to be rewritten.
 * @param rwmode URLRewriteMode Either AsIfAbsolute or OriginRelative.
 * AsIfAbsolute if the input URL should be treated as an absolute URL.
 * OriginRelative if the input URL is relative to the browser origin.
 * @returns The new URL.
 * */
  export function rewrite(url: string, rwmode: URLRewriteMode): string;
  export const singleton: URLHelpers;
}

export type URLHelpers = typeof URLHelpers;

export enum URLRewriteMode {
  AsIfAbsolute = 0, // act as if this URL is absolute even if it is missing a domain
  OriginRelative = 1, // if this URL is relative, treat it as relative to the browser origin
}

export class Vector3d {
  x: number;
  y: number;
  z: number;

  length(): number;

  static create(x: number, y: number, z: number): Vector3d;
  static subtractVectors(left: Vector3d, right: Vector3d): Vector3d;
}

/** A VOTable dataset.
 *
 * The TypeScript API exposed for VOTables is currently minimal, but in the
 * underyling implementation one has full access to row and column data and
 * metadata.
 * */
export class VoTable {
  /** Express the table’s data as tab-separated values.
   *
   * @returns The table data as tab-separated values.
   * */
  toString(): string;
}

export namespace VoTable {
  /** Load a VOTable from the web.
   *
   * @param url The URL of the VOTable XML document to load.
   * @param complete A callback to invoke when the table has been loaded.
   * @returns A new VOTable instance.
   * */
  export function loadFromUrl(url: string, complete: Action): VoTable;

  /** Load a VOTable from a string
   *
   * @param data The VOTable XML content to parse.
   * @returns A new VOTable instance.
   * */
  export function loadFromString(data: string): VoTable;
}


/** A {@link VoTable} rendered as a layer.
 *
 * This class is highly similar to {@link SpreadSheetLayer}, and the latter class is
 * generally more featureful. It should be preferred when possible.
 */
export class VoTableLayer extends Layer implements VoTableLayerSettingsInterface {
  get_altColumn(): number;
  set_altColumn(v: number): number;
  get_altType(): AltTypes;
  set_altType(v: AltTypes): AltTypes;
  get_altUnit(): AltUnits;
  set_altUnit(v: AltUnits): AltUnits;
  get_autoUpdate(): boolean;
  set_autoUpdate(v: boolean): boolean;
  get_beginRange(): Date;
  set_beginRange(v: Date): Date;
  get_cartesianCustomScale(): number;
  set_cartesianCustomScale(v: number): number;
  get_cartesianScale(): AltUnits;
  set_cartesianScale(v: AltUnits): AltUnits;
  // get_colorMap
  get_colorMapColumn(): number;
  set_colorMapColumn(v: number): number;
  get_coordinatesType(): CoordinatesType;
  set_coordinatesType(v: CoordinatesType): CoordinatesType;
  get_dataSourceUrl(): string;
  set_dataSourceUrl(v: string): string;
  get_decay(): number;
  set_decay(v: number): number;
  get_dynamicData(): boolean;
  set_dynamicData(v: boolean): boolean;
  get_endDateColumn(): number;
  set_endDateColumn(v: number): number;
  get_endRange(): Date;
  set_endRange(v: Date): Date;
  get_hyperlinkColumn(): number;
  set_hyperlinkColumn(v: number): number;
  get_hyperlinkFormat(): string;
  set_hyperlinkFormat(v: string): string;
  get_latColumn(): number;
  set_latColumn(v: number): number;
  get_lngColumn(): number;
  set_lngColumn(v: number): number;
  get_markerColumn(): number;
  set_markerColumn(v: number): number;
  get_markerIndex(): number;
  set_markerIndex(v: number): number;
  // get_markerMix
  get_markerScale(): MarkerScales;
  set_markerScale(v: MarkerScales): MarkerScales;
  get_nameColumn(): number;
  set_nameColumn(v: number): number;
  get_plotType(): PlotTypes;
  set_plotType(v: PlotTypes): PlotTypes;
  get_pointScaleType(): PointScaleTypes;
  set_pointScaleType(v: PointScaleTypes): PointScaleTypes;
  get_raUnits(): RAUnits;
  set_raUnits(v: RAUnits): RAUnits;
  get_scaleFactor(): number;
  set_scaleFactor(v: number): number;
  get_showFarSide(): boolean;
  set_showFarSide(v: boolean): boolean;
  get_sizeColumn(): number;
  set_sizeColumn(v: number): number;
  get_startDateColumn(): number;
  set_startDateColumn(v: number): number;
  get_table(): VoTable;
  set_table(v: VoTable): VoTable;
  get_timeSeries(): boolean;
  set_timeSeries(v: boolean): boolean;
  get_xAxisColumn(): number;
  set_xAxisColumn(v: number): number;
  get_xAxisReverse(): boolean;
  set_xAxisReverse(v: boolean): boolean;
  get_yAxisColumn(): number;
  set_yAxisColumn(v: number): number;
  get_yAxisReverse(): boolean;
  set_yAxisReverse(v: boolean): boolean;
  get_zAxisColumn(): number;
  set_zAxisColumn(v: number): number;
  get_zAxisReverse(): boolean;
  set_zAxisReverse(v: boolean): boolean;

  get_header(): string[];
}

export namespace VoTableLayer {
  /** Create a new {@link VoTableLayer} for the specified {@link VoTable}. */
  export function create(table: VoTable, plotType: PlotTypes): VoTableLayer;
}

/** The full VoTableLayerSetting type, which augments engine-types' BaseVoTableLayerSetting
 * with types that are only provided within the engine itself.
 */
export type VoTableLayerSetting = LayerSetting | BaseVoTableLayerSetting;


export class WcsImage {
  cd1_1: number;
  cd1_2: number;
  cd2_1: number;
  cd2_2: number;
  centerX: number;
  centerY: number;
  copyright: string;
  creditsUrl: string;
  description: string;
  filename: string;
  hasLocation: boolean;
  hasPixel: boolean;
  hasRotation: boolean;
  hasScale: boolean;
  hasSize: boolean;
  keywords: string[];
  referenceX: number;
  referenceY: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  sizeX: number;
  sizeY: number;

  get_cd1_1(): number;
  set_cd1_1(v: number): number;
  get_cd1_2(): number;
  set_cd1_2(v: number): number;
  get_cd2_1(): number;
  set_cd2_1(v: number): number;
  get_cd2_2(): number;
  set_cd2_2(v: number): number;
  get_centerX(): number;
  set_centerX(v: number): number;
  get_centerY(): number;
  set_centerY(v: number): number;
  get_colorCombine(): boolean;
  set_colorCombine(v: boolean): boolean;
  get_copyright(): string;
  set_copyright(v: string): string;
  get_creditsUrl(): string;
  set_creditsUrl(v: string): string;
  get_description(): string;
  set_description(v: string): string;
  get_filename(): string;
  set_filename(v: string): string;
  get_keywords(): string[];
  set_keywords(v: string[]): string[];
  get_referenceX(): number;
  set_referenceX(v: number): number;
  get_referenceY(): number;
  set_referenceY(v: number): number;
  get_rotation(): number;
  set_rotation(v: number): number;
  get_scaleX(): number;
  set_scaleX(v: number): number;
  get_scaleY(): number;
  set_scaleY(v: number): number;
  get_sizeX(): number;
  set_sizeX(v: number): number;
  get_sizeY(): number;
  set_sizeY(v: number): number;
  get_validWcs(): boolean;
  set_validWcs(v: boolean): boolean;

  adjustScale(width: number, height: number): void;
  calculateRotationFromCD(): void;
  calculateScaleFromCD(): void;
}

/** The primary WWT engine state object.
 *
 * The main state of the WWT rendering engine is stored in a global
 * {@link WWTControl} singleton object. As such, this class has APIs relating to
 * nearly every single feature offered by WWT. The {@link ScriptInterface} object
 * adds a few additional features, but it primarily delegates its work to this
 * class.
 *
 * ### Rendering
 *
 * - {@link renderContext}, the core renderer state
 * - {@link renderType}, the current renderer mode
 * - {@link renderOneFrame}, a method to render a single frame
 *
 * ### UI Plumbing
 *
 * - {@link uiController}, special UI state
 *
 * ### Basic Camera Controls
 *
 * - {@link gotoRADecZoom}
 * - {@link gotoTarget}
 * - {@link zoom}
 *
 * ### Core Datasets
 *
 * - {@link getImagesetByName}
 * - {@link getDefaultImageset}
 * - {@link setBackgroundImageByName}
 * - {@link setForegroundImageByName}
 * - {@link addCatalogHipsByName}, {@link addCatalogHipsByNameWithCallback}
 * - {@link removeCatalogHipsByName}
 *
 * ### Tours
 *
 * - {@link loadTour}
 * - {@link playTour}
 * - {@link playCurrentTour}
 * - {@link pauseCurrentTour}
 * - {@link stopCurrentTour}
 *
 * ### Other Settings
 *
 * - {@link set_zoomMax}, {@link set_zoomMin}
 * - {@link setSolarSystemMaxZoom}, {@link setSolarSystemMinZoom}
 *
 * */
export class WWTControl {
  /** Add an imageset directly into the engine's database.
   *
   * If another imageset with the same image URL is already loaded, this is a
   * no-op, and the pre-existing imageset is returned. The difference might
   * matter for future name-based lookups.
   *
   * @returns Either the input imageset, or the pre-existing imageset in
   * the no-op condition.
   */
  static addImageSetToRepository(img: Imageset): Imageset;

  /** The image sets that have been loaded into the engine */
  static getImageSets(): Imageset[];

  /** Special UI state that may be active such as a {@link TourPlayer}. */
  uiController: UiController | null;

  /** State of the WWT rendering engine. */
  renderContext: RenderContext;

  /** The current mode that the renderer is in.
   *
   * This value tracks the type of the background imageset. It is updated at the
   * beginning of {@link renderOneFrame}, not immediately upon alteration of the
   * background image set.
   */
  renderType: ImageSetType;

  /** TourEditTab */
  tourEdit: TourEditTab;

  /** Get the name of the reference frame associated with the current view.
   *
   * The current reference frame defines the physical coordinates of the view
   * and the list of layers that are included in the current rendering process.
   * The return value of this function can be indexed into
   * {@link LayerManager.get_allMaps} to find the root {@link LayerMap} that is used to
   * determine what gets rendered in the current view.
   *
   * In standard 2D sky mode, the return value will be `"Sky"`.
   *
   * @returns The name of the current reference frame.
   */
  getCurrentReferenceFrame(): string;

  /** Render the view.
   *
   * Note that there also exists a similar method named `render`, but it
   * automatically runs itself in a rendering loop outside of control of the caller,
   * so its use is discouraged.
   */
  renderOneFrame(): void;

  /** Start navigating the view to the specified position.
   *
   * @param ra_hours The target right ascension, in hours.
   * @param dec_deg The target declination, in degrees.
   * @param zoom The target zoom level (see below)
   * @param instant Whether to snap the view instantly or move gradually.
   * @param roll_deg Optional, The roll of the camera, in degrees.
   * @param duration Optional, The duration of the motion, in seconds.
   *
   * If `instant` is true or the commanded camera position is extremely close to the
   * current camera position, the view will update instantly. Otherwise it will
   * scroll there smoothly. If no duration is specified, it will take an unpredictable
   * amount of time to arrive.
   *
   * The zoom level is the height of the viewport in degrees, times six.
   *
   * Navigating the view in this way ends any "tracking" status of the current view.
   */
  gotoRADecZoom(ra_hours: number, dec_deg: number, zoom: number, instant: boolean, roll_deg?: number, duration?: number): void;

  /** Returns how long moving to the given position will take, in seconds.
 *
 * @param ra_hours The target right ascension, in hours.
 * @param dec_deg The target declination, in degrees.
 * @param zoom The target zoom level (see below)
 * @param roll_deg Optional, The roll of the camera, in degrees.
 *
 */
  timeToRADecZoom(ra_hours: number, dec_deg: number, zoom: number, roll_deg?: number): number;

  /** Start navigating the view to the specified {@link Place}.
   *
   * @param place The destination of the view
   * @param noZoom If true, the zoom, angle, and rotation of the target camera
   * position will be set to match the current camera position. Otherwise, these
   * parameters will be reset to reasonable defaults.
   * @param instant If true, the view camera will immediately snap to the
   * destination position. Otherwise, it will gradually move.
   * @param trackObject If true, the camera will continue tracking the view
   * @param duration If specified, the duration of the motion (in seconds)
   * target as it moves with the progression of the WWT internal clock.
   *
   */
  gotoTarget(place: Place, noZoom: boolean, instant: boolean, trackObject: boolean, duration?: number): void;

  /** Change the zoom of the current view. The change is not necessarily
   * instantaneous, depending on whether the "smooth pan" setting is activated.
   *
   * @param factor The multiplicative factor by which to change the zoom level.
   * A number larger than one causes the field of view to increase, i.e. a zoom
   * out.
   *
   */
  zoom(factor: number): void;

  /** Moves the position of the view */
  move(x: number, y: number): void;

  /** Tilts the position of the view */
  _tilt(x: number, y: number): void;

  /** Look up an imageset by its name.
   *
   * The name matching is case-insensitive, matches on substrings, and moves
   * through a list of imagesets that may be populated in an unpredictable
   * order. Therefore even if you provide a name that is an exact match for an
   * existing imageset, you might get a different one than you expect.
   *
   * @param imagesetName The name to look up.
   * @returns An imageset with a matching name, or null if none was found.
   */
  getImagesetByName(imagesetName: string): Imageset | null;

  /** Find a "default" imageset for the specified type and bandpass.
   *
   * This function searches the control’s database of imagery and returns a
   * "default" imageset for the given settings. First preference is given to an
   * imageset with matching `type` and `bandpass` that has a
   * {@link Imageset.get_defaultSet} of true (corresponding to the `StockSet` XML
   * attribute). If no such set exists, the first set with matching `type` and
   * `bandpass` is returned, regardless of its `defaultSet` setting. If there is
   * still no such result, the first imageset with the same `type`, ignoring
   * `bandpass`, is returned. Finally if all else fails, the first imageset in
   * the database is returned.
   *
   * @param type The type of imageset to search.
   * @param bandpass The bandpass to prefer.
   * @returns The chosen default imageset.
   */
  getDefaultImageset(type: ImageSetType, bandpass: BandPass): Imageset;

  /** Set the background imageset using a name-based lookup.
   *
   * This function may change the viewer mode (e.g. sky, panorama, 3D solar
   * system, etc.). To avoid display artifacts when switching to a planetary
   * mode, set the foreground imageset to the same value using
   * {@link setForegroundImageByName}.
   *
   * The imageset lookup is done using {@link getImagesetByName}. If the imageset is
   * not found, this function silently does nothing.
   *
   * @param imagesetName: The imageset name.
   */
  setBackgroundImageByName(imagesetName: string): void;

  /** Set the foreground imageset using a name-based lookup.
   *
   * The imageset lookup is done using {@link getImagesetByName}. If the imageset is
   * not found, this function silently does nothing.
   *
   * Note that this function does not alter the camera in any way. You will need
   * to use additional API calls if you want to navigate the view to the
   * imageset in question.
   *
   * @param imagesetName: The imageset name.
   */
  setForegroundImageByName(imagesetName: string): void;

  /** Add a "catalog HiPS" dataset to the current view.
   *
   * The {@link SpreadSheetLayer} of data associated with this special imageset will
   * be added to the {@link LayerManager}. The caller must know *a priori* that the
   * named imageset indeed corresponds to a catalog HiPS dataset.
   *
   * See also {@link addCatalogHipsByName}, {@link addCatalogHipsByNameWithCallback}.
   * */
  addCatalogHips(imageset: Imageset): void;

  /** Add a "catalog HiPS" dataset to the current view, by name.
   *
   * The catalog HiPS is loaded from the engine’s listing of recognized
   * imagesets using the {@link getImagesetByName} mechanism. The
   * {@link SpreadSheetLayer} of data associated with this special imageset will be
   * added to the {@link LayerManager}. The caller must know *a priori* that the
   * named imageset indeed corresponds to a catalog HiPS dataset.
   *
   * See also {@link addCatalogHips}, {@link addCatalogHipsByNameWithCallback}.
   * */
  addCatalogHipsByName(name: string): void;

  /** Add a "catalog HiPS" dataset to the current view, by name, with a
   * callback.
   *
   * Same as {@link addCatalogHipsByName}, with the addition that the *onLoad*
   * callback will be called once the initial data loading of the catalog HiPS
   * data has completed. See also {@link addCatalogHips}.
   * */
  addCatalogHipsByNameWithCallback(name: string, onLoad: Action): void;

  /** Remove a previously loaded "catalog HiPS" dataset from the view. */
  removeCatalogHipsByName(name: string): void;

  /**
   * Given x and y coordinates on the screen, returns the RA and Dec
   *
   * In Sky mode, (x, y) means (RA, Dec)
   * In planet-like modes (Earth and Planet), (x, y) means (lon, lat)
   * In Solar System mode, this is the (x, y, z) coordinates
   */
  getCoordinatesForScreenPoint(x: number, y: number): { x: number; y: number; z?: number; };

  /** Given world space coordinates, return the x and y coordinates of the corresponding screen point
   *
   * In Sky mode, (x, y) means (RA, Dec)
   * In planet-like modes (Earth and Planet), (x, y) means (lon, lat)
   * In Solar System mode, this is the (x, y, z) coordinates
   * If fractional is specified as true, the function returns fractional (unrounded) pixel values
   */
  getScreenPointForCoordinates(x: number, y: number, z?: number, fractional?: boolean): { x: number; y: number };

  /** For 3D mode: Return a list of two vectors corresponding to the given screen point.
   * Specific z-values for the near and far planes can optionally be specified.
   *
   * The first vector n corresponds to the point on the near plane that corresponds to the screen point.
   * The second vector v gives the direction of the 3d world space ray defined by the point,
   * so points along the ray n + v * t with t > 0 will lie at the given screen point.
   */
  getRayForScreenPoint(x: number, y: number, near?: number, far?: number): [Vector3d, Vector3d];

  /** Start loading the tour stored at the specified URL.
   *
   * When loading is complete, a `tourReady` event will be issued, which you can
   * listen for using the {@link ScriptInterface.add_tourReady} method. You can
   * then get access to a {@link TourPlayer} by casting the {@link uiController}
   * property of this {@link WWTControl}:
   *
   * ```
   * if (ctl.uiController !== null && ctl.uiController instanceof TourPlayer) {
   *   const player: TourPlayer = ctl.uiController;
   *   // ...
   * }
   * ```
   * */
  loadTour(url: string): void;

  /** Load the tour stored at the specified URL and start playing it.
   *
   * When loading is complete, a `tourReady` event will be issued, which you can
   * listen for using the {@link ScriptInterface.add_tourReady} method.
   *
   * See also {@link loadTour}, which provides more flexibility to the caller.
   */
  playTour(url: string): void;

  /** Start playing the currently active tour. */
  playCurrentTour(): void;

  /** Pause the currently playing tour. */
  pauseCurrentTour(): void;

  /** Stop the currently playing tour. */
  stopCurrentTour(): void;

  /** Create a new tour */
  createTour(name: string): TourDocument;

  /** Capture the current frame as an image.
   *
   * @param blobReady A callback function to execute on the `Blob` representing
   * the captured image.
   * @param width The desired image width.
   * @param height The desired image height.
   * @param format The desired image format (e.g. `"image/jpeg"`)
  */
  captureFrame(blobReady: BlobCallback, width: number, height: number, format: string): void;

  /** Capture a video as a sequence of images
   *
   * @param blobReady A callback function to execute on each `Blob` representing
   * a captured frame.
   * @param width The desired frame width.
   * @param height The desired frame height.
   * @param framesPerSecond The number of frames captured per second.
   * @param totalFrames The total number of frames to capture.
   * @param format The desired image format (e.g. `"image/jpeg"`)
  */
  captureVideo(blobReady: BlobCallback, width: number, height: number, framesPerSecond: number, totalFrames: number, format: string): void;

  /** Set the maximum allowed user zoom level in 3D ("solar system") mode.
   *
   * @param limit The new zoom limit.
   *
   * This sets how far the user can zoom out when operating in the 3D mode. XXX:
   * I do not know what units this value is measured in! The default value is
   * 10^16.
  */
  setSolarSystemMaxZoom(limit: number): void;

  /** Set the minimum allowed user zoom level in 3D ("solar system") mode.
   *
   * @param limit The new zoom limit.
   *
   * This sets how far the user can zoom in when operating in the 3D mode. XXX:
   * I do not know what units this value is measured in! The default value is
   * 10^-8.
  */
  setSolarSystemMinZoom(limit: number): void;

  /** Set the maximum allowed user zoom level in 2D modes.
   *
   * @param limit The new zoom limit.
   *
   * This sets how far the user can zoom out when operating in a 2D mode such as Sky mode.
   * The zoom number is the angular height of the viewport, measured in degrees, times 6.
   * The default value is 360, corresponding to a viewport height of 60 degrees.
  */
  set_zoomMax(limit: number): number;

  /** Set the minimum allowed user zoom level in 2D modes.
   *
   * @param limit The new zoom limit.
   *
   * *Note*, this limit is not enforced when the user is manually zooming the view in and
   * out. It is only enforced for programmatic moves such a loading a new Place.
   *
   * This sets how far the user can zoom in when operating in a 2D mode such as Sky mode.
   * The zoom number is the angular height of the viewport, measured in degrees, times 6.
   * The default value corresponds to a viewport height of 47 arcseconds.
  */
  set_zoomMin(limit: number): number;
}

export namespace Wtml {
  /** Load a WTML collection and register its imagesets with the {@link WWTControl}.
   *
   * This function launches an asychronous operation to retrieve the collection
   * data from the specified URL. As such, the returned {@link Folder} object will
   * start out blank and unpopulated. Its contents will be filled in from the
   * parsed data at some point in the future, at which point the `complete`
   * callback will be called.
   *
   * @param url The URL from which to retrieve the WTML data.
   * @param complete A callback to be called after the folder (and all child
   * folders, if loadChildFolders is set to true) is successfully loaded.
   * @param loadChildFolders Optional, When true, this method will recursively
   * download and unpack all {@link Folder}s contained in the original WTML file.
   * Defaults to false.
   * @returns A folder object that will be populated asynchronously.
   */
  export function getWtmlFile(url: string, complete: Action, loadChildFolders?: boolean): Folder;
}

export namespace WWTControl {
  /** Initialize the WWT engine and launch its rendering loop.
   *
   * While this function is maintained for backwards compatibility, modern users
   * should use the {@link WWTControlBuilder} class to initialize and instantiate
   * the engine.
   *
   * The engine is not immediately usable since it must perform initialization
   * that includes fetching resources from the network.
   *
   * @param divId The `id` of the DOM element into which the WWT WebGL surface
   * will be inserted.
   * @return A handle to a {@link ScriptInterface} associated with this engine
   * instance.
   */
  export function initControl(divId: string): ScriptInterface;

  /** Initialize the WWT engine with defaults.
   *
   * While this function is maintained for backwards compatibility, modern users
   * should use the {@link WWTControlBuilder} class to initialize and instantiate
   * the engine.
   *
   * The same as {@link initControl6}, with `startLat` and `startLng` defaulting to
   * 0, `startZoom` defaulting to 360, and `startMode` defaulting to `"Sky"`.
   */
  export function initControl2(divId: string, startRenderLoop: boolean): ScriptInterface;

  /** Initialize the WWT engine.
   *
   * While this function is maintained for backwards compatibility, modern users
   * should use the {@link WWTControlBuilder} class to initialize and instantiate
   * the engine.
   *
   * The engine is not immediately usable since it must perform initialization
   * that includes fetching resources from the network.
   *
   * If the value of `startMode` is not recognized, Sky mode is assumed.
   *
   * @param divId The `id` of the DOM element into which the WWT WebGL surface
   * will be inserted.
   * @param startRenderLoop If true, the engine's internal rendering loop will
   * be launched immediately.
   * @param startLat The starting declination or latitude for the view, in
   * degrees.
   * @param startLng The starting longitude or right ascension for the view, in
   * degrees.
   * @param startZoom The starting zoom level for the view.
   * @param startMode The starting mode for the view: one of `"earth"` or
   * `"Sky"` or `"black"`.
   * @return A handle to a {@link ScriptInterface} associated with this engine
   * instance.
   */
  export function initControl6(
    divId: string,
    startRenderLoop: boolean,
    startLat: number,
    startLng: number,
    startZoom: number,
    startMode: string
  ): ScriptInterface;

  /** The global WWTControl singleton instance. */
  export const singleton: WWTControl;
}

/** A class used to initialize the WWT engine.
 *
 * You can use the various methods on this class to configure how the engine
 * will work, and finally invoke the {@link create} method to instantiate it.
 *
 * After instantiation, the engine generally can't be used immediately since it
 * must perform initialization that includes fetching resources from the
 * network.
 */
export class WWTControlBuilder {
  /** Create a WWT engine builder.
   *
   * @param divId The `id` of the DOM element into which the WWT WebGL surface
   * will be inserted when the engine is instantiated.
   */
  constructor(divId: string);

  /** Configure whether the WWT engine should start and run its own render loop.
   * The default is false.
   *
   * If set to true, upon engine instantiation of the engine, it will queue a
   * callback that renders the scene and then requeues itself to rerun in 10
   * milliseconds. It is generally better to manage the render loop yourself and
   * call {@link WWTControl.renderOneFrame} manually.
   *
   * @param value Whether the engine should run its own render loop.
   */
  startRenderLoop(value: boolean): void;

  /** Configure the initial view of the WWT engine.
   *
   * The default is to have a latitude and longitude of zero and zoom level of
   * 360, which corresponds to a viewport height of 60 degrees in the 2D sky
   * mode.
   *
   * @param startLat The starting declination or latitude for the view, in
   * degrees.
   * @param startLng The starting longitude or right ascension for the view, in
   * degrees.
   * @param startZoom The starting zoom level for the view.
   */
  initialView(lat: number, lng: number, zoom: number): void;

  /** Configure the initial mode of the WWT engine.
   *
   * The default is `"sky"`, where engine starts in Sky mode showing the DSS sky
   * map, unless {@link freestandingMode} has been activated, in which case the
   * engine starts showing a content-free black sky map. The value `"black"`
   * explicitly starts in this mode, but without invoking
   * {@link freestandingMode} itself. The value `"earth"` causes the engine to
   * start in Earth mode showing the "Blue Marble" map.
   *
   * @param value The starting mode: one of `"earth"`, `"Sky"`, or `"black"`.
   */
  initialMode(mode: string): void;

  /** Configure the WWT engine to operate in freestanding mode. The default is
   * not to do so.
   *
   * Calling this function configures the engine to avoid the use of any
   * resources available from the main `worldwidetelescope.org` website. The
   * initial view will be black sky, and the 3D solar system mode will be
   * unavailable due to its need for centralized assets. In order to see
   * anything, you will need to load data definitions into the engine and
   * configure it to show something. See [the Freestanding Mode
   * documentation][fsd] for more information.
   *
   * [fsd]: ../../../freestanding-mode/
   *
   * @param asset_baseurl The baseurl to use for engine static assets. The
   * default value used by WWT is `https://web.wwtassets.org/engine/assets`. You
   * can use that value here to activate freestanding mode if you are
   * comfortable depending on the existence of the `wwtassets.org` domain.
   * Otherwise, you can provide your own baseurl here.
   */
  freestandingMode(asset_baseurl: string): void;

  /** Instantiate the WWT engine.
   *
   * After instantiation, the engine generally can't be used immediately since it
   * must perform initialization that includes fetching resources from the
   * network.
   *
   * Along with the returned {@link ScriptInterface} instance, the primary way to
   * interact with the WWT engine is through the global singleton
   * {@link WWTControl.singleton}.
   *
   * @return A handle to a {@link ScriptInterface} associated with the engine
   * instance.
   */
  create(): ScriptInterface;
}
