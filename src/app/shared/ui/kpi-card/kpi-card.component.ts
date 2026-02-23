import { ChartOptions } from '@presentation/dashboard-page/analytics-page/overview/overview.component'
import { NgApexchartsModule } from 'ng-apexcharts'

import { CurrencyPipe, DecimalPipe, PercentPipe } from '@angular/common'
import { Component, Input, inject } from '@angular/core'

import { PhosphorIconComponent } from '../phosphor-icon/phosphor-icon.component'

type Severity = 'primary' | 'success' | 'danger' | 'info'
type Trend = 'up' | 'down' | 'neutral'
type Format = 'default' | 'decimal' | 'currency' | 'percent'

const sparkLineData = [
  47, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53, 61,
  27, 54, 43, 19, 46,
]

@Component({
  selector: 'app-kpi-card',
  imports: [PhosphorIconComponent, NgApexchartsModule],
  templateUrl: './kpi-card.component.html',
  styleUrl: './kpi-card.component.css',
})
export class KpiCardComponent {
  @Input()
  public icon!: string

  @Input({ required: true })
  public label!: string

  @Input({ required: true })
  public value!: string | null

  @Input()
  public severity: Severity = 'primary'
  @Input()
  public format: Format = 'default'
  @Input()
  public locale: string = 'en_US'

  @Input()
  public delta!: string | null

  @Input()
  public trend!: Trend | null

  private readonly decimal = new DecimalPipe(this.locale)
  private readonly currency = new CurrencyPipe(this.locale)
  private readonly percent = new PercentPipe(this.locale)

  constructor() {}

  protected formatter(value: string | null): string | null {
    switch (this.format) {
      case 'decimal':
        return this.decimal.transform(value)
      case 'currency':
        return this.currency.transform(value)
      case 'percent':
        return this.percent.transform(value)
      case 'default':
      default:
        return this.value
    }
  }

  protected options: any = {
    series: [
      {
        name: 'chart-line-sparkline',
        data: this.randomizeArray(sparkLineData.slice(0, 10)),
      },
    ],
    chart: {
      type: 'line',
      width: 100,
      height: 35,
      sparkline: {
        enabled: true,
      },
      zoom: { enabled: false },
      selection: { enabled: false },
      toolbar: { show: false },
    },
    stroke: {
      curve: 'straight',
    },
    fill: {
      opacity: 0.3,
    },
    tooltip: {
      fixed: {
        enabled: false,
      },
      x: {
        show: false,
      },
      y: {
        title: {
          formatter: function (seriesName: any) {
            return ''
          },
        },
      },
      marker: {
        show: false,
      },
    },
  }

  public randomizeArray(arg: any): number[] {
    var array = arg.slice()
    var currentIndex = array.length,
      temporaryValue,
      randomIndex

    while (0 !== currentIndex) {
      randomIndex = Math.floor(Math.random() * currentIndex)
      currentIndex -= 1

      temporaryValue = array[currentIndex]
      array[currentIndex] = array[randomIndex]
      array[randomIndex] = temporaryValue
    }

    return array
  }
}
