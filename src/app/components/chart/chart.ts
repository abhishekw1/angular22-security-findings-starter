import {
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  input,
  output,
  effect,
  afterNextRender,
  computed,
} from '@angular/core';
import * as d3 from 'd3';
import { Severity, SeverityCountMap } from '../../core/finding.models';

export interface SeverityCount {
  severity: Severity;
  count: number;
}

@Component({
  selector: 'app-chart',
  templateUrl: './chart.html',
  styleUrls: ['./chart.css'],
})
export class Chart implements OnDestroy {
  @ViewChild('chartContainer', { static: true })
  private chartContainer!: ElementRef<HTMLDivElement>;

  // Signal Inputs for Angular 22
  data = input.required<SeverityCountMap>();
  severityCount = computed(() =>
    Object.entries(this.data()).map(([severity, count]) => ({
      severity: severity as Severity,
      count,
    })),
  );
  isCurrentDataAvailbale = computed(() =>
    this.severityCount().reduce((acc, next) => acc + next.count, 0),
  );

  selectedSeverity = input<Severity | null>(null);

  // Signal Output
  severitySelected = output<Severity | null>();

  private resizeObserver!: ResizeObserver;
  private svg!: d3.Selection<SVGSVGElement, unknown, null, undefined>;

  // Base chart dimensions
  private margin = { top: 20, right: 10, bottom: 30, left: 10 };

  constructor() {
    // 1. Initialize D3 and ResizeObserver safely after the DOM is fully painted
    afterNextRender(() => {
      // Initialize D3 SVG base
      this.svg = d3
        .select(this.chartContainer.nativeElement)
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%');

      // Initial draw right after SVG creation
      if (this.isCurrentDataAvailbale() > 0) {
        this.drawChart(this.severityCount(), this.selectedSeverity());
      }

      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => {
          if (this.isCurrentDataAvailbale() > 0) {
            this.drawChart(this.severityCount(), this.selectedSeverity());
          }
        });
        this.resizeObserver.observe(this.chartContainer.nativeElement);
      }
    });

    // 2. React to data or selection changes via Signals
    effect(() => {
      const currentData = this.severityCount();
      const currentSelection = this.selectedSeverity();

      // Draw if SVG has been initialized by afterNextRender
      if (this.svg && this.isCurrentDataAvailbale() > 0) {
        this.drawChart(currentData, currentSelection);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    d3.select(this.chartContainer.nativeElement).selectAll('*').remove();
  }

  private drawChart(data: SeverityCount[], selection: Severity | null): void {
    const container = this.chartContainer.nativeElement;
    const width = container.clientWidth || container.getBoundingClientRect().width || 300;
    const height = container.clientHeight || container.getBoundingClientRect().height || 200;

    if (width === 0 || height === 0) return;

    this.svg.attr('viewBox', `0 0 ${width} ${height}`);
    this.svg.selectAll('*').remove();

    const chartGroup = this.svg.append('g');

    // Scales
    const x = d3
      .scaleBand()
      .domain(['critical', 'high', 'medium', 'low'])
      .range([this.margin.left, width - this.margin.right])
      .padding(0.3);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.count) || 0])
      .nice()
      .range([height - this.margin.bottom, this.margin.top]);

    chartGroup
      .append('line')
      .attr('style', 'stroke: #475569; stroke-width: 2; fill: none;')
      .attr('x1', this.margin.left)
      .attr('x2', width - this.margin.right)
      .attr('y1', height - this.margin.bottom)
      .attr('y2', height - this.margin.bottom);

    // Prepare groups for each bar to group rects and labels
    const barGroups = chartGroup
      .selectAll('.bar-group')
      .data(data, (d: any) => d.severity)
      .enter()
      .append('g')
      .attr('class', 'bar-group');

    // Draw Bars
    barGroups
      .append('rect')
      .attr(
        'class',
        (d) => `${d.severity} ${selection && selection !== d.severity ? 'dimmed' : ''}`,
      )
      .attr('fill', (d) => {
        const severityColors = {
          critical: '#f43f5e',
          high: '#fb923c',
          medium: '#fcd34d',
          low: '#34d399',
        } as const;
        return severityColors[d.severity];
      })
      .attr('x', (d) => x(d.severity)!)
      .attr('y', (d) => y(d.count))
      .attr('width', x.bandwidth())
      .attr('height', (d) => Math.max(0, height - this.margin.bottom - y(d.count)))
      .attr('rx', 4) // Slight rounded corners like the image
      // Pointer & Keyboard Interaction / Accessibility
      .attr('role', 'button')
      .attr('tabindex', '0')
      .attr('aria-pressed', (d) => (selection === d.severity ? 'true' : 'false'))
      .attr('aria-label', (d) => `Filter by ${d.severity}. Current count: ${d.count}`)
      .style('cursor', 'pointer')
      .style('outline', 'none')
      // Event Listeners
      .on('click', (event, d) => this.handleSelection(d.severity, selection))
      .on('keydown', (event, d) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          this.handleSelection(d.severity, selection);
        }
      })
      // Focus styles handled via D3 to keep pure SVG styling
      .on('focus', function () {
        d3.select(this).attr('stroke', '#ffffff').attr('stroke-width', 2);
      })
      .on('blur', function () {
        d3.select(this).attr('stroke', null);
      });

    // Text Label: Count (Above the bar)
    barGroups
      .append('text')
      .attr('class', 'count-label')
      .attr('x', (d) => x(d.severity)! + x.bandwidth() / 2)
      .attr('y', (d) => y(d.count) - 5)
      .attr('text-anchor', 'middle')
      .attr('fill', '#e2e8f0') // Tailwind slate-200
      .style('font-size', '12px')
      .style('font-weight', 'bold')
      .text((d) => d.count);

    // Text Label: Severity Name (Below the baseline - acts as cue beyond color)
    barGroups
      .append('text')
      .attr('class', 'severity-label')
      .attr('x', (d) => x(d.severity)! + x.bandwidth() / 2)
      .attr('y', height - this.margin.bottom + 18)
      .attr('text-anchor', 'middle')
      .attr('fill', '#94a3b8') // Tailwind slate-400
      .style('font-size', '11px')
      .style('text-transform', 'capitalize')
      .text((d) => d.severity);
  }

  private handleSelection(clickedSeverity: Severity, currentSelection: Severity | null): void {
    // Toggle off if clicking the already selected severity
    if (clickedSeverity === currentSelection) {
      this.severitySelected.emit(null);
    } else {
      this.severitySelected.emit(clickedSeverity);
    }
  }
}
