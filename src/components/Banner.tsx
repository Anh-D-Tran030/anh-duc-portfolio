import type { ReactNode } from 'react'
import type { ProjectId } from '../types'

/**
 * The strip above a project on phones: a close crop of the material that project works
 * with. The roster rows, CI lines and drone course come from the project repositories.
 */
const banners: Record<ProjectId, ReactNode> = {
  vaylo: (
    <svg className="banner drawing" viewBox="0 0 372 132" preserveAspectRatio="xMinYMid slice">
      <path className="wall" d="M-10 34H118M154 34H262V-10M262 34H390M118 34V28M154 34V28M150 140V96M150 60V34M262 34V84M262 118V140" />
      <path d="M118 34A36 36 0 0 0 154 -2V34M150 60A36 36 0 0 1 186 96H150M262 84A34 34 0 0 0 296 118H262" />
      <path d="M24 34V140M20 118H154M20 114l8 8M146 114l8 8" />
      <text x="60" y="110">3 600</text>
      <text x="40" y="66">Site office</text>
      <text x="200" y="66">Store</text>
      <text x="306" y="66">Stair 2</text>
    </svg>
  ),
  'operational-rag': (
    <table className="banner roster">
      <thead>
        <tr>
          <th>Date</th>
          <th>Role</th>
          <th>Count</th>
          <th>Required</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>2026-05-28</td>
          <td>security</td>
          <td>3</td>
          <td>3</td>
        </tr>
        <tr className="short">
          <td>2026-05-27</td>
          <td>floor_staff</td>
          <td>6</td>
          <td>8</td>
        </tr>
        <tr>
          <td>2026-05-27</td>
          <td>bar_staff</td>
          <td>3</td>
          <td>4</td>
        </tr>
      </tbody>
    </table>
  ),
  uniform: (
    <div className="banner scan">
      <strong>Equipment request</strong>
      <span>
        Name <b>M. Nguyen</b>
      </span>
      <span>
        Department <b>Facilities</b>
      </span>
      <span>
        Item <b>Projector</b>
      </span>
    </div>
  ),
  // The hard course: pillars at 34%, 56% and 76% of the way, 0.52 m either side.
  'drone-navigation': (
    <svg className="banner course" viewBox="0 0 372 132" preserveAspectRatio="xMidYMid slice">
      <path className="straight" d="M34 66H338" />
      <path className="flown" d="M34 66C80 66 100 92 137 92S176 40 204 40S238 92 265 92S310 66 338 66" />
      <circle cx="137" cy="26" r="13" />
      <circle cx="204" cy="106" r="13" />
      <circle cx="265" cy="26" r="13" />
      <circle className="end" cx="34" cy="66" r="5" />
      <circle className="ring" cx="338" cy="66" r="11" />
      <circle className="end" cx="338" cy="66" r="4" />
    </svg>
  ),
  'job-agent': (
    <div className="banner letter">
      <p>
        I built the API in Python and FastAPI, then deployed it with Docker and{' '}
        <span>
          Kubernetes
          <svg viewBox="0 0 100 20" preserveAspectRatio="none">
            <path d="M1 12C18 8 34 13 52 9S84 11 99 7" />
          </svg>
        </span>
        . The tests run on every
      </p>
    </div>
  ),
  'mlops-loop': (
    <pre className="banner workflow">
      {'  eval-gate:\n    needs: test\n    steps:\n'}
      <mark>{'      - run: mlops-eval score --threshold 0.7'}</mark>
      {'\n  build-push:\n    needs: eval-gate'}
    </pre>
  ),
}

export default function Banner({ id }: { id: ProjectId }) {
  return banners[id]
}
