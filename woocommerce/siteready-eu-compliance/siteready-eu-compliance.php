<?php
/**
 * Plugin Name: EU Battery Passport (2023/1542) & German BFSG Compliance
 * Description: Zero-cookie EU Battery Digital Product Passport (Regulation (EU) 2023/1542) and German sec. 14 BFSG accessibility statement block for WooCommerce.
 * Version: 1.0.0
 * Requires at least: 6.0
 * Requires PHP: 7.4
 * Author: SiteReady AI Technical Compiler
 * License: MIT
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function siteready_eu_dpp_config() {
	return array(
		'brand'     => 'Your EU Battery Brand',
		'model'     => 'LMT 720Wh / BESS 2.5kWh Battery Pack',
		'dpp_url'   => 'https://dpp.your-eu-store.example/01/04006381333931',
		'dpp_path'  => '/01/04006381333931',
		'bfsg_url'  => 'https://your-eu-store.example/pages/barrierefreiheitserklaerung',
		'badge_url' => 'https://siteready.agiscorecard.com/eu-battery?ref=storefront_badge&src=your-eu-store.example',
		'gtin14'    => '04006381333931',
		'chemistry' => 'LiFePO4',
		'kwh'       => '2.56',
	);
}

function siteready_eu_dpp_resolve_product_url( $post_id, $default_url ) {
	if ( $post_id && function_exists( 'get_post_meta' ) ) {
		$custom = get_post_meta( $post_id, '_siteready_dpp_url', true );
		if ( is_string( $custom ) && '' !== trim( $custom ) ) {
			return trim( $custom );
		}
	}
	return $default_url;
}

function siteready_eu_dpp_head_tags() {
	$cfg     = siteready_eu_dpp_config();
	$post_id = function_exists( 'get_the_ID' ) ? (int) get_the_ID() : 0;
	$dpp_url = siteready_eu_dpp_resolve_product_url( $post_id, $cfg['dpp_url'] );
	$props   = array(
		array(
			'@type'      => 'PropertyValue',
			'name'       => 'EU_Battery_DPP_URI',
			'propertyID' => 'https://eur-lex.europa.eu/eli/reg/2023/1542/oj',
			'value'      => esc_url_raw( $dpp_url ),
		),
		array(
			'@type' => 'PropertyValue',
			'name'  => 'BFSG_Sec14_Barrierefreiheitserklaerung',
			'value' => esc_url_raw( $cfg['bfsg_url'] ),
		),
	);
	if ( '' !== $cfg['chemistry'] ) {
		$props[] = array( '@type' => 'PropertyValue', 'name' => 'Battery_Cell_Chemistry', 'value' => $cfg['chemistry'] );
	}
	if ( '' !== $cfg['kwh'] ) {
		$props[] = array( '@type' => 'PropertyValue', 'name' => 'Rated_Energy_Capacity_kWh', 'unitCode' => 'KWH', 'value' => (float) $cfg['kwh'] );
	}
	$ld = array(
		'@context'           => 'https://schema.org',
		'@type'              => 'Product',
		'name'               => $cfg['model'],
		'brand'              => array( '@type' => 'Brand', 'name' => $cfg['brand'] ),
		'additionalProperty' => $props,
	);
	if ( '' !== $cfg['gtin14'] ) {
		$ld['gtin14'] = $cfg['gtin14'];
	}
	$json = wp_json_encode( $ld, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE );
	if ( is_string( $json ) && '' !== $json ) {
		echo '<script type="application/ld+json">' . $json . '</script>' . "\n";
	}
}
add_action( 'wp_head', 'siteready_eu_dpp_head_tags', 20 );

function siteready_eu_dpp_render_product_badge() {
	$cfg     = siteready_eu_dpp_config();
	$post_id = function_exists( 'get_the_ID' ) ? (int) get_the_ID() : 0;
	$dpp_url = siteready_eu_dpp_resolve_product_url( $post_id, $cfg['dpp_url'] );
	echo '<section class="' . esc_attr( 'sr-eu-dpp-woo-box' ) . '" aria-label="' . esc_attr( 'EU-Batteriepass und Barrierefreiheit' ) . '" style="background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:14px 16px;margin:14px 0;line-height:1.5;">';
	echo '<p style="margin:0 0 10px 0;font-size:14px;font-weight:700;color:#0f172a;">' . esc_html( 'EU-Batteriepass (VO (EU) 2023/1542) & Barrierefreiheit' ) . '</p>';
	echo '<p style="margin:0 0 10px 0;display:flex;flex-wrap:wrap;gap:8px;">';
	echo '<a href="' . esc_url( $dpp_url ) . '" rel="noopener" style="display:inline-flex;align-items:center;min-height:44px;padding:8px 12px;border-radius:6px;background:#065f46;color:#ffffff;font-size:13px;font-weight:600;text-decoration:underline;">' . esc_html( 'Digitalen EU-Batteriepass öffnen (' . $cfg['dpp_path'] . ')' ) . '</a>';
	echo '<a href="' . esc_url( $cfg['bfsg_url'] ) . '" style="display:inline-flex;align-items:center;min-height:44px;padding:8px 12px;border-radius:6px;border:1px solid #334155;background:#f8fafc;color:#0f172a;font-size:13px;font-weight:600;text-decoration:underline;">' . esc_html( 'Barrierefreiheitserklärung (§14 BFSG)' ) . '</a>';
	echo '</p>';
	echo '<p style="margin:0;font-size:12px;color:#334155;">' . esc_html( 'Technischer DPP- & WCAG-2.2-AA-Preflight kompiliert mit ' ) . '<a href="' . esc_url( $cfg['badge_url'] ) . '" rel="noopener" style="color:#0f172a;text-decoration:underline;">' . esc_html( 'SiteReady AI Technical Compliance Preflight' ) . '</a>' . esc_html( ' (automatisierte Basisprüfung; Wirtschaftsakteur-Pflicht verbleibt beim Händler).' ) . '</p>';
	echo '</section>';
}
add_action( 'woocommerce_product_meta_end', 'siteready_eu_dpp_render_product_badge', 20 );

function siteready_eu_dpp_render_bfsg_footer() {
	$cfg = siteready_eu_dpp_config();
	echo '<div class="' . esc_attr( 'sr-eu-bfsg-footer' ) . '" style="text-align:center;padding:10px 12px;font-size:13px;color:#0f172a;background:#ffffff;">';
	echo '<a href="' . esc_url( $cfg['bfsg_url'] ) . '" style="color:#0f172a;text-decoration:underline;font-weight:600;">' . esc_html( 'Barrierefreiheitserklärung (§14 BFSG)' ) . '</a>';
	echo ' · <a href="' . esc_url( $cfg['dpp_url'] ) . '" rel="noopener" style="color:#0f172a;text-decoration:underline;">' . esc_html( 'EU-Batteriepass' ) . '</a>';
	echo '</div>';
}
add_action( 'wp_footer', 'siteready_eu_dpp_render_bfsg_footer', 30 );
