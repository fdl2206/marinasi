<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $document->typeLabel() }} - {{ $document->document_number }}</title>
    <style>
        * { box-sizing: border-box; }
        @page {
            size: A4 portrait;
            margin: 14mm 16mm;
        }
        html, body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }
        body {
            font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            background: #eef2f6;
            color: #0f172a;
            margin: 0;
            padding: 24px 16px 40px;
            line-height: 1.45;
        }
        .toolbar {
            max-width: 210mm;
            margin: 0 auto 14px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            flex-wrap: wrap;
        }
        .toolbar-info {
            font-size: 12px;
            color: #475569;
            font-weight: 600;
        }
        .toolbar-actions {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
        }
        .btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 9px 15px;
            border-radius: 10px;
            border: none;
            font-size: 12.5px;
            font-weight: 700;
            cursor: pointer;
            text-decoration: none;
            transition: opacity 0.15s ease;
        }
        .btn:hover { opacity: 0.9; }
        .btn-primary { background: #086f8e; color: #fff; }
        .btn-secondary { background: #fff; color: #334155; border: 1px solid #cbd5e1; }
        .sheet {
            width: 100%;
            max-width: 210mm;
            margin: 0 auto;
            background: #fff;
            border: 1px solid #dbe4ee;
            border-radius: 10px;
            padding: 36px 40px;
            box-shadow: 0 12px 32px rgba(10, 37, 64, 0.08);
        }
        .header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            border-bottom: 2.5px solid #0a2540;
            padding-bottom: 18px;
            margin-bottom: 20px;
            gap: 20px;
        }
        .brand-wrap {
            display: flex;
            align-items: flex-start;
            gap: 12px;
        }
        .brand-badge {
            width: 40px;
            height: 40px;
            border-radius: 9px;
            background: #0a2540;
            color: #fff;
            font-size: 14px;
            font-weight: 900;
            letter-spacing: 0.04em;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            margin-top: 2px;
        }
        .company-name {
            font-size: 19px;
            font-weight: 800;
            color: #0a2540;
            margin: 0;
            letter-spacing: 0.01em;
        }
        .company-tagline {
            font-size: 11.5px;
            font-weight: 700;
            color: #086f8e;
            margin-top: 2px;
        }
        .company-sub {
            font-size: 11px;
            color: #475569;
            margin-top: 4px;
            line-height: 1.5;
        }
        .doc-title {
            text-align: right;
            flex-shrink: 0;
        }
        .doc-title h1 {
            font-size: 17px;
            font-weight: 800;
            color: #086f8e;
            margin: 0;
            text-transform: uppercase;
            letter-spacing: 0.03em;
        }
        .doc-num {
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 12.5px;
            font-weight: 700;
            color: #0f172a;
            margin-top: 4px;
        }
        .stamp {
            display: inline-block;
            margin-top: 8px;
            padding: 4px 11px;
            border-radius: 999px;
            font-size: 10.5px;
            font-weight: 800;
            letter-spacing: 0.03em;
        }
        .stamp--paid {
            border: 1px solid #10b981;
            color: #047857;
            background: #ecfdf5;
        }
        .stamp--partial {
            border: 1px solid #f59e0b;
            color: #b45309;
            background: #fffbeb;
        }
        .stamp--pending {
            border: 1px solid #94a3b8;
            color: #334155;
            background: #f1f5f9;
        }
        .meta-grid {
            display: grid;
            grid-template-columns: 1.15fr 0.85fr;
            gap: 16px;
            margin-bottom: 20px;
            font-size: 11.5px;
            break-inside: avoid;
            page-break-inside: avoid;
        }
        .meta-box {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 12px 14px;
            line-height: 1.58;
        }
        .meta-box strong.label {
            display: block;
            font-size: 10px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #64748b;
            margin-bottom: 6px;
        }
        .meta-row {
            display: flex;
            justify-content: space-between;
            gap: 10px;
        }
        .meta-row span.key { color: #64748b; }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            font-size: 11.5px;
        }
        thead { display: table-header-group; }
        tr {
            break-inside: avoid;
            page-break-inside: avoid;
        }
        th {
            background: #0a2540;
            color: #fff;
            padding: 9px 11px;
            text-align: left;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.03em;
        }
        th:first-child { border-top-left-radius: 6px; }
        th:last-child { border-top-right-radius: 6px; }
        td {
            padding: 9px 11px;
            border-bottom: 1px solid #e2e8f0;
            vertical-align: top;
        }
        tbody tr:nth-child(even) { background: #f8fafc; }
        .num {
            text-align: right;
            white-space: nowrap;
            font-variant-numeric: tabular-nums;
        }
        .bottom-grid {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 24px;
            margin-bottom: 22px;
            break-inside: avoid;
            page-break-inside: avoid;
        }
        .notes-col {
            flex: 1;
            min-width: 0;
        }
        .notes-box {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-left: 3px solid #086f8e;
            border-radius: 6px;
            padding: 11px 13px;
            font-size: 11.5px;
            color: #334155;
            break-inside: avoid;
            page-break-inside: avoid;
        }
        .summary {
            width: 310px;
            flex-shrink: 0;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 10px 14px;
            font-size: 11.5px;
            font-variant-numeric: tabular-nums;
            margin-left: auto;
        }
        .summary-row {
            display: flex;
            justify-content: space-between;
            gap: 12px;
            padding: 5px 0;
            border-bottom: 1px dashed #cbd5e1;
        }
        .summary-row:last-child { border-bottom: none; }
        .summary-row.total {
            font-size: 13.5px;
            font-weight: 800;
            color: #0a2540;
            border-top: 2px solid #0a2540;
            border-bottom: 2px solid #0a2540;
            padding: 8px 0;
            margin: 5px 0;
        }
        .section-heading {
            font-size: 11.5px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: #0a2540;
            margin-bottom: 8px;
        }
        .footer {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            gap: 20px;
            margin-top: 28px;
            padding-top: 16px;
            border-top: 1px solid #cbd5e1;
            font-size: 10.5px;
            color: #64748b;
            break-inside: avoid;
            page-break-inside: avoid;
        }
        .footer-ref {
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 10px;
            color: #475569;
            margin-top: 4px;
        }
        .sign {
            text-align: center;
            min-width: 210px;
            color: #0f172a;
            font-size: 11px;
        }
        .sign-box {
            height: 54px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #94a3b8;
            font-size: 9.5px;
            letter-spacing: 0.05em;
            text-transform: uppercase;
        }
        .sign-line {
            border-top: 1px solid #334155;
            padding-top: 5px;
            font-weight: 800;
            color: #0a2540;
        }
        @media (max-width: 680px) {
            .sheet { padding: 22px 18px; }
            .header, .meta-grid, .bottom-grid, .footer {
                display: block;
            }
            .doc-title { text-align: left; margin-top: 14px; }
            .meta-box { margin-bottom: 12px; }
            .summary { width: 100%; margin-top: 12px; }
            .sign { margin-top: 24px; text-align: left; }
        }
        @media print {
            body {
                background: #fff;
                padding: 0;
            }
            .toolbar { display: none !important; }
            .sheet {
                box-shadow: none;
                border: none;
                border-radius: 0;
                padding: 0;
                max-width: none;
            }
        }
    </style>
</head>
<body>
    @php
        $isReceipt = $document->type === 'purchase_receipt';
        $paymentStatus = $order->payment_status ?? null;
        $stampClass = ($isReceipt || $paymentStatus === 'paid_in_full')
            ? 'stamp--paid'
            : ($paymentStatus === 'dp_verified' ? 'stamp--partial' : 'stamp--pending');
    @endphp

    <div class="toolbar">
        <div style="display:flex;align-items:center;gap:12px;">
            <a href="javascript:history.back()" class="btn btn-secondary">← Kembali</a>
            <span class="toolbar-info">Pratinjau Cetak A4 • {{ $document->document_number }}</span>
        </div>
        <div class="toolbar-actions">
            <a href="{{ $downloadUrl }}" class="btn btn-secondary">Unduh PDF</a>
            <button type="button" onclick="window.print()" class="btn btn-primary">Cetak / Simpan PDF A4</button>
        </div>
    </div>

    <div class="sheet">
        <div class="header">
            <div class="brand-wrap">
                <div class="brand-badge">PN</div>
                <div>
                    <h2 class="company-name">CV. PUTRA NUGRAHA</h2>
                    <div class="company-tagline">Perdagangan Barang &amp; Jasa Pengadaan IT B2B</div>
                    <div class="company-sub">
                        Jl. Cisangkan Kavling 2, RT 03, RW 05, Kel. Pasir Wangi, Kec. Ujung Berung, Kota Bandung<br>
                        Telepon / WhatsApp Resmi: (+62) 813-2077-7874
                    </div>
                </div>
            </div>
            <div class="doc-title">
                <h1>{{ $isReceipt ? 'Bukti Pembelian' : 'Invoice Resmi' }}</h1>
                <div class="doc-num">{{ $document->document_number }}</div>
                <div class="stamp {{ $stampClass }}">
                    {{ $isReceipt ? 'LUNAS & SERAH TERIMA' : strtoupper($order->paymentStatusLabel()) }}
                </div>
            </div>
        </div>

        <div class="meta-grid">
            <div class="meta-box">
                <strong class="label">Ditujukan Kepada</strong>
                <strong style="font-size:12.5px;color:#0a2540;">{{ $order->company_name ?: $order->buyer_name }}</strong><br>
                PIC: {{ $order->buyer_name }} {{ $order->buyer_phone ? '('.$order->buyer_phone.')' : '' }}<br>
                <span>{{ $order->shipping_address }}</span>
                @if($order->npwp_number)
                    <br>NPWP: <span style="font-family:ui-monospace,monospace;">{{ $order->npwp_number }}</span>
                @endif
            </div>
            <div class="meta-box">
                <strong class="label">Referensi Administrasi</strong>
                <div class="meta-row">
                    <span class="key">No. Pesanan</span>
                    <strong>{{ $order->order_number }}</strong>
                </div>
                <div class="meta-row">
                    <span class="key">Tanggal Terbit</span>
                    <span>{{ $document->issued_at?->translatedFormat('d M Y, H:i') }} WIB</span>
                </div>
                @if($order->spk_number)
                    <div class="meta-row">
                        <span class="key">No. SPK / SPH</span>
                        <span>{{ $order->spk_number }}</span>
                    </div>
                @endif
                @if($order->pr_reference)
                    <div class="meta-row">
                        <span class="key">Ref PR / RFQ</span>
                        <span>{{ $order->pr_reference }}</span>
                    </div>
                @endif
                <div class="meta-row">
                    <span class="key">Tahap Pesanan</span>
                    <strong>{{ $order->statusLabel() }}</strong>
                </div>
            </div>
        </div>

        <table>
            <thead>
                <tr>
                    <th style="width:38px;">No</th>
                    <th>Deskripsi Barang / Jasa</th>
                    <th class="num" style="width:82px;">Qty</th>
                    <th class="num" style="width:125px;">Harga Satuan</th>
                    <th class="num" style="width:130px;">Subtotal</th>
                </tr>
            </thead>
            <tbody>
                @foreach($order->items as $idx => $item)
                    <tr>
                        <td>{{ $idx + 1 }}</td>
                        <td>
                            <strong>{{ $item->product_name }}</strong>
                            @if($item->product_sku)
                                <div style="font-size:10.5px;color:#64748b;font-family:ui-monospace,monospace;">SKU: {{ $item->product_sku }}</div>
                            @endif
                        </td>
                        <td class="num">{{ $item->quantity }} {{ $item->unit ?: 'unit' }}</td>
                        <td class="num">Rp {{ number_format((float) $item->unit_price, 0, ',', '.') }}</td>
                        <td class="num"><strong>Rp {{ number_format((float) $item->line_total, 0, ',', '.') }}</strong></td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        <div class="bottom-grid">
            <div class="notes-col">
                @if($document->notes)
                    <div class="notes-box">
                        <strong style="display:block;font-size:10.5px;text-transform:uppercase;color:#086f8e;margin-bottom:4px;">Catatan Dokumen</strong>
                        {{ $document->notes }}
                    </div>
                @endif
            </div>

            <div class="summary">
                <div class="summary-row">
                    <span>Dasar Pengenaan Pajak (DPP)</span>
                    <span>Rp {{ number_format((float) $document->dpp_amount, 0, ',', '.') }}</span>
                </div>
                <div class="summary-row">
                    <span>PPN 11% (Inklusif)</span>
                    <span>Rp {{ number_format((float) $document->ppn_amount, 0, ',', '.') }}</span>
                </div>
                <div class="summary-row total">
                    <span>Total Tagihan</span>
                    <span>Rp {{ number_format((float) $document->total_amount, 0, ',', '.') }}</span>
                </div>
                <div class="summary-row">
                    <span>Terbayar (Terverifikasi)</span>
                    <strong style="color:#047857;">Rp {{ number_format($order->verifiedPaidAmount(), 0, ',', '.') }}</strong>
                </div>
                <div class="summary-row">
                    <span>Sisa Tagihan</span>
                    <strong>Rp {{ number_format($order->remainingAmount(), 0, ',', '.') }}</strong>
                </div>
            </div>
        </div>

        @if($order->payments->where('status', 'verified')->isNotEmpty())
            <div style="margin-bottom:18px;break-inside:avoid;page-break-inside:avoid;">
                <div class="section-heading">Riwayat Pembayaran Terverifikasi</div>
                <table style="margin-bottom:0;">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Jenis Pembayaran</th>
                            <th>Metode &amp; Referensi</th>
                            <th class="num">Nominal</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($order->payments->where('status', 'verified') as $pay)
                            <tr>
                                <td>{{ $pay->paid_at?->translatedFormat('d M Y') }}</td>
                                <td>{{ $pay->typeLabel() }}</td>
                                <td>{{ $pay->payment_method }} {{ $pay->payment_reference ? '('.$pay->payment_reference.')' : '' }}</td>
                                <td class="num"><strong>Rp {{ number_format((float) $pay->amount, 0, ',', '.') }}</strong></td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        @endif

        <div class="footer">
            <div>
                <div>Dokumen resmi diterbitkan melalui Portal B2B CV. Putra Nugraha.</div>
                <div>Simpan dokumen ini sebagai arsip administrasi pengadaan dan perpajakan Anda.</div>
                <div class="footer-ref">Ref: {{ $order->order_number }} • {{ $document->document_number }}</div>
            </div>
            <div class="sign">
                <div>Bandung, {{ $document->issued_at?->translatedFormat('d M Y') }}</div>
                <div class="sign-box">Dokumen Sah Administrasi Digital</div>
                <div class="sign-line">CV. Putra Nugraha</div>
            </div>
        </div>
    </div>
</body>
</html>
